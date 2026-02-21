import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { createHmac, timingSafeEqual } from 'crypto';

// ── Supabase admin client (bypasses RLS) ─────────────────────────────────────

function getAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } },
  );
}

// ── Stripe signature verification ────────────────────────────────────────────
// Implements https://stripe.com/docs/webhooks/signatures without the Stripe SDK

function verifyStripeSignature(
  rawBody: string,
  sigHeader: string,
  secret: string,
): boolean {
  const parts   = sigHeader.split(',');
  const tPart   = parts.find((p) => p.startsWith('t='));
  const v1Parts = parts.filter((p) => p.startsWith('v1='));

  if (!tPart || v1Parts.length === 0) return false;

  const timestamp = tPart.slice(2);

  // Reject events older than 5 minutes (replay attack prevention)
  const now = Math.floor(Date.now() / 1000);
  if (Math.abs(now - parseInt(timestamp, 10)) > 300) return false;

  const signedPayload = `${timestamp}.${rawBody}`;
  const expected = createHmac('sha256', secret)
    .update(signedPayload, 'utf8')
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'hex');

  return v1Parts.some((part) => {
    const sigBuf = Buffer.from(part.slice(3), 'hex');
    return (
      sigBuf.length === expectedBuf.length &&
      timingSafeEqual(sigBuf, expectedBuf)
    );
  });
}

// ── Fetch Stripe resource ─────────────────────────────────────────────────────

async function stripeGet(path: string) {
  const res = await fetch(`https://api.stripe.com/v1/${path}`, {
    headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}` },
  });
  if (!res.ok) throw new Error(`Stripe GET /${path} failed: ${res.status}`);
  return res.json();
}

// ── Event handlers ────────────────────────────────────────────────────────────

async function handleCheckoutSessionCompleted(session: Record<string, unknown>) {
  const supabase = getAdminClient();
  const userId   = session['client_reference_id'] as string | null;
  const customerId     = session['customer']     as string | null;
  const subscriptionId = session['subscription'] as string | null;

  if (!userId || !subscriptionId) {
    console.warn('Webhook: missing client_reference_id or subscription', { userId, subscriptionId });
    return;
  }

  // Fetch subscription details from Stripe
  const sub = await stripeGet(`subscriptions/${subscriptionId}`);

  const periodEnd    = new Date((sub.current_period_end as number) * 1000).toISOString();
  const priceId      = (sub.items?.data?.[0]?.price?.id ?? '') as string;
  const status       = (sub.status ?? 'active') as string;
  const cancelAtEnd  = Boolean(sub.cancel_at_period_end);

  // Upsert subscription record
  const { error: subError } = await supabase.from('subscriptions').upsert(
    {
      user_id:                userId,
      stripe_subscription_id: subscriptionId,
      stripe_customer_id:     customerId ?? '',
      stripe_price_id:        priceId,
      status,
      current_period_end:     periodEnd,
      cancel_at_period_end:   cancelAtEnd,
      updated_at:             new Date().toISOString(),
    },
    { onConflict: 'user_id' },
  );

  if (subError) {
    console.error('Webhook: failed to upsert subscription', subError);
    return;
  }

  // Update user plan to 'pro' and store stripe_customer_id
  if (customerId) {
    const { error: userError } = await supabase
      .from('users')
      .update({ plan: 'pro', stripe_customer_id: customerId, updated_at: new Date().toISOString() })
      .eq('id', userId);

    if (userError) {
      // users table might use auth UUID — try by auth_id column or just log
      console.warn('Webhook: could not update users.plan (non-fatal)', userError.message);
    }
  }

  console.log(`Webhook: upgraded user ${userId} to Pro (sub: ${subscriptionId})`);
}

async function handleSubscriptionDeleted(sub: Record<string, unknown>) {
  const supabase       = getAdminClient();
  const subscriptionId = (sub['id'] ?? '') as string;

  // Find the subscription by Stripe ID and mark it cancelled
  const { data, error: fetchErr } = await supabase
    .from('subscriptions')
    .select('user_id')
    .eq('stripe_subscription_id', subscriptionId)
    .maybeSingle();

  if (fetchErr || !data) {
    console.warn('Webhook: subscription not found for deletion', subscriptionId);
    return;
  }

  const userId = data.user_id as string;

  await supabase
    .from('subscriptions')
    .update({ status: 'canceled', updated_at: new Date().toISOString() })
    .eq('stripe_subscription_id', subscriptionId);

  await supabase
    .from('users')
    .update({ plan: 'free', updated_at: new Date().toISOString() })
    .eq('id', userId);

  console.log(`Webhook: downgraded user ${userId} to Free (sub cancelled: ${subscriptionId})`);
}

async function handleSubscriptionUpdated(sub: Record<string, unknown>) {
  const supabase       = getAdminClient();
  const subscriptionId = (sub['id'] ?? '') as string;
  const status         = (sub['status'] ?? '') as string;
  const periodEnd      = new Date((sub['current_period_end'] as number) * 1000).toISOString();
  const cancelAtEnd    = Boolean(sub['cancel_at_period_end']);

  await supabase
    .from('subscriptions')
    .update({
      status,
      current_period_end:   periodEnd,
      cancel_at_period_end: cancelAtEnd,
      updated_at:           new Date().toISOString(),
    })
    .eq('stripe_subscription_id', subscriptionId);

  // If subscription becomes past_due or unpaid, downgrade user
  if (['past_due', 'unpaid', 'canceled'].includes(status)) {
    const { data } = await supabase
      .from('subscriptions')
      .select('user_id')
      .eq('stripe_subscription_id', subscriptionId)
      .maybeSingle();

    if (data?.user_id) {
      await supabase
        .from('users')
        .update({ plan: 'free', updated_at: new Date().toISOString() })
        .eq('id', data.user_id as string);
    }
  }
}

// ── Route handler ─────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    console.error('STRIPE_WEBHOOK_SECRET not set');
    return NextResponse.json({ error: 'Webhook not configured' }, { status: 500 });
  }

  const rawBody  = await req.text();
  const sigHeader = req.headers.get('stripe-signature') ?? '';

  // Verify signature
  if (!verifyStripeSignature(rawBody, sigHeader, webhookSecret)) {
    console.warn('Webhook: invalid Stripe signature');
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  let event: { type: string; data: { object: Record<string, unknown> } };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed':
        await handleCheckoutSessionCompleted(event.data.object);
        break;

      case 'customer.subscription.deleted':
        await handleSubscriptionDeleted(event.data.object);
        break;

      case 'customer.subscription.updated':
        await handleSubscriptionUpdated(event.data.object);
        break;

      case 'invoice.payment_failed':
        // Log for monitoring — subscription.updated will handle plan downgrade
        console.warn('Webhook: payment failed for customer', event.data.object['customer']);
        break;

      default:
        // Silently ignore unhandled events
        break;
    }
  } catch (err) {
    console.error(`Webhook handler error (${event.type}):`, err);
    // Return 200 so Stripe doesn't retry — we log internally
    return NextResponse.json({ received: true, warning: 'Handler error' });
  }

  return NextResponse.json({ received: true });
}
