'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/auth';
import { generatePalette } from '@fbc/brand-schema';

// ── Types ───────────────────────────────────────────────────────────────────

interface StepRecord {
  step: string;
  step_data: Record<string, unknown>;
}

interface BrandData {
  name: string;
  tagline: string;
  industry: string;
  personality: string[];
  stylePreset: string;
  primaryHex: string;
  headingFont: string;
  bodyFont: string;
  fontCombo: string;
  logoSvg: string;
  logoShape: string;
  voiceProfile: string;
  voiceAttributes: string[];
  initials: string;
}

// ── SVG builder (same as LogoStep) ──────────────────────────────────────────

function buildLogoSvg(
  initials: string,
  shape: string,
  fillColor: string,
  textColor = 'white',
): string {
  const size = 200;
  const cx = size / 2;
  let shapeEl: string;

  if (shape === 'circle') {
    shapeEl = `<circle cx="${cx}" cy="${cx}" r="${cx - 10}" fill="${fillColor}"/>`;
  } else if (shape === 'square') {
    shapeEl = `<rect x="10" y="10" width="${size - 20}" height="${size - 20}" rx="20" fill="${fillColor}"/>`;
  } else {
    const r = cx - 10;
    const pts = Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cx + r * Math.sin(a)).toFixed(1)}`;
    }).join(' ');
    shapeEl = `<polygon points="${pts}" fill="${fillColor}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" style="width:100%;height:100%;display:block;">${shapeEl}<text x="${cx}" y="${cx}" text-anchor="middle" dominant-baseline="central" fill="${textColor}" font-family="Arial, sans-serif" font-size="72" font-weight="700">${initials}</text></svg>`;
}

const VOICE_LABELS: Record<string, string> = {
  direct: 'Directa y Concisa',
  inspirational: 'Inspiracional',
  technical: 'Técnica y Precisa',
  friendly: 'Cercana y Empática',
};

// Attributes per voice profile — mirrors VoiceStep.tsx VOICE_PROFILES
const VOICE_ATTRIBUTES: Record<string, string[]> = {
  direct:        ['Concisa', 'Segura', 'Eficiente', 'Honesta', 'Clara'],
  inspirational: ['Motivadora', 'Aspiracional', 'Energética', 'Positiva', 'Visionaria'],
  technical:     ['Precisa', 'Analítica', 'Experta', 'Rigurosa', 'Factual'],
  friendly:      ['Empática', 'Cálida', 'Accesible', 'Auténtica', 'Confiable'],
};

const STYLE_LABELS: Record<string, string> = {
  minimal: 'Minimal',
  bold: 'Bold',
  playful: 'Playful',
  corporate: 'Corporate',
  tech: 'Tech',
};

// ── Section heading component ─────────────────────────────────────────────────

function SectionHeading({ number, title, primaryHex }: { number: string; title: string; primaryHex: string }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
        style={{ backgroundColor: primaryHex }}
      >
        {number}
      </span>
      <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      <div className="flex-1 border-t border-gray-200" />
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function PreviewPage({ params }: { params: { id: string } }) {
  const { id: brandId } = params;
  const [brand, setBrand] = useState<BrandData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadBrand() {
      try {
        const { data, error: err } = await supabase
          .from('brand_steps')
          .select('step, step_data')
          .eq('brand_id', brandId);

        if (err || !data) throw new Error('No se pudo cargar el Brand Book');

        const steps: Record<string, Record<string, unknown>> = {};
        (data as StepRecord[]).forEach((row) => {
          steps[row.step] = row.step_data;
        });

        const brief      = steps['brief']      ?? {};
        const colors     = steps['colors']     ?? {};
        const typography = steps['typography'] ?? {};
        const logo       = steps['logo']       ?? {};
        const voice      = steps['voice']      ?? {};
        const tagline    = steps['tagline']    ?? {};

        const name = String(brief['name'] ?? 'Mi Marca');

        setBrand({
          name,
          tagline:       String(tagline['selectedTagline'] ?? ''),
          industry:      String(brief['industry']          ?? ''),
          personality:   (brief['personality']  as string[]) ?? [],
          stylePreset:   String((steps['style'] ?? {})['stylePreset'] ?? 'minimal'),
          primaryHex:    String(colors['primaryHex']      ?? '#FF3C5F'),
          headingFont:   String(typography['headingFont'] ?? 'Inter'),
          bodyFont:      String(typography['bodyFont']    ?? 'Inter'),
          fontCombo:     String(typography['combination'] ?? 'inter'),
          logoSvg:       String(logo['logoUrl']           ?? ''),
          logoShape:     String(logo['shape']             ?? 'circle'),
          voiceProfile:  String(voice['voiceProfile']     ?? 'direct'),
          voiceAttributes: VOICE_ATTRIBUTES[String(voice['voiceProfile'] ?? 'direct')] ?? ['Concisa', 'Segura', 'Clara'],
          initials:      name.trim().split(/\s+/).reduce((acc, w, i, arr) =>
            i === 0 || i === arr.length - 1 ? acc + w[0]!.toUpperCase() : acc, '').slice(0, 2),
        });
      } catch {
        setError('No se pudo cargar el Brand Book. Verifica que hayas completado el wizard.');
      } finally {
        setLoading(false);
      }
    }
    loadBrand();
  }, [brandId]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-fbc-coral border-t-transparent" />
          <p className="mt-4 text-fbc-gray">Cargando tu Brand Book…</p>
        </div>
      </div>
    );
  }

  if (error || !brand) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-red-500">{error || 'Brand Book no encontrado.'}</p>
          <Link href="/dashboard" className="mt-4 inline-block text-fbc-coral underline">
            Volver al dashboard
          </Link>
        </div>
      </div>
    );
  }

  const palette = generatePalette(brand.primaryHex);
  const swatches = [
    { token: palette.primary,      role: 'Primario' },
    { token: palette.secondary,    role: 'Secundario' },
    { token: palette.accent,       role: 'Acento' },
    { token: palette.neutral.dark, role: 'Dark' },
    { token: palette.neutral.mid,  role: 'Mid' },
    { token: palette.neutral.light,role: 'Light' },
  ];

  const svgColor = buildLogoSvg(brand.initials, brand.logoShape, brand.primaryHex, 'white');
  const svgDark  = buildLogoSvg(brand.initials, brand.logoShape, '#1A1A2E', 'white');
  const svgWhite = buildLogoSvg(brand.initials, brand.logoShape, '#FFFFFF', '#1A1A2E');

  const googleFontsUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(brand.headingFont)}:wght@700&family=${encodeURIComponent(brand.bodyFont)}:wght@400;500&display=swap`;

  return (
    <>
      <style>{`@import url('${googleFontsUrl}');`}</style>

      {/* ── Navigation ──────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-sm text-fbc-gray hover:text-fbc-coral">
              ← Dashboard
            </Link>
            <span className="text-gray-300">|</span>
            <span className="text-sm font-semibold text-fbc-dark">{brand.name}</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href={`/brand/${brandId}/wizard/export`}
              className="rounded-full border border-fbc-coral px-4 py-1.5 text-sm font-medium text-fbc-coral hover:bg-fbc-coral/5 transition"
            >
              Exportar →
            </Link>
            <button
              onClick={() => window.print()}
              className="rounded-full px-4 py-1.5 text-sm font-medium text-white transition"
              style={{ backgroundColor: brand.primaryHex }}
            >
              Imprimir PDF
            </button>
          </div>
        </div>
      </nav>

      <div className="bg-gray-50 print:bg-white">
        <div className="mx-auto max-w-5xl px-6 py-12 print:px-0 print:py-0 space-y-16 print:space-y-0">

          {/* ══ COVER ════════════════════════════════════════════════════ */}
          <section
            className="relative overflow-hidden rounded-3xl print:rounded-none print:min-h-screen print:flex print:items-center print:justify-center"
            style={{ backgroundColor: brand.primaryHex }}
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <svg width="100%" height="100%">
                <pattern id="grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
                </pattern>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>

            <div className="relative px-12 py-20 text-white">
              {/* Logo mark */}
              <div className="mb-8 h-20 w-20" dangerouslySetInnerHTML={{ __html: buildLogoSvg(brand.initials, brand.logoShape, 'rgba(255,255,255,0.2)', 'white') }} />

              <p className="mb-2 text-sm font-medium uppercase tracking-[0.3em] opacity-70">Brand Book</p>
              <h1
                className="text-6xl font-bold leading-none"
                style={{ fontFamily: `'${brand.headingFont}', sans-serif` }}
              >
                {brand.name}
              </h1>
              {brand.tagline && (
                <p
                  className="mt-4 text-2xl opacity-90"
                  style={{ fontFamily: `'${brand.bodyFont}', sans-serif` }}
                >
                  {brand.tagline}
                </p>
              )}
              <div className="mt-8 flex flex-wrap gap-3">
                {brand.industry && (
                  <span className="rounded-full bg-white/20 px-4 py-1 text-sm font-medium">
                    {brand.industry}
                  </span>
                )}
                <span className="rounded-full bg-white/20 px-4 py-1 text-sm font-medium">
                  {STYLE_LABELS[brand.stylePreset] ?? brand.stylePreset}
                </span>
                {brand.personality.map((p) => (
                  <span key={p} className="rounded-full bg-white/10 px-4 py-1 text-sm">
                    {p}
                  </span>
                ))}
              </div>
              <p className="mt-12 text-xs opacity-40">
                Generado con Fast-Brand Creator by Equios · {new Date().getFullYear()}
              </p>
            </div>
          </section>

          {/* ══ COLORS ═══════════════════════════════════════════════════ */}
          <section className="print:pt-16">
            <SectionHeading number="01" title="Paleta de colores" primaryHex={brand.primaryHex} />
            <div className="grid gap-4 sm:grid-cols-3">
              {swatches.map(({ token, role }) => (
                <div key={role} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                  <div className="h-24" style={{ backgroundColor: token.hex }} />
                  <div className="p-4">
                    <p className="font-semibold text-gray-900">{role}</p>
                    <p className="mt-0.5 font-mono text-sm text-gray-500">{token.hex.toUpperCase()}</p>
                    <p className="mt-0.5 text-xs text-gray-400">{token.rgb}</p>
                    <p className="mt-0.5 text-xs text-gray-400">{token.hsl}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ══ TYPOGRAPHY ═══════════════════════════════════════════════ */}
          <section className="print:pt-16">
            <SectionHeading number="02" title="Tipografía" primaryHex={brand.primaryHex} />
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Heading font */}
              <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">Titular</p>
                <p
                  className="text-4xl font-bold leading-tight text-gray-900"
                  style={{ fontFamily: `'${brand.headingFont}', sans-serif` }}
                >
                  {brand.name}
                </p>
                <div className="mt-4 space-y-1">
                  {['H1 — 48px Bold', 'H2 — 36px Bold', 'H3 — 24px SemiBold'].map((size) => (
                    <p
                      key={size}
                      className="text-sm text-gray-500"
                      style={{ fontFamily: `'${brand.headingFont}', sans-serif` }}
                    >
                      {size}
                    </p>
                  ))}
                </div>
                <p className="mt-4 font-mono text-xs text-gray-400">{brand.headingFont}</p>
              </div>
              {/* Body font */}
              <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">Cuerpo</p>
                <p
                  className="text-base leading-relaxed text-gray-700"
                  style={{ fontFamily: `'${brand.bodyFont}', sans-serif` }}
                >
                  La tipografía define cómo tu marca habla sin palabras. Una buena elección genera confianza, legibilidad y coherencia en todos tus touchpoints digitales y físicos.
                </p>
                <p className="mt-4 font-mono text-xs text-gray-400">{brand.bodyFont} · 16px · 1.6 leading</p>
              </div>
            </div>
          </section>

          {/* ══ LOGO ═════════════════════════════════════════════════════ */}
          <section className="print:pt-16">
            <SectionHeading number="03" title="Logomark" primaryHex={brand.primaryHex} />
            <div className="grid gap-6 sm:grid-cols-3">
              {[
                { label: 'Color',  svg: svgColor,  bg: 'bg-white' },
                { label: 'Dark',   svg: svgDark,   bg: 'bg-white' },
                { label: 'White',  svg: svgWhite,  bg: 'bg-gray-900' },
              ].map(({ label, svg, bg }) => (
                <div key={label} className={`flex flex-col items-center rounded-2xl border border-gray-100 ${bg} p-8 shadow-sm`}>
                  <div className="h-24 w-24" dangerouslySetInnerHTML={{ __html: svg }} />
                  <p className={`mt-4 text-sm font-medium ${bg === 'bg-gray-900' ? 'text-gray-400' : 'text-gray-500'}`}>
                    {label}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <p className="text-sm font-medium text-gray-700">Regla de espacio libre</p>
              <p className="mt-1 text-xs text-gray-500">
                Mantén un espacio libre mínimo equivalente a la altura de una inicial alrededor del logo en todos los usos.
                Tamaño mínimo digital: 24px · Tamaño mínimo print: 8mm.
              </p>
            </div>
          </section>

          {/* ══ VOICE ════════════════════════════════════════════════════ */}
          <section className="print:pt-16">
            <SectionHeading number="04" title="Tono de voz" primaryHex={brand.primaryHex} />
            <div className="rounded-2xl border-2 p-8 shadow-sm" style={{ borderColor: brand.primaryHex + '40', backgroundColor: brand.primaryHex + '08' }}>
              <div className="flex flex-wrap items-start gap-8">
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Perfil de voz</p>
                  <p className="mt-1 text-2xl font-bold text-gray-900">
                    {VOICE_LABELS[brand.voiceProfile] ?? brand.voiceProfile}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(brand.voiceAttributes.length ? brand.voiceAttributes : ['Concisa', 'Segura', 'Clara', 'Eficiente', 'Honesta']).map((attr) => (
                    <span
                      key={attr}
                      className="rounded-full border px-3 py-1 text-sm font-medium"
                      style={{ borderColor: brand.primaryHex, color: brand.primaryHex }}
                    >
                      {attr}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ══ GUIDELINES ═══════════════════════════════════════════════ */}
          <section className="print:pt-16">
            <SectionHeading number="05" title="Reglas de uso" primaryHex={brand.primaryHex} />
            <div className="grid gap-6 sm:grid-cols-2">
              {[
                {
                  title: 'Colores — Sí',
                  icon: '✓',
                  cls: 'bg-green-50 border-green-100',
                  textCls: 'text-green-700',
                  rules: [
                    `Usar ${brand.primaryHex} solo para CTAs y elementos de acción`,
                    'Color Dark para textos principales (ratio WCAG AAA)',
                    'Color Light para fondos de secciones y tarjetas',
                  ],
                },
                {
                  title: 'Colores — No',
                  icon: '✗',
                  cls: 'bg-red-50 border-red-100',
                  textCls: 'text-red-700',
                  rules: [
                    'No usar el primario en más del 30% de la superficie',
                    'No combinar primario + acento en el mismo elemento',
                    'No agregar colores externos a la paleta definida',
                  ],
                },
                {
                  title: 'Tipografía — Sí',
                  icon: '✓',
                  cls: 'bg-green-50 border-green-100',
                  textCls: 'text-green-700',
                  rules: [
                    `${brand.headingFont} para H1–H3, peso 700 o superior`,
                    `${brand.bodyFont} para cuerpo, peso 400. Leading 1.5–1.75`,
                    'Máximo 3 tamaños de fuente por pantalla o página',
                  ],
                },
                {
                  title: 'Tipografía — No',
                  icon: '✗',
                  cls: 'bg-red-50 border-red-100',
                  textCls: 'text-red-700',
                  rules: [
                    'No mezclar más de 2 familias tipográficas',
                    'No usar todo en mayúsculas en cuerpo de texto',
                    'No sustituir las fuentes definidas sin aprobación',
                  ],
                },
              ].map((block) => (
                <div key={block.title} className={`rounded-2xl border p-6 ${block.cls}`}>
                  <p className={`mb-3 text-xs font-bold uppercase tracking-wider ${block.textCls}`}>
                    {block.icon} {block.title}
                  </p>
                  <ul className="space-y-2">
                    {block.rules.map((r) => (
                      <li key={r} className="text-sm text-gray-700">{r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* ══ FOOTER ═══════════════════════════════════════════════════ */}
          <footer className="border-t border-gray-200 py-8 text-center print:pt-16">
            <p className="text-xs text-gray-400">
              Brand Book de <strong className="text-gray-600">{brand.name}</strong> ·
              Generado con{' '}
              <span style={{ color: brand.primaryHex }}>Fast-Brand Creator</span>{' '}
              by Equios · {new Date().getFullYear()}
            </p>
          </footer>

        </div>
      </div>

      {/* Print styles */}
      <style>{`
        @media print {
          nav { display: none !important; }
          body { background: white !important; }
          section { page-break-after: always; }
          section:last-of-type { page-break-after: avoid; }
        }
      `}</style>
    </>
  );
}
