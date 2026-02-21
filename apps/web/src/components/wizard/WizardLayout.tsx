'use client';

import { useEffect } from 'react';
import { useWizardStore } from '@/store/wizard';

export function WizardLayoutClient({ brandId }: { brandId: string }) {
  const { setStepData } = useWizardStore();

  // Auto-save: debounced PATCH every 5s when isDirty
  useEffect(() => {
    const interval = setInterval(() => {
      // TODO: Check isDirty flags and PATCH to API
    }, 5000);
    return () => clearInterval(interval);
  }, [brandId]);

  return null; // Logic-only component
}
