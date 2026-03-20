import { z } from 'zod';

export const colorTokenValidator = z.object({
  hex: z.string().regex(/^#[A-Fa-f0-9]{6}$/),
  rgb: z.string(),
  cmyk: z.string(),
  hsl: z.string(),
  name: z.string().min(1),
  role: z.string().min(1),
  wcagRatio: z.number().positive(),
});

const neutralColorsValidator = z.object({
  dark: colorTokenValidator,
  mid: colorTokenValidator,
  light: colorTokenValidator,
});

const voiceAxesValidator = z.object({
  formalCercano: z.number().min(0).max(100),
  racionalEmocional: z.number().min(0).max(100),
  conservadorAudaz: z.number().min(0).max(100),
  tecnicoSimple: z.number().min(0).max(100),
});

const colorProportionsValidator = z.object({
  primary: z.number().min(0).max(100),
  secondary: z.number().min(0).max(100),
  accent: z.number().min(0).max(100),
  neutral: z.number().min(0).max(100),
  background: z.number().min(0).max(100),
});

const guidelineClassificationValidator = z.enum(['critica', 'recomendacion', 'ajustable']);

const logoVariantValidator = z.enum([
  'principal', 'logomark', 'wordmark', 'icon-app', 'monochrome', 'social-media',
]);

const harmonyValidator = z.enum([
  'analogous', 'complementary', 'triadic', 'split-complementary', 'default',
]);

export const brandSchemaValidator = z.object({
  version: z.enum(['1.0', '1.1']),

  meta: z.object({
    brandId: z.string().uuid(),
    createdAt: z.string().datetime(),
    updatedAt: z.string().datetime(),
    exportedAt: z.string().datetime().nullable(),
  }),

  identity: z.object({
    companyName: z.string().min(1),
    tagline: z.string(),
    industry: z.string().min(1),
    personality: z.array(z.string()).min(1).max(5),
    stylePreset: z.enum(['minimal', 'bold', 'playful', 'corporate', 'tech']),
    // v1.1
    propuestaDeValor: z.string().optional(),
    publicoObjetivo: z.string().optional(),
    personalityChain: z.array(z.string()).max(5).optional(),
  }),

  colors: z.object({
    primary: colorTokenValidator,
    secondary: colorTokenValidator,
    accent: colorTokenValidator,
    neutral: neutralColorsValidator,
    background: colorTokenValidator,
    text: colorTokenValidator,
    // v1.1
    proportions: colorProportionsValidator.optional(),
    harmony: harmonyValidator.optional(),
  }),

  typography: z.object({
    headingFont: z.string().min(1),
    bodyFont: z.string().min(1),
    combination: z.string().min(1),
    scale: z.object({
      h1: z.number().positive(),
      h2: z.number().positive(),
      h3: z.number().positive(),
      body: z.number().positive(),
      caption: z.number().positive(),
    }),
    googleFontsUrl: z.string().url(),
    // v1.1
    uiFont: z.string().optional(),
    buttonStyle: z.enum(['rounded', 'square', 'pill']).optional(),
    spacingBehavior: z.enum(['compact', 'balanced', 'spacious']).optional(),
    sophisticationLevel: z.number().min(0).max(100).optional(),
  }),

  logo: z.object({
    type: z.enum(['generated', 'uploaded']),
    primary: z.string().url(),
    white: z.string().url(),
    black: z.string().url(),
    initials: z.string().min(1).max(3),
    shape: z.enum(['circle', 'square', 'hex']).nullable(),
    // v1.1
    variants: z.record(logoVariantValidator, z.string()).optional(),
    coherenceScore: z.number().min(0).max(100).optional(),
    narrativeMeaning: z.string().optional(),
  }),

  voice: z.object({
    profile: z.enum(['direct', 'inspirational', 'technical', 'friendly', 'bold']),
    attributes: z.array(z.string()).min(1).max(10),
    copyExamples: z
      .array(
        z.object({
          context: z.string().min(1),
          example: z.string().min(1),
        }),
      )
      .min(1),
    // v1.1
    axes: voiceAxesValidator.optional(),
    statusBars: z.object({
      energia: z.number().min(0).max(100),
      emocionalidad: z.number().min(0).max(100),
      racionalidad: z.number().min(0).max(100),
    }).optional(),
  }),

  guidelines: z.object({
    dos: z.array(z.string()).min(1),
    donts: z.array(z.string()).min(1),
    logoSpacingMin: z.string(),
    logoSizeMin: z.string(),
    forbiddenColors: z.array(z.string()),
    // v1.1
    classifications: z.record(z.string(), guidelineClassificationValidator).optional(),
    contextApplications: z.object({
      web: z.array(z.string()),
      redes: z.array(z.string()),
      presentacion: z.array(z.string()),
      email: z.array(z.string()),
    }).optional(),
  }),
});
