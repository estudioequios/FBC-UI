import { notFound } from 'next/navigation';
import { WIZARD_STEPS } from '@fbc/types';
import type { WizardStep } from '@fbc/types';
import { BriefStep }      from '@/components/wizard/steps/BriefStep';
import { StyleStep }      from '@/components/wizard/steps/StyleStep';
import { ColorsStep }     from '@/components/wizard/steps/ColorsStep';
import { TypographyStep } from '@/components/wizard/steps/TypographyStep';
import { LogoStep }       from '@/components/wizard/steps/LogoStep';
import { VoiceStep }      from '@/components/wizard/steps/VoiceStep';
import { TaglineStep }    from '@/components/wizard/steps/TaglineStep';
import { GuidelinesStep } from '@/components/wizard/steps/GuidelinesStep';

interface Props {
  params: { id: string; step: string };
}

export default function WizardStepPage({ params }: Props) {
  const { id: brandId, step } = params;

  if (!WIZARD_STEPS.includes(step as WizardStep)) notFound();

  switch (step as WizardStep) {
    case 'brief':      return <BriefStep      brandId={brandId} />;
    case 'style':      return <StyleStep       brandId={brandId} />;
    case 'colors':     return <ColorsStep      brandId={brandId} />;
    case 'typography': return <TypographyStep  brandId={brandId} />;
    case 'logo':       return <LogoStep        brandId={brandId} />;
    case 'voice':      return <VoiceStep       brandId={brandId} />;
    case 'tagline':    return <TaglineStep     brandId={brandId} />;
    case 'guidelines': return <GuidelinesStep  brandId={brandId} />;
    default:
      return (
        <div className="mx-auto max-w-2xl py-10">
          <h2 className="text-2xl font-bold capitalize text-fbc-dark">{step}</h2>
          <p className="mt-2 text-fbc-gray">Este paso estará disponible próximamente.</p>
        </div>
      );
  }
}
