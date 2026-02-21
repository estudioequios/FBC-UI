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

export const brandSchemaValidator = z.object({
  version: z.literal('1.0'),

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
    personality: z.array(z.string()).length(3),
    stylePreset: z.enum(['minimal', 'bold', 'playful', 'corporate', 'tech']),
  }),

  colors: z.object({
    primary: colorTokenValidator,
    secondary: colorTokenValidator,
    accent: colorTokenValidator,
    neutral: neutralColorsValidator,
    background: colorTokenValidator,
    text: colorTokenValidator,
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
  }),

  logo: z.object({
    type: z.enum(['generated', 'uploaded']),
    primary: z.string().url(),
    white: z.string().url(),
    black: z.string().url(),
    initials: z.string().min(1).max(3),
    shape: z.enum(['circle', 'square', 'hex']).nullable(),
  }),

  voice: z.object({
    profile: z.enum(['direct', 'inspirational', 'technical', 'friendly', 'bold']),
    attributes: z.array(z.string()).length(5),
    copyExamples: z
      .array(
        z.object({
          context: z.string().min(1),
          example: z.string().min(1),
        }),
      )
      .min(3),
  }),

  guidelines: z.object({
    dos: z.array(z.string()).min(3),
    donts: z.array(z.string()).min(3),
    logoSpacingMin: z.string(),
    logoSizeMin: z.string(),
    forbiddenColors: z.array(z.string()),
  }),
});
