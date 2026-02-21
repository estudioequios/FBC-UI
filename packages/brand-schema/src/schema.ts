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
  version: '1.0';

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
    personality: string[];  // 3 adjetivos elegidos por el usuario
    stylePreset: 'minimal' | 'bold' | 'playful' | 'corporate' | 'tech';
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
  };

  logo: {
    type: 'generated' | 'uploaded';
    primary: string;   // Supabase Storage URL — SVG color
    white: string;     // SVG blanco
    black: string;     // SVG negro
    initials: string;  // ej: 'FC' para Fast-Brand Creator
    shape: 'circle' | 'square' | 'hex' | null;  // si type=generated
  };

  voice: {
    profile: 'direct' | 'inspirational' | 'technical' | 'friendly' | 'bold';
    attributes: string[];     // 5 adjetivos generados por Claude
    copyExamples: {
      context: string;
      example: string;
    }[];
  };

  guidelines: {
    dos: string[];
    donts: string[];
    logoSpacingMin: string;      // ej: '16px'
    logoSizeMin: string;         // ej: '24px'
    forbiddenColors: string[];   // HEX de colores prohibidos
  };
}
