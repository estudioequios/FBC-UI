import { notFound } from 'next/navigation';
import { WIZARD_STEPS } from '@fbc/types';
import type { WizardStep } from '@fbc/types';

interface WizardStepPageProps {
  params: {
    id: string;
    step: string;
  };
}

export default function WizardStepPage({ params }: WizardStepPageProps) {
  const { id, step } = params;

  if (!WIZARD_STEPS.includes(step as WizardStep)) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h2 className="text-2xl font-bold capitalize text-fbc-dark">{step}</h2>
      {/* TODO: Render corresponding step component based on step param */}
      <p className="mt-4 text-fbc-gray">Brand ID: {id} — Step: {step}</p>
    </div>
  );
}
