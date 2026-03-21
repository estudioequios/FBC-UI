import { supabase } from '@/lib/auth';
import type { WizardStep, StepData } from '@fbc/types';

/** Load step data from Supabase for a given brand+step */
export async function loadStepData<K extends WizardStep>(
  brandId: string,
  step: K,
): Promise<Partial<StepData[K]> | null> {
  const { data, error } = await supabase
    .from('brand_steps')
    .select('step_data')
    .eq('brand_id', brandId)
    .eq('step', step)
    .maybeSingle();

  if (error || !data) return null;
  return data.step_data as Partial<StepData[K]>;
}

/** Upsert step data to Supabase */
export async function saveStepData<K extends WizardStep>(
  brandId: string,
  step: K,
  stepData: StepData[K],
): Promise<void> {
  const { error } = await supabase.from('brand_steps').upsert(
    {
      brand_id: brandId,
      step,
      step_data: stepData,
      completed_at: new Date().toISOString(),
    },
    { onConflict: 'brand_id,step' },
  );
  if (error) throw new Error(error.message);
}

/** After completing a step, update brands.current_step to the next one */
export async function advanceBrandStep(
  brandId: string,
  nextStep: WizardStep,
): Promise<void> {
  const { error } = await supabase
    .from('brands')
    .update({ current_step: nextStep, updated_at: new Date().toISOString() })
    .eq('id', brandId);
  if (error) throw new Error(error.message);
}

/** Step order for navigation */
export const STEP_ORDER: WizardStep[] = [
  'logo', 'brief', 'style', 'colors', 'typography',
  'voice', 'tagline', 'graphic-resources', 'guidelines', 'preview', 'export',
];

export function nextStep(current: WizardStep): WizardStep | null {
  const idx = STEP_ORDER.indexOf(current);
  return idx >= 0 && idx < STEP_ORDER.length - 1 ? STEP_ORDER[idx + 1]! : null;
}

export function prevStep(current: WizardStep): WizardStep | null {
  const idx = STEP_ORDER.indexOf(current);
  return idx > 0 ? STEP_ORDER[idx - 1]! : null;
}
