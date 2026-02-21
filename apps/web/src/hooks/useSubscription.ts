'use client';

import { useState, useEffect } from 'react';
import { supabase, getUser } from '@/lib/auth';

// ── Types ────────────────────────────────────────────────────────────────────

export type Plan = 'free' | 'pro';

export interface SubscriptionInfo {
  plan:              Plan;
  isPro:             boolean;
  loading:           boolean;
  stripeCustomerId:  string | null;
  currentPeriodEnd:  Date | null;
  cancelAtPeriodEnd: boolean;
}

// ── Hook ─────────────────────────────────────────────────────────────────────

/**
 * Returns the current user's subscription plan from Supabase.
 *
 * Checks the `subscriptions` table for an active entry, falling back to
 * the `users.plan` column if the subscriptions row doesn't exist yet.
 *
 * Usage:
 *   const { isPro, loading } = useSubscription();
 */
export function useSubscription(): SubscriptionInfo {
  const [info, setInfo] = useState<SubscriptionInfo>({
    plan:              'free',
    isPro:             false,
    loading:           true,
    stripeCustomerId:  null,
    currentPeriodEnd:  null,
    cancelAtPeriodEnd: false,
  });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const user = await getUser();
        if (!user) {
          if (!cancelled) setInfo((p) => ({ ...p, loading: false }));
          return;
        }

        // 1. Check subscriptions table first (most authoritative)
        const { data: sub } = await supabase
          .from('subscriptions')
          .select('status, current_period_end, cancel_at_period_end, stripe_customer_id')
          .eq('user_id', user.id)
          .maybeSingle();

        if (sub) {
          const isActive = sub.status === 'active' || sub.status === 'trialing';
          const notExpired =
            !sub.current_period_end ||
            new Date(sub.current_period_end as string) > new Date();
          const isPro = isActive && notExpired;

          if (!cancelled) {
            setInfo({
              plan:              isPro ? 'pro' : 'free',
              isPro,
              loading:           false,
              stripeCustomerId:  (sub.stripe_customer_id as string) ?? null,
              currentPeriodEnd:  sub.current_period_end
                ? new Date(sub.current_period_end as string)
                : null,
              cancelAtPeriodEnd: Boolean(sub.cancel_at_period_end),
            });
          }
          return;
        }

        // 2. Fall back to users.plan column
        const { data: userData } = await supabase
          .from('users')
          .select('plan, stripe_customer_id')
          .eq('id', user.id)
          .maybeSingle();

        if (!cancelled) {
          const plan = (userData?.plan as Plan) ?? 'free';
          setInfo({
            plan,
            isPro:             plan === 'pro',
            loading:           false,
            stripeCustomerId:  (userData?.stripe_customer_id as string) ?? null,
            currentPeriodEnd:  null,
            cancelAtPeriodEnd: false,
          });
        }
      } catch {
        if (!cancelled) setInfo((p) => ({ ...p, loading: false }));
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  return info;
}
