import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { createClient } from '@supabase/supabase-js';

// ── Price IDs ────────────────────────────────────────────────────────────────

const PRICE_IDS: Record<string, string> = {
  'pro-monthly': process.env.STRIPE_PRICE_PRO_MONTHLY ?? '',
  'pro-annual':  process.env.STRIPE_PRICE_PRO_ANNUAL  ?? '',
};

// ── Read user from Supabase auth cookie (server-side) ────────────────────────

async function getServerUser() {
  const cookieStore = await cookies();
  const authCookie = cookieStore
    .getAll()
    .find((c) => c.name.startsWith('sb-') && c.name.endsWith('-auth-token'));

  if (!authCookie?.value) return null;

  try {
    // Supabase stores the session as base64-encoded JSON
    let parsed: { access_token?: string };
    try {
      parsed = JSON.parse(
        Buffer.from(authCookie.value, 'base64url').toString('utf-8'),
      );
    } catch {
      try {
        parsed = JSON.parse(
          Buffer.from(authCookie.value, 'base64').toString('utf-8'),
        );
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

// ── Core checkout logic ──────────────────────────────────────────────────────

async function createCheckoutSession(req: NextRequest, plan: string) {
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  const priceId   = PRICE_IDS[plan] ?? PRICE_IDS['pro-monthly'];
  const base      = new URL(req.url).origin;

  if (!stripeKey || !priceId) {
    return NextResponse.redirect(
      `${base}/pricing?info=stripe-not-configured`,
      { status: 302 },
    );
  }

  // Try to identify the current user (adds client_reference_id + customer_email)
  const user = await getServerUser().catch(() => null);

  const params = new URLSearchParams({
    mode:                      'subscription',
    'line_items[0][price]':    priceId,
    'line_items[0][quantity]': '1',
    success_url:               `${base}/dashboard?upgraded=1`,
    cancel_url:                `${base}/pricing`,
    allow_promotion_codes:     'true',
  });

  if (user?.id)    params.set('client_reference_id', user.id);
  if (user?.email) params.set('customer_email',      user.email);

  try {
    const stripeRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stripeKey}`,
        'Content-Type':  'application/x-www-form-urlencoded',
      },
      body: params,
    });

    if (!stripeRes.ok) {
      const err = await stripeRes.json();
      console.error('Stripe error:', err);
      return NextResponse.json({ error: 'Stripe error' }, { status: 500 });
    }

    const session = await stripeRes.json();
    return NextResponse.redirect(session.url, { status: 303 });
  } catch (err) {
    console.error('Checkout error:', err);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}

// ── Route handlers ───────────────────────────────────────────────────────────

export async function GET(req: NextRequest) {
  const plan = new URL(req.url).searchParams.get('plan') ?? 'pro-monthly';
  return createCheckoutSession(req, plan);
}

export async function POST(req: NextRequest) {
  let plan = 'pro-monthly';
  try {
    const body = await req.json();
    plan = body.plan ?? plan;
  } catch { /* ignore */ }
  return createCheckoutSession(req, plan);
}
