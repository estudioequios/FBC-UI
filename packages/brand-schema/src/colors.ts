import type { ColorToken } from './schema';

interface HSL {
  h: number;
  s: number;
  l: number;
}

export interface ColorPalette {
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
}

export type ColorHarmony = 'analogous' | 'complementary' | 'triadic' | 'split-complementary' | 'default';

export function hexToHsl(hex: string): HSL {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) throw new Error(`Invalid hex color: ${hex}`);

  let r = parseInt(result[1]!, 16) / 255;
  let g = parseInt(result[2]!, 16) / 255;
  let b = parseInt(result[3]!, 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToHex(hsl: HSL): string {
  const { h, s, l } = hsl;
  const sNorm = s / 100;
  const lNorm = l / 100;

  const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lNorm - c / 2;

  let r = 0, g = 0, b = 0;

  if (h < 60) { r = c; g = x; b = 0; }
  else if (h < 120) { r = x; g = c; b = 0; }
  else if (h < 180) { r = 0; g = c; b = x; }
  else if (h < 240) { r = 0; g = x; b = c; }
  else if (h < 300) { r = x; g = 0; b = c; }
  else { r = c; g = 0; b = x; }

  const toHex = (n: number) =>
    Math.round((n + m) * 255)
      .toString(16)
      .padStart(2, '0');

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) throw new Error(`Invalid hex color: ${hex}`);
  return {
    r: parseInt(result[1]!, 16),
    g: parseInt(result[2]!, 16),
    b: parseInt(result[3]!, 16),
  };
}

function rgbToCmyk(r: number, g: number, b: number): string {
  if (r === 0 && g === 0 && b === 0) return 'cmyk(0, 0, 0, 100)';

  const rr = r / 255;
  const gg = g / 255;
  const bb = b / 255;

  const k = 1 - Math.max(rr, gg, bb);
  const c = (1 - rr - k) / (1 - k);
  const m = (1 - gg - k) / (1 - k);
  const y = (1 - bb - k) / (1 - k);

  return `cmyk(${Math.round(c * 100)}, ${Math.round(m * 100)}, ${Math.round(y * 100)}, ${Math.round(k * 100)})`;
}

function getContrastRatio(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const luminance = (val: number) => {
    const srgb = val / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
  };
  const l = 0.2126 * luminance(r) + 0.7152 * luminance(g) + 0.0722 * luminance(b);
  // Contrast ratio with white (#FFFFFF, luminance = 1)
  return Math.round(((1 + 0.05) / (l + 0.05)) * 100) / 100;
}

function tokenFromHex(hex: string, role: string): ColorToken {
  const { r, g, b } = hexToRgb(hex);
  const hsl = hexToHsl(hex);
  return {
    hex,
    rgb: `rgb(${r}, ${g}, ${b})`,
    cmyk: rgbToCmyk(r, g, b),
    hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
    name: role,
    role,
    wcagRatio: getContrastRatio(hex),
  };
}

/**
 * Compute secondary and accent hue offsets based on the selected color harmony.
 */
function getHarmonyOffsets(harmony: ColorHarmony): { secondary: number; accent: number } {
  switch (harmony) {
    case 'analogous':
      return { secondary: 30, accent: -30 };
    case 'complementary':
      return { secondary: 180, accent: 180 };
    case 'triadic':
      return { secondary: 120, accent: 240 };
    case 'split-complementary':
      return { secondary: 150, accent: 210 };
    case 'default':
    default:
      return { secondary: 30, accent: 180 };
  }
}

/**
 * Generate a full color palette from a primary hex color.
 * Optionally specify a color harmony mode for the secondary/accent generation.
 */
export function generatePalette(
  primaryHex: string,
  harmony: ColorHarmony = 'default',
): ColorPalette {
  const hsl = hexToHsl(primaryHex);
  const offsets = getHarmonyOffsets(harmony);

  return {
    primary: tokenFromHex(primaryHex, 'Primary Brand Color'),
    secondary: tokenFromHex(
      hslToHex({ ...hsl, h: (hsl.h + offsets.secondary + 360) % 360 }),
      'Secondary',
    ),
    accent: tokenFromHex(
      hslToHex({
        ...hsl,
        h: (hsl.h + offsets.accent + 360) % 360,
        s: Math.min(hsl.s * 1.2, 100),
      }),
      'Accent',
    ),
    neutral: {
      dark: tokenFromHex(
        hslToHex({ h: hsl.h, s: 10, l: 15 }),
        'Dark Neutral',
      ),
      mid: tokenFromHex(
        hslToHex({ h: hsl.h, s: 8, l: 50 }),
        'Mid Neutral',
      ),
      light: tokenFromHex(
        hslToHex({ h: hsl.h, s: 5, l: 95 }),
        'Light Neutral',
      ),
    },
    background: tokenFromHex(
      hslToHex({ h: hsl.h, s: 3, l: 98 }),
      'Background',
    ),
    text: tokenFromHex(
      hslToHex({ h: hsl.h, s: 10, l: 10 }),
      'Text',
    ),
  };
}
