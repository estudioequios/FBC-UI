import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { createClient } from '@supabase/supabase-js';

// ── Allowed export formats ────────────────────────────────────────────────────

type ExportFormat = 'pdf_watermarked' | 'pdf_clean' | 'docx' | 'assets_zip';

const PRO_FORMATS: ExportFormat[] = ['pdf_clean', 'docx', 'assets_zip'];

// ── Supabase helpers ──────────────────────────────────────────────────────────

async function getServerUser() {
  const cookieStore = await cookies();
  const authCookie = cookieStore
    .getAll()
    .find((c) => c.name.startsWith('sb-') && c.name.endsWith('-auth-token'));

  if (!authCookie?.value) return null;

  try {
    let parsed: { access_token?: string };
    try {
      parsed = JSON.parse(Buffer.from(authCookie.value, 'base64url').toString('utf-8'));
    } catch {
      try {
        parsed = JSON.parse(Buffer.from(authCookie.value, 'base64').toString('utf-8'));
      } catch {
        parsed = JSON.parse(decodeURIComponent(authCookie.value));
      }
    }

    if (!parsed.access_token) return null;

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    );
    const { data: { user } } = await supabase.auth.getUser(parsed.access_token);
    return user;
  } catch {
    return null;
  }
}

function getAuthedClient(accessToken: string) {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { global: { headers: { Authorization: `Bearer ${accessToken}` } } },
  );
}

// ── POST /api/exports — Create export job ─────────────────────────────────────
//
// Body: { brandId: string, format: ExportFormat }
// Returns: { exportId, status, format, message }

export async function POST(req: NextRequest) {
  // 1. Authenticate
  const user = await getServerUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // 2. Parse body
  let body: { brandId?: string; format?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const { brandId, format } = body;
  if (!brandId || !format) {
    return NextResponse.json({ error: 'brandId and format are required' }, { status: 400 });
  }

  const validFormats: ExportFormat[] = ['pdf_watermarked', 'pdf_clean', 'docx', 'assets_zip'];
  if (!validFormats.includes(format as ExportFormat)) {
    return NextResponse.json({ error: 'Invalid format' }, { status: 400 });
  }

  const exportFormat = format as ExportFormat;

  // 3. Check plan for Pro-only formats
  if (PRO_FORMATS.includes(exportFormat)) {
    // Re-use the access token to query subscriptions (RLS-aware)
    const cookieStore = await cookies();
    const authCookie  = cookieStore.getAll().find(
      (c) => c.name.startsWith('sb-') && c.name.endsWith('-auth-token'),
    );

    let isPro = false;
    if (authCookie?.value) {
      try {
        let parsed: { access_token?: string };
        try { parsed = JSON.parse(Buffer.from(authCookie.value, 'base64url').toString('utf-8')); }
        catch { parsed = JSON.parse(Buffer.from(authCookie.value, 'base64').toString('utf-8')); }

        if (parsed.access_token) {
          const authedClient = getAuthedClient(parsed.access_token);
          const { data: sub } = await authedClient
            .from('subscriptions')
            .select('status, current_period_end')
            .eq('user_id', user.id)
            .maybeSingle();

          if (sub?.status === 'active' || sub?.status === 'trialing') {
            isPro = !sub.current_period_end ||
              new Date(sub.current_period_end as string) > new Date();
          }

          if (!isPro) {
            // Fallback: check users.plan
            const { data: userData } = await authedClient
              .from('users')
              .select('plan')
              .eq('id', user.id)
              .maybeSingle();
            isPro = userData?.plan === 'pro';
          }
        }
      } catch { /* not Pro */ }
    }

    if (!isPro) {
      return NextResponse.json(
        {
          error: 'Pro plan required',
          code:  'PLAN_UPGRADE_REQUIRED',
          upgradeUrl: '/pricing',
        },
        { status: 403 },
      );
    }
  }

  // 4. Verify brand belongs to this user
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );

  const { data: brand, error: brandErr } = await supabase
    .from('brands')
    .select('id')
    .eq('id', brandId)
    .eq('user_id', user.id)
    .maybeSingle();

  if (brandErr || !brand) {
    return NextResponse.json({ error: 'Brand not found' }, { status: 404 });
  }

  // 5. Create export record in Supabase
  const { data: exportRecord, error: exportErr } = await supabase
    .from('exports')
    .insert({
      brand_id:       brandId,
      user_id:        user.id,
      format:         exportFormat,
      status:         'pending',
      plan_at_export: PRO_FORMATS.includes(exportFormat) ? 'pro' : 'free',
    })
    .select('id, status, format, created_at')
    .single();

  if (exportErr || !exportRecord) {
    console.error('Export insert error:', exportErr);
    return NextResponse.json({ error: 'Failed to create export' }, { status: 500 });
  }

  // 6. For pdf_watermarked, we use the browser print approach — mark as complete immediately
  //    For Pro formats (pdf_clean, docx, zip) — Inngest job would pick this up
  //    (Inngest not yet active in dev, so we return pending with instructions)
  if (exportFormat === 'pdf_watermarked') {
    // Update to complete — client opens /brand/[id]/preview and prints
    await supabase
      .from('exports')
      .update({ status: 'complete' })
      .eq('id', exportRecord.id as string);

    return NextResponse.json({
      exportId: exportRecord.id,
      status:   'complete',
      format:   exportFormat,
      action:   'print',
      previewUrl: `/brand/${brandId}/preview`,
      message:  'Abre la vista previa y usa Ctrl+P para guardar como PDF',
    });
  }

  // Pro formats: job queued (Inngest will process)
  return NextResponse.json({
    exportId: exportRecord.id,
    status:   'pending',
    format:   exportFormat,
    message:  'Export en cola. Recibirás un email cuando esté listo.',
    estimatedMinutes: exportFormat === 'assets_zip' ? 2 : 1,
  });
}

// ── GET /api/exports?exportId=xxx — Check export status ──────────────────────

export async function GET(req: NextRequest) {
  const user = await getServerUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const exportId = new URL(req.url).searchParams.get('exportId');
  if (!exportId) {
    return NextResponse.json({ error: 'exportId required' }, { status: 400 });
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );

  const { data, error } = await supabase
    .from('exports')
    .select('id, format, status, signed_url, signed_url_expires_at, created_at')
    .eq('id', exportId)
    .eq('user_id', user.id)
    .maybeSingle();

  if (error || !data) {
    return NextResponse.json({ error: 'Export not found' }, { status: 404 });
  }

  // Check if signed URL is still valid
  const signedUrlValid =
    data.signed_url &&
    data.signed_url_expires_at &&
    new Date(data.signed_url_expires_at as string) > new Date();

  return NextResponse.json({
    exportId:    data.id,
    format:      data.format,
    status:      data.status,
    downloadUrl: signedUrlValid ? data.signed_url : null,
    createdAt:   data.created_at,
  });
}
