'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { VoiceStepData } from '@fbc/types';
import { useWizardStore } from '@/store/wizard';
import { saveStepData, advanceBrandStep } from '@/lib/wizard';
import { useState } from 'react';
import { generatePalette } from '@fbc/brand-schema';
import { QualityScoreCard }    from './preview/QualityScoreCard';
import { CoherenceEvaluation } from './preview/CoherenceEvaluation';
import { StrategicSummary }    from './preview/StrategicSummary';
import { SuggestedUsages }     from './preview/SuggestedUsages';

// ── Helpers ─────────────────────────────────────────────────────────────────

function buildSvgPreview(initials: string, shape: string, fillColor: string): string {
  const size = 200;
  const cx   = size / 2;
  let shapeEl: string;
  if (shape === 'circle') {
    shapeEl = `<circle cx="${cx}" cy="${cx}" r="${cx - 10}" fill="${fillColor}"/>`;
  } else if (shape === 'square') {
    shapeEl = `<rect x="10" y="10" width="${size - 20}" height="${size - 20}" rx="20" fill="${fillColor}"/>`;
  } else {
    const r   = cx - 10;
    const pts = Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cx + r * Math.sin(a)).toFixed(1)}`;
    }).join(' ');
    shapeEl = `<polygon points="${pts}" fill="${fillColor}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" style="width:100%;height:100%;display:block;">${shapeEl}<text x="${cx}" y="${cx}" text-anchor="middle" dominant-baseline="central" fill="white" font-family="Arial, sans-serif" font-size="72" font-weight="700">${initials}</text></svg>`;
}

const STEP_LABELS: Record<string, string> = {
  logo:               'Logo',
  brief:              'Brief de marca',
  style:              'Estilo visual',
  colors:             'Paleta de colores',
  typography:         'Tipografía',
  voice:              'Tono de voz',
  tagline:            'Tagline',
  'graphic-resources':'Recursos gráficos',
  guidelines:         'Brand Guidelines',
};

// ─── Component ────────────────────────────────────────────────────────────────

export function PreviewStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { steps, markCompleted, setStepData } = useWizardStore();
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  // Extract all data
  const brief      = steps.brief?.data      as { name?: string; industry?: string; personality?: string[]; personalityChain?: string[]; propuestaDeValor?: string; publicoObjetivo?: string } | undefined;
  const style      = steps.style?.data      as { stylePreset?: string } | undefined;
  const colors     = steps.colors?.data     as { primaryHex?: string } | undefined;
  const typography = steps.typography?.data as { headingFont?: string; bodyFont?: string } | undefined;
  const logo       = steps.logo?.data       as { shape?: string; logoUrl?: string; isLightLogo?: boolean } | undefined;
  const voice      = steps.voice?.data      as VoiceStepData | undefined;
  const tagline    = steps.tagline?.data    as { selectedTagline?: string } | undefined;

  const brandName   = brief?.name            ?? 'Tu Marca';
  const primaryHex  = colors?.primaryHex     ?? '#5B5BD6';
  const headingFont = typography?.headingFont ?? 'Inter';
  const taglineText = tagline?.selectedTagline ?? '';
  const personality = brief?.personalityChain ?? brief?.personality ?? [];

  const initials = brandName.trim().split(/\s+/).reduce((acc, w, i, arr) =>
    i === 0 || i === arr.length - 1 ? acc + w[0]!.toUpperCase() : acc, '').slice(0, 2) || 'FG';

  const palette     = generatePalette(primaryHex);
  const topSwatches = [palette.primary, palette.secondary, palette.accent, palette.neutral.dark];

  const logoDataUrl = logo?.logoUrl ??
    `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
      buildSvgPreview(initials, logo?.shape ?? 'circle', primaryHex)
    )}`;

  const completedKeys = Object.entries(steps)
    .filter(([key, s]) => s?.completed && STEP_LABELS[key])
    .map(([key]) => key);

  async function handleContinue() {
    setSaving(true);
    try {
      await saveStepData(brandId, 'preview', {});
      await advanceBrandStep(brandId, 'export');
      setStepData('preview', {});
      markCompleted('preview');
      router.push(`/brand/${brandId}/wizard/export`);
    } catch {
      setSaving(false);
      setSaveError('No se pudo guardar. Comprueba tu conexión e inténtalo de nuevo.');
    }
  }

  return (
    <div className="space-y-6">
      {/* Step header */}
      <div>
        <div className="mb-1 flex items-center gap-2">
          <span
            className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white"
            style={{ backgroundColor: primaryHex }}
          >
            10
          </span>
          <p className="text-xs font-medium uppercase tracking-wider text-fbc-gray">Paso 10 de 11</p>
        </div>
        <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-gray-100">
          <div className="h-full rounded-full" style={{ width: '90.9%', backgroundColor: primaryHex }} />
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-fbc-dark">Preview del Brand Book</h2>
        <p className="mt-1 text-fbc-gray">Tu identidad de marca completa. Lista para exportar.</p>
      </div>

      {/* ── Quality score ─────────────────────────────────────────────── */}
      <QualityScoreCard
        completedSteps={completedKeys.length}
        totalSteps={Object.keys(STEP_LABELS).length}
        primaryColor={primaryHex}
      />

      {/* ── Mini Brand Book cover ─────────────────────────────────────── */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-lg">
        {/* Cover */}
        <div
          className="relative flex min-h-48 flex-col justify-end px-8 py-8"
          style={{ backgroundColor: primaryHex }}
        >
          <div
            className="absolute left-6 top-6 h-14 w-14 overflow-hidden rounded-xl"
            dangerouslySetInnerHTML={{
              __html: buildSvgPreview(initials, logo?.shape ?? 'circle', 'rgba(255,255,255,0.2)'),
            }}
          />
          <h3
            className="text-3xl font-bold text-white"
            style={{ fontFamily: `'${headingFont}', sans-serif` }}
          >
            {brandName}
          </h3>
          {taglineText && (
            <p className="mt-1 text-base text-white/80">{taglineText}</p>
          )}
          {brief?.industry && (
            <span className="mt-3 inline-block w-fit rounded-full bg-white/20 px-3 py-0.5 text-xs text-white">
              {brief.industry}
            </span>
          )}
        </div>

        {/* Palette strip */}
        <div className="flex h-8">
          {topSwatches.map((t, i) => (
            <div key={i} className="flex-1" style={{ backgroundColor: t.hex }} />
          ))}
        </div>

        {/* Data grid */}
        <div className="grid grid-cols-2 divide-x divide-y divide-gray-100 bg-white sm:grid-cols-4">
          {[
            { label: 'Estilo',         value: style?.stylePreset ?? '—' },
            { label: 'Tipografía',     value: `${headingFont} · ${typography?.bodyFont ?? headingFont}` },
            { label: 'Voz',            value: voice?.voiceProfile ?? '—' },
            { label: 'Color primario', value: primaryHex.toUpperCase() },
          ].map(({ label, value }) => (
            <div key={label} className="p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-fbc-gray">{label}</p>
              <p className="mt-1 truncate text-sm font-semibold capitalize text-fbc-dark">{value}</p>
            </div>
          ))}
        </div>

        {/* Personality chips */}
        {personality.length > 0 && (
          <div className="border-t border-gray-100 bg-white px-5 py-4">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-fbc-gray">Personalidad</p>
            <div className="flex flex-wrap gap-2">
              {personality.slice(0, 5).map((p) => (
                <span
                  key={p}
                  className="rounded-full border px-3 py-0.5 text-xs font-medium"
                  style={{ borderColor: primaryHex, color: primaryHex }}
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Landing page mockup ───────────────────────────────────────── */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-gray-50">
        <div className="border-b border-gray-100 bg-white px-4 py-3">
          <p className="text-sm font-semibold text-fbc-dark">Mockup de landing page</p>
        </div>
        <div className="p-4">
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between px-4 py-2.5 shadow-sm">
              <div className="flex items-center gap-2">
                <img
                  src={logoDataUrl}
                  alt=""
                  className="h-7 w-7 rounded object-contain"
                  style={logo?.isLightLogo ? { backgroundColor: '#1a1a2e' } : undefined}
                />
                <span className="text-sm font-bold text-gray-900" style={{ fontFamily: `'${headingFont}', sans-serif` }}>
                  {brandName}
                </span>
              </div>
              <div className="rounded-lg px-3 py-1 text-[11px] font-semibold text-white" style={{ backgroundColor: primaryHex }}>
                Empezar →
              </div>
            </div>
            <div
              className="flex flex-col items-center px-6 py-8 text-center"
              style={{ background: `linear-gradient(135deg, ${primaryHex}08, ${primaryHex}18)` }}
            >
              <h3 className="mb-2 text-2xl font-bold text-gray-900" style={{ fontFamily: `'${headingFont}', sans-serif` }}>
                {taglineText || `Bienvenido a ${brandName}`}
              </h3>
              <p className="mb-4 max-w-xs text-xs text-gray-500">
                {brief?.propuestaDeValor?.slice(0, 100) ?? 'La solución que tu negocio necesita para crecer con identidad.'}
              </p>
              <div className="rounded-xl px-5 py-2.5 text-xs font-bold text-white" style={{ backgroundColor: primaryHex }}>
                Prueba gratis — sin tarjeta de crédito
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Coherence evaluation ──────────────────────────────────────── */}
      <CoherenceEvaluation
        primaryColor={primaryHex}
        style={style?.stylePreset}
        voiceProfile={voice?.voiceProfile}
        personality={personality}
        headingFont={headingFont}
        industry={brief?.industry}
        brandName={brandName}
        tagline={taglineText}
        propuestaDeValor={brief?.propuestaDeValor}
        voiceAxes={voice?.axes}
      />

      {/* ── Strategic summary ─────────────────────────────────────────── */}
      <StrategicSummary
        brandName={brandName}
        industry={brief?.industry}
        personality={personality}
        voiceProfile={voice?.voiceProfile}
        stylePreset={style?.stylePreset}
        tagline={taglineText}
        propuestaDeValor={brief?.propuestaDeValor}
        publicoObjetivo={brief?.publicoObjetivo}
        headingFont={headingFont}
        primaryHex={primaryHex}
      />

      {/* ── Completed steps ───────────────────────────────────────────── */}
      <div className="rounded-xl border border-gray-100 bg-white p-5">
        <p className="mb-3 text-sm font-semibold text-fbc-dark">
          {completedKeys.length} de {Object.keys(STEP_LABELS).length} pasos completados
        </p>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {Object.keys(STEP_LABELS).map((key) => {
            const done = completedKeys.includes(key);
            return (
              <div
                key={key}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs ${
                  done ? 'bg-green-50 text-green-700' : 'bg-gray-50 text-gray-400'
                }`}
              >
                <span>{done ? '✓' : '○'}</span>
                <span className="font-medium">{STEP_LABELS[key]}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Suggested usages ──────────────────────────────────────────── */}
      <SuggestedUsages />

      {/* ── Save error banner ──────────────────────────────────────────── */}
      {saveError && (
        <div className="flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
          <span aria-hidden="true">⚠</span>
          <span>{saveError}</span>
        </div>
      )}

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-4">
        <Link
          href={`/brand/${brandId}/preview`}
          target="_blank"
          className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-medium text-fbc-dark transition hover:border-fbc-violet hover:text-fbc-violet"
        >
          ↗ Ver Brand Book completo
        </Link>
        <button
          onClick={handleContinue}
          disabled={saving}
          className="flex-1 rounded-xl px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
          style={{ backgroundColor: primaryHex }}
        >
          {saving ? 'Guardando…' : 'Exportar Brand Book →'}
        </button>
      </div>
    </div>
  );
}
