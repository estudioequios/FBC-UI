export const WIZARD_STEPS = [
  'brief',
  'style',
  'colors',
  'typography',
  'logo',
  'voice',
  'tagline',
  'guidelines',
  'preview',
  'export',
] as const;

export type WizardStep = (typeof WIZARD_STEPS)[number];

/** Steps that count toward progress (excluding preview and export) */
export const PROGRESS_STEPS = WIZARD_STEPS.slice(0, 8);

export interface BriefStepData {
  name: string;
  industry: string;
  personality: string[]; // 3 adjectives
}

export interface StyleStepData {
  stylePreset: 'minimal' | 'bold' | 'playful' | 'corporate' | 'tech';
}

export interface ColorsStepData {
  primaryHex: string;
  paletteGenerated: boolean;
}

export interface TypographyStepData {
  headingFont: string;
  bodyFont: string;
  combination: string;
}

export interface LogoStepData {
  type: 'generated' | 'uploaded';
  shape?: 'circle' | 'square' | 'hex';
  fontWeight?: string;
  logoUrl?: string;
}

export interface VoiceStepData {
  quizAnswers: string[]; // 5 answers: 'a' | 'b' | 'c' | 'd'
  voiceProfile?: string;
}

export interface TaglineStepData {
  selectedTagline: string;
  selectedIndex: number;
}

export interface GuidelinesStepData {
  reviewed: boolean;
}

export interface StepData {
  brief: BriefStepData;
  style: StyleStepData;
  colors: ColorsStepData;
  typography: TypographyStepData;
  logo: LogoStepData;
  voice: VoiceStepData;
  tagline: TaglineStepData;
  guidelines: GuidelinesStepData;
  preview: Record<string, never>;
  export: Record<string, never>;
}
