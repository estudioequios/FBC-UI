'use client';

import { useRouter } from 'next/navigation';
import type { WizardStep } from '@fbc/types';
import { prevStep } from '@/lib/wizard';

interface StepShellProps {
  brandId: string;
  step: WizardStep;
  title: string;
  description: string;
  /** Number out of 10 for the progress header, e.g. 1 */
  stepNumber: number;
  /** True while the step form is submitting / saving */
  saving?: boolean;
  /** Red error message shown above the navigation buttons on save failure */
  errorMsg?: string;
  /** Called when "Continuar" is clicked; should save data and return true on success */
  onContinue: () => Promise<boolean>;
  children: React.ReactNode;
}

export function StepShell({
  brandId,
  step,
  title,
  description,
  stepNumber,
  saving = false,
  errorMsg,
  onContinue,
  children,
}: StepShellProps) {
  const router = useRouter();
  const prev = prevStep(step);

  async function handleContinue() {
    const ok = await onContinue();
    if (!ok) return;
    // Navigation is handled inside onContinue after saving
  }

  function handleBack() {
    if (prev) router.push(`/brand/${brandId}/wizard/${prev}`);
    else router.push('/dashboard');
  }

  return (
    <div className="mx-auto max-w-2xl">
      {/* Step counter */}
      <div className="mb-6 flex items-center gap-2 text-xs font-medium text-fbc-gray">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-fbc-violet text-[10px] font-bold text-white">
          {stepNumber}
        </span>
        <span>Paso {stepNumber} de 11</span>
        <span className="mx-2 text-gray-200">·</span>
        <div className="h-1 flex-1 rounded-full bg-gray-100">
          <div
            className="h-1 rounded-full bg-fbc-violet transition-all duration-500"
            style={{ width: `${(stepNumber / 11) * 100}%` }}
          />
        </div>
      </div>

      {/* Heading */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-fbc-dark">{title}</h2>
        <p className="mt-1 text-fbc-gray">{description}</p>
      </div>

      {/* Step-specific content */}
      <div className="space-y-6">{children}</div>

      {/* Save error banner */}
      {errorMsg && (
        <div className="mt-6 flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
          <span aria-hidden="true">⚠</span>
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Navigation */}
      <div className="mt-10 flex items-center justify-between border-t border-gray-100 pt-6">
        <button
          type="button"
          onClick={handleBack}
          className="rounded-full border border-gray-200 px-5 py-2.5 text-sm font-medium text-fbc-gray transition hover:border-gray-300 hover:text-fbc-dark"
        >
          ← {prev ? 'Atrás' : 'Mis Marcas'}
        </button>

        <button
          type="button"
          onClick={handleContinue}
          disabled={saving}
          className="rounded-full bg-fbc-violet px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? 'Guardando…' : 'Continuar →'}
        </button>
      </div>
    </div>
  );
}
