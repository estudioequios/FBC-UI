'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';

// ── Types ───────────────────────────────────────────────────────────────────

type Shape = 'circle' | 'square' | 'hex';
type Weight = '400' | '600' | '700' | '900';

const SHAPES: { key: Shape; label: string; path: string }[] = [
  {
    key: 'circle',
    label: 'Círculo',
    path: 'M50,50 m-40,0 a40,40 0 1,0 80,0 a40,40 0 1,0 -80,0',
  },
  {
    key: 'square',
    label: 'Cuadrado',
    path: 'M10,10 h80 v80 h-80 z',
  },
  {
    key: 'hex',
    label: 'Hexágono',
    path: 'M50,5 L90,27.5 L90,72.5 L50,95 L10,72.5 L10,27.5 Z',
  },
];

const WEIGHTS: { value: Weight; label: string }[] = [
  { value: '400', label: 'Regular' },
  { value: '600', label: 'SemiBold' },
  { value: '700', label: 'Bold' },
  { value: '900', label: 'Black' },
];

// ── SVG generation (mirrors apps/api/src/services/logo/generate.ts) ────────

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0]!.slice(0, 2).toUpperCase();
  return (words[0]![0]! + words[words.length - 1]![0]!).toUpperCase();
}

function buildSvg(
  initials: string,
  shape: Shape,
  weight: Weight,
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

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" style="width:100%;height:100%;display:block;">${shapeEl}<text x="${cx}" y="${cx}" text-anchor="middle" dominant-baseline="central" fill="${textColor}" font-family="Arial, sans-serif" font-size="72" font-weight="${weight}">${initials}</text></svg>`;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function LogoStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted, steps } = useWizardStore();
  const [shape, setShape] = useState<Shape>('circle');
  const [weight, setWeight] = useState<Weight>('700');
  const [saving, setSaving] = useState(false);

  // Pull data from previous steps
  const brandName = (steps.brief?.data as { name?: string } | null)?.name ?? 'Brand';
  const primaryHex = (steps.colors?.data as { primaryHex?: string } | null)?.primaryHex ?? '#FF3C5F';
  const initials = useMemo(() => getInitials(brandName), [brandName]);

  // Three logo variants
  const svgColor  = buildSvg(initials, shape, weight, primaryHex, 'white');
  const svgDark   = buildSvg(initials, shape, weight, '#1A1A2E',  'white');
  const svgWhite  = buildSvg(initials, shape, weight, '#FFFFFF',  '#1A1A2E');
  // Download version keeps explicit dimensions
  const svgDownload = svgColor.replace('style="width:100%;height:100%;display:block;"', 'width="200" height="200"');
  const svgDataUrl  = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgDownload)}`;

  // Restore saved config
  useEffect(() => {
    loadStepData(brandId, 'logo').then((data) => {
      if (data?.shape) setShape(data.shape as Shape);
      if (data?.fontWeight) setWeight(data.fontWeight as Weight);
    });
  }, [brandId]);

  async function handleContinue(): Promise<boolean> {
    setSaving(true);
    try {
      await saveStepData(brandId, 'logo', {
        type: 'generated',
        shape,
        fontWeight: weight,
        logoUrl: svgDataUrl,
      });
      await advanceBrandStep(brandId, 'voice');
      setStepData('logo', { type: 'generated', shape, fontWeight: weight, logoUrl: svgDataUrl });
      markCompleted('logo');
      router.push(`/brand/${brandId}/wizard/voice`);
      return true;
    } catch {
      setSaving(false);
      return false;
    }
  }

  return (
    <StepShell
      brandId={brandId}
      step="logo"
      stepNumber={5}
      title="Logo de marca"
      description="Tu logomark de iniciales: elige forma y peso tipográfico. Se generan 3 variantes de color automáticamente."
      saving={saving}
      onContinue={handleContinue}
    >
      {/* ── Live preview ────────────────────────────────────────────────── */}
      <div>
        <p className="mb-3 text-sm font-medium text-fbc-dark">Vista previa</p>
        <div className="flex flex-wrap gap-6 items-end">
          {/* Color */}
          <div className="text-center">
            <div
              className="h-28 w-28 rounded-2xl overflow-hidden shadow-md"
              dangerouslySetInnerHTML={{ __html: svgColor }}
            />
            <p className="mt-2 text-[11px] text-fbc-gray">Color</p>
          </div>
          {/* Dark */}
          <div className="text-center">
            <div
              className="h-28 w-28 rounded-2xl overflow-hidden shadow-md"
              dangerouslySetInnerHTML={{ __html: svgDark }}
            />
            <p className="mt-2 text-[11px] text-fbc-gray">Dark</p>
          </div>
          {/* White (on dark bg) */}
          <div className="text-center">
            <div className="h-28 w-28 rounded-2xl overflow-hidden shadow-md bg-gray-900 flex items-center justify-center">
              <div dangerouslySetInnerHTML={{ __html: svgWhite }} />
            </div>
            <p className="mt-2 text-[11px] text-fbc-gray">White</p>
          </div>
        </div>
      </div>

      {/* ── Shape selector ──────────────────────────────────────────────── */}
      <div>
        <p className="mb-3 text-sm font-medium text-fbc-dark">Forma del logomark</p>
        <div className="grid grid-cols-3 gap-3">
          {SHAPES.map((s) => {
            const isSelected = shape === s.key;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => setShape(s.key)}
                className={`rounded-xl border-2 py-5 text-center transition ${
                  isSelected
                    ? 'border-fbc-coral bg-fbc-coral/5'
                    : 'border-gray-100 bg-white hover:border-gray-200'
                }`}
              >
                {/* Mini shape preview */}
                <svg
                  viewBox="0 0 100 100"
                  className="mx-auto mb-2 h-10 w-10"
                  fill={isSelected ? primaryHex : '#D1D5DB'}
                >
                  <path d={s.path} />
                </svg>
                <p className={`text-xs font-medium ${isSelected ? 'text-fbc-coral' : 'text-fbc-gray'}`}>
                  {s.label}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Font weight ─────────────────────────────────────────────────── */}
      <div>
        <p className="mb-3 text-sm font-medium text-fbc-dark">Peso tipográfico</p>
        <div className="flex gap-2">
          {WEIGHTS.map((w) => (
            <button
              key={w.value}
              type="button"
              onClick={() => setWeight(w.value)}
              className={`flex-1 rounded-lg border py-3 text-sm transition ${
                weight === w.value
                  ? 'border-fbc-coral bg-fbc-coral text-white'
                  : 'border-gray-200 text-fbc-gray hover:border-fbc-coral hover:text-fbc-coral'
              }`}
              style={{ fontWeight: parseInt(w.value) }}
            >
              {w.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Download ────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-4">
        <div className="flex-1">
          <p className="text-sm font-medium text-fbc-dark">Exportar logomark</p>
          <p className="text-xs text-fbc-gray">SVG vectorial — escala a cualquier tamaño sin pixelarse</p>
        </div>
        <a
          href={svgDataUrl}
          download={`${brandName.toLowerCase().replace(/\s+/g, '-')}-logo.svg`}
          className="rounded-lg border border-fbc-coral px-4 py-2 text-sm font-medium text-fbc-coral hover:bg-fbc-coral/5 transition"
        >
          ↓ SVG
        </a>
      </div>

      {/* ── Pro upload ──────────────────────────────────────────────────── */}
      <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50 p-5 text-center">
        <p className="text-sm font-medium text-fbc-dark">¿Tienes un logo propio?</p>
        <p className="mt-1 text-xs text-fbc-gray">
          Sube tu logo SVG o PNG · Disponible en{' '}
          <span className="font-semibold text-fbc-coral">Plan Pro</span>
        </p>
        <button
          type="button"
          disabled
          className="mt-3 cursor-not-allowed rounded-lg border border-gray-200 px-4 py-2 text-xs text-gray-400"
        >
          Subir logo (Pro)
        </button>
      </div>
    </StepShell>
  );
}
