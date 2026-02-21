'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useWizardStore } from '@/store/wizard';
import { saveStepData, advanceBrandStep } from '@/lib/wizard';
import { useState } from 'react';
import { generatePalette } from '@fbc/brand-schema';

// ── Helpers ─────────────────────────────────────────────────────────────────

function buildSvgPreview(initials: string, shape: string, fillColor: string): string {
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
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" style="width:100%;height:100%;display:block;">${shapeEl}<text x="${cx}" y="${cx}" text-anchor="middle" dominant-baseline="central" fill="white" font-family="Arial, sans-serif" font-size="72" font-weight="700">${initials}</text></svg>`;
}

const STEP_LABELS: Record<string, string> = {
  brief: 'Brief de marca', style: 'Estilo visual', colors: 'Paleta de colores',
  typography: 'Tipografía', logo: 'Logo', voice: 'Tono de voz',
  tagline: 'Tagline', guidelines: 'Brand Guidelines',
};

// ─── Component ────────────────────────────────────────────────────────────────

export function PreviewStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { steps, markCompleted, setStepData } = useWizardStore();
  const [saving, setSaving] = useState(false);

  // Extract all data
  const brief      = steps.brief?.data      as { name?: string; industry?: string; personality?: string[] }  | null;
  const style      = steps.style?.data      as { stylePreset?: string }                                       | null;
  const colors     = steps.colors?.data     as { primaryHex?: string }                                        | null;
  const typography = steps.typography?.data as { headingFont?: string; bodyFont?: string }                    | null;
  const logo       = steps.logo?.data       as { shape?: string; fontWeight?: string }                        | null;
  const voice      = steps.voice?.data      as { voiceProfile?: string }                                      | null;
  const tagline    = steps.tagline?.data    as { selectedTagline?: string }                                    | null;

  const brandName  = brief?.name              ?? 'Tu Marca';
  const primaryHex = colors?.primaryHex        ?? '#FF3C5F';
  const headingFont= typography?.headingFont   ?? 'Inter';
  const taglineText= tagline?.selectedTagline  ?? '';
  const initials   = brandName.trim().split(/\s+/).reduce((acc, w, i, arr) =>
    i === 0 || i === arr.length - 1 ? acc + w[0]!.toUpperCase() : acc, '').slice(0, 2);

  const palette = generatePalette(primaryHex);
  const topSwatches = [palette.primary, palette.secondary, palette.accent, palette.neutral.dark];

  // Completed steps summary
  const completedSteps = Object.entries(steps)
    .filter(([key, s]) => s.completed && STEP_LABELS[key])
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
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="mb-1 flex items-center gap-2">
          <span
            className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white"
            style={{ backgroundColor: primaryHex }}
          >
            9
          </span>
          <p className="text-xs font-medium uppercase tracking-wider text-fbc-gray">Paso 9 de 10</p>
        </div>
        <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-gray-100">
          <div className="h-full rounded-full transition-all" style={{ width: '90%', backgroundColor: primaryHex }} />
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-fbc-dark">Preview del Brand Book</h2>
        <p className="mt-1 text-fbc-gray">Así se ve tu identidad de marca completa. Todo listo para exportar.</p>
      </div>

      {/* ── Mini Brand Book ──────────────────────────────────────────── */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-lg">
        {/* Cover */}
        <div
          className="relative flex min-h-48 flex-col justify-end px-8 py-8"
          style={{ backgroundColor: primaryHex }}
        >
          <div className="absolute top-6 left-6 h-14 w-14" dangerouslySetInnerHTML={{ __html: buildSvgPreview(initials, logo?.shape ?? 'circle', 'rgba(255,255,255,0.2)') }} />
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
        <div className="flex h-10">
          {topSwatches.map((t, i) => (
            <div key={i} className="flex-1" style={{ backgroundColor: t.hex }} />
          ))}
        </div>

        {/* Data grid */}
        <div className="grid grid-cols-2 divide-x divide-y divide-gray-100 bg-white sm:grid-cols-4">
          {[
            { label: 'Estilo', value: style?.stylePreset ?? '—' },
            { label: 'Tipografía', value: `${headingFont} + ${typography?.bodyFont ?? headingFont}` },
            { label: 'Voz', value: voice?.voiceProfile ?? '—' },
            { label: 'Color primario', value: primaryHex.toUpperCase() },
          ].map(({ label, value }) => (
            <div key={label} className="p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-fbc-gray">{label}</p>
              <p className="mt-1 truncate text-sm font-semibold text-fbc-dark capitalize">{value}</p>
            </div>
          ))}
        </div>

        {/* Personality chips */}
        {brief?.personality && brief.personality.length > 0 && (
          <div className="border-t border-gray-100 bg-white px-5 py-4">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-fbc-gray">Personalidad</p>
            <div className="flex flex-wrap gap-2">
              {brief.personality.map((p) => (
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

      {/* ── Completed steps ──────────────────────────────────────────── */}
      <div className="rounded-xl border border-gray-100 bg-white p-5">
        <p className="mb-3 text-sm font-semibold text-fbc-dark">
          {completedSteps.length} de 8 pasos completados
        </p>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {Object.keys(STEP_LABELS).map((key) => {
            const done = completedSteps.includes(key);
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

      {/* ── CTA ─────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-4">
        <Link
          href={`/brand/${brandId}/preview`}
          target="_blank"
          className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-medium text-fbc-dark transition hover:border-fbc-coral hover:text-fbc-coral"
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
