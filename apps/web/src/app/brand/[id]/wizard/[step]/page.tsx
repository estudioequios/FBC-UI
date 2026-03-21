import { notFound } from 'next/navigation';
import { WIZARD_STEPS } from '@fbc/types';
import type { WizardStep } from '@fbc/types';
import { BriefStep }             from '@/components/wizard/steps/BriefStep';
import { StyleStep }             from '@/components/wizard/steps/StyleStep';
import { ColorsStep }            from '@/components/wizard/steps/ColorsStep';
import { TypographyStep }        from '@/components/wizard/steps/TypographyStep';
import { LogoStep }              from '@/components/wizard/steps/LogoStep';
import { VoiceStep }             from '@/components/wizard/steps/VoiceStep';
import { TaglineStep }           from '@/components/wizard/steps/TaglineStep';
import { GraphicResourcesStep }  from '@/components/wizard/steps/GraphicResourcesStep';
import { GuidelinesStep }        from '@/components/wizard/steps/GuidelinesStep';
import { PreviewStep }           from '@/components/wizard/steps/PreviewStep';
import { ExportStep }            from '@/components/wizard/steps/ExportStep';

interface Props {
  params: { id: string; step: string };
}

export default function WizardStepPage({ params }: Props) {
  const { id: brandId, step } = params;

  if (!WIZARD_STEPS.includes(step as WizardStep)) notFound();

  switch (step as WizardStep) {
    case 'logo':               return <LogoStep             brandId={brandId} />;
    case 'brief':              return <BriefStep            brandId={brandId} />;
    case 'style':              return <StyleStep            brandId={brandId} />;
    case 'colors':             return <ColorsStep           brandId={brandId} />;
    case 'typography':         return <TypographyStep       brandId={brandId} />;
    case 'voice':              return <VoiceStep            brandId={brandId} />;
    case 'tagline':            return <TaglineStep          brandId={brandId} />;
    case 'graphic-resources':  return <GraphicResourcesStep brandId={brandId} />;
    case 'guidelines':         return <GuidelinesStep       brandId={brandId} />;
    case 'preview':            return <PreviewStep          brandId={brandId} />;
    case 'export':             return <ExportStep           brandId={brandId} />;
  }
}
