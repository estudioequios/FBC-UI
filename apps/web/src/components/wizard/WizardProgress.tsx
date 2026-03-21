'use client';

import { WIZARD_STEPS, PROGRESS_STEPS } from '@fbc/types';
import type { WizardStep } from '@fbc/types';
import { useWizardStore } from '@/store/wizard';

const STEP_LABELS: Record<WizardStep, string> = {
  logo:               'Logo',
  brief:              'Briefing',
  style:              'Estilo Visual',
  colors:             'Colores',
  typography:         'Tipografia',
  voice:              'Tono de Voz',
  tagline:            'Tagline',
  'graphic-resources':'Recursos Gráficos',
  guidelines:         'Guidelines',
  preview:            'Preview',
  export:             'Exportar',
};

export function WizardProgress() {
  const { steps, currentStep } = useWizardStore();

  const completedCount = PROGRESS_STEPS.filter(
    (s) => steps[s]?.completed,
  ).length;
  const progress = (completedCount / PROGRESS_STEPS.length) * 100;

  return (
    <nav className="flex flex-col gap-1 p-4">
      {/* Progress bar */}
      <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-gray-200">
        <div
          className="h-full rounded-full bg-fbc-violet transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Step list */}
      {WIZARD_STEPS.map((step) => (
        <div
          key={step}
          className={`rounded-lg px-3 py-2 text-sm ${
            step === currentStep
              ? 'bg-fbc-violet font-semibold text-white'
              : steps[step]?.completed
                ? 'text-fbc-dark'
                : 'text-fbc-gray'
          }`}
        >
          {steps[step]?.completed && '✓ '}
          {STEP_LABELS[step]}
        </div>
      ))}
    </nav>
  );
}
