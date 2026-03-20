import type { VoiceAxes, ColorProportions, LogoVariant, GuidelineClassification } from '@fbc/types';

export interface ColorToken {
  hex: string;    // '#FF3C5F'
  rgb: string;    // 'rgb(255, 60, 95)'
  cmyk: string;   // 'cmyk(0, 76, 63, 0)'
  hsl: string;    // 'hsl(348, 100%, 62%)'
  name: string;   // nombre legible: 'Coral Red'
  role: string;   // 'Primary Brand Color'
  wcagRatio: number; // ratio de contraste con blanco
}

export interface BrandSchema {
  version: '1.0' | '1.1';

  meta: {
    brandId: string;      // UUID
    createdAt: string;    // ISO 8601
    updatedAt: string;
    exportedAt: string | null;
  };

  identity: {
    companyName: string;
    tagline: string;
    industry: string;
    personality: string[];  // 3-5 adjetivos elegidos por el usuario
    stylePreset: 'minimal' | 'bold' | 'playful' | 'corporate' | 'tech';
    // v1.1 additions
    propuestaDeValor?: string;
    publicoObjetivo?: string;
    personalityChain?: string[];  // 5 respuestas del micro-wizard
  };

  colors: {
    primary: ColorToken;
    secondary: ColorToken;
    accent: ColorToken;
    neutral: {
      dark: ColorToken;
      mid: ColorToken;
      light: ColorToken;
    };
    background: ColorToken;
    text: ColorToken;
    // v1.1 additions
    proportions?: ColorProportions;
    harmony?: 'analogous' | 'complementary' | 'triadic' | 'split-complementary' | 'default';
  };

  typography: {
    headingFont: string;       // ej: 'Inter'
    bodyFont: string;          // ej: 'Source Serif 4'
    combination: string;       // ej: 'inter-source-serif'
    scale: {
      h1: number;
      h2: number;
      h3: number;
      body: number;
      caption: number;         // valores en px
    };
    googleFontsUrl: string;    // URL directa a Google Fonts
    // v1.1 additions
    uiFont?: string;
    buttonStyle?: 'rounded' | 'square' | 'pill';
    spacingBehavior?: 'compact' | 'balanced' | 'spacious';
    sophisticationLevel?: number;
  };

  logo: {
    type: 'generated' | 'uploaded';
    primary: string;   // Supabase Storage URL — SVG color
    white: string;     // SVG blanco
    black: string;     // SVG negro
    initials: string;  // ej: 'FC' para Fast-Brand Creator
    shape: 'circle' | 'square' | 'hex' | null;  // si type=generated
    // v1.1 additions
    variants?: Partial<Record<LogoVariant, string>>;
    coherenceScore?: number;
    narrativeMeaning?: string;
  };

  voice: {
    profile: 'direct' | 'inspirational' | 'technical' | 'friendly' | 'bold';
    attributes: string[];     // 5 adjetivos generados por Claude
    copyExamples: {
      context: string;
      example: string;
    }[];
    // v1.1 additions
    axes?: VoiceAxes;
    statusBars?: {
      energia: number;
      emocionalidad: number;
      racionalidad: number;
    };
  };

  guidelines: {
    dos: string[];
    donts: string[];
    logoSpacingMin: string;      // ej: '16px'
    logoSizeMin: string;         // ej: '24px'
    forbiddenColors: string[];   // HEX de colores prohibidos
    // v1.1 additions
    classifications?: Record<string, GuidelineClassification>;
    contextApplications?: {
      web: string[];
      redes: string[];
      presentacion: string[];
      email: string[];
    };
  };
}
