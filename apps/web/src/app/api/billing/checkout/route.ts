import { NextRequest, NextResponse } from 'next/server';

// ── Price IDs (set these in Stripe Dashboard and env vars) ──────────────────

const PRICE_IDS: Record<string, string> = {
  'pro-monthly': process.env.STRIPE_PRICE_PRO_MONTHLY ?? '',
  'pro-annual':  process.env.STRIPE_PRICE_PRO_ANNUAL  ?? '',
};

// ── Route handler ────────────────────────────────────────────────────────────

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const plan = searchParams.get('plan') ?? 'pro-monthly';
  return POST(req, plan);
}

async function POST(req: NextRequest, planOverride?: string) {
  const stripeKey = process.env.STRIPE_SECRET_KEY;

  let plan = planOverride;
  if (!plan) {
    try { const body = await req.json(); plan = body.plan ?? 'pro-monthly'; }
    catch { plan = 'pro-monthly'; }
  }

  const priceId = PRICE_IDS[plan ?? 'pro-monthly'];

  // Without Stripe key → redirect to pricing page with a message
  if (!stripeKey || !priceId) {
    const base = new URL(req.url).origin;
    return NextResponse.redirect(`${base}/pricing?info=stripe-not-configured`, { status: 302 });
  }

  const base = new URL(req.url).origin;

  try {
    const stripeRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stripeKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        mode: 'subscription',
        'line_items[0][price]': priceId,
        'line_items[0][quantity]': '1',
        success_url: `${base}/dashboard?upgraded=1`,
        cancel_url:  `${base}/pricing`,
        allow_promotion_codes: 'true',
      }),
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

export { POST };
