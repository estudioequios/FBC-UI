'use client';

import { useEffect } from 'react';
import { supabase } from '@/lib/auth';
import { useWizardStore } from '@/store/wizard';
import type { WizardStep } from '@fbc/types';
import { WIZARD_STEPS } from '@fbc/types';

interface Props {
  brandId: string;
}

/**
 * Invisible client component that hydrates the Zustand wizard store from
 * Supabase on first mount. Handles two cases:
 *
 *   1. Same brand as the store already has  →  no-op (data already loaded).
 *   2. Different brand or empty store       →  fetches brand + all step data.
 *
 * Placed inside WizardLayout so it runs on every wizard page load.
 */
export function WizardHydrator({ brandId }: Props) {
  const {
    brandId:     storedBrandId,
    hydrated,
    setBrandId,
    setBrandName,
    setHydrated,
    setStepData,
    markCompleted,
    reset,
  } = useWizardStore();

  useEffect(() => {
    // Already hydrated for this brand — skip
    if (storedBrandId === brandId && hydrated) return;

    // Different brand — reset store first
    if (storedBrandId && storedBrandId !== brandId) reset();

    setBrandId(brandId);

    async function hydrate() {
      try {
        // 1. Fetch brand name
        const { data: brand } = await supabase
          .from('brands')
          .select('name')
          .eq('id', brandId)
          .maybeSingle();

        if (brand?.name) setBrandName(String(brand.name));

        // 2. Fetch all completed steps
        const { data: stepRows } = await supabase
          .from('brand_steps')
          .select('step, step_data, completed_at')
          .eq('brand_id', brandId);

        if (stepRows && stepRows.length > 0) {
          const validSteps = new Set<string>(WIZARD_STEPS);
          for (const row of stepRows) {
            if (!validSteps.has(row.step as string)) continue;
            const step = row.step as WizardStep;

            // Populate store with saved data
            if (row.step_data) {
              setStepData(step, row.step_data as Parameters<typeof setStepData>[1]);
            }

            // Mark as completed if completed_at is set
            if (row.completed_at) {
              markCompleted(step);
            }
          }
        }
      } catch (err) {
        // Non-fatal — steps will load individually via loadStepData()
        console.warn('WizardHydrator: failed to hydrate store', err);
      } finally {
        setHydrated(true);
      }
    }

    hydrate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brandId]);

  // Renders nothing — purely a side-effect component
  return null;
}
