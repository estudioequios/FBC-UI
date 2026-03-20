import type {
  VoiceAxes,
  ColorProportions,
  LogoVariant,
  TaglineApproach,
  GuidelineClassification,
} from './brand';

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

// ---------------------------------------------------------------------------
// Step data interfaces
// ---------------------------------------------------------------------------

export interface BriefStepData {
  name: string;
  industry: string;
  propuestaDeValor: string;     // required — value proposition
  publicoObjetivo: string;       // required — target audience
  personalityChain: string[];    // 5 sequential micro-wizard answers
  personality: string[];         // derived 3-5 adjectives (backward compat)
}

export interface StyleStepData {
  stylePreset: 'minimal' | 'bold' | 'playful' | 'corporate' | 'tech';
  contextAware?: boolean;        // true if style was AI-suggested based on brief
}

export interface ColorsStepData {
  primaryHex: string;
  paletteGenerated: boolean;
  harmony?: 'analogous' | 'complementary' | 'triadic' | 'split-complementary' | 'default';
  sourceImage?: string;                  // Supabase storage URL of uploaded image
  extractedColors?: string[];            // hex colors extracted from image
  colorProportions?: ColorProportions;   // usage percentages
}

export interface TypographyStepData {
  headingFont: string;
  bodyFont: string;
  combination: string;
  uiFont?: string;
  buttonStyle?: 'rounded' | 'square' | 'pill';
  spacingBehavior?: 'compact' | 'balanced' | 'spacious';
  sophisticationLevel?: number;  // 0-100 slider
}

export interface LogoStepData {
  type: 'generated' | 'uploaded' | 'external';
  shape?: 'circle' | 'square' | 'hex' | 'diamond' | 'triangle';
  fontWeight?: string;
  logoUrl?: string;
  coherenceScore?: number;
  variants?: Partial<Record<LogoVariant, string>>;
  narrativeMeaning?: string;
}

export interface VoiceStepData {
  axes: VoiceAxes;
  voiceProfile?: string;
  coherenceScore?: number;
  statusBars?: {
    energia: number;
    emocionalidad: number;
    racionalidad: number;
  };
  /** @deprecated Use axes instead. Kept for backward compat with old brands. */
  quizAnswers?: string[];
}

export interface TaglineStepData {
  selectedTagline: string;
  selectedIndex: number;
  approach?: TaglineApproach;
  strategicApproaches?: {
    approach: TaglineApproach;
    tagline: string;
    rationale: string;
  }[];
}

export interface GuidelinesStepData {
  reviewed: boolean;
  classification?: Record<string, GuidelineClassification>;
}

// ---------------------------------------------------------------------------
// Step data map
// ---------------------------------------------------------------------------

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
