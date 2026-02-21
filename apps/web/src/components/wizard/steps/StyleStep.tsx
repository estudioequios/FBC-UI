'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';
import type { StyleStepData } from '@fbc/types';

// ── Style presets ─────────────────────────────────────────────────────────────

const PRESETS: {
  key: StyleStepData['stylePreset'];
  label: string;
  emoji: string;
  desc: string;
  palette: string[];
  fontSample: string;
  sampleStyle: React.CSSProperties;
}[] = [
  {
    key: 'minimal',
    label: 'Minimal',
    emoji: '◻',
    desc: 'Espacios blancos, tipografía limpia y elementos esenciales. Menos es más.',
    palette: ['#1A1A1A', '#555555', '#999999', '#F5F5F5', '#FFFFFF'],
    fontSample: 'Helvetica Neue',
    sampleStyle: { fontFamily: 'Helvetica Neue, Arial, sans-serif', fontWeight: 300, letterSpacing: '0.05em' },
  },
  {
    key: 'bold',
    label: 'Bold',
    emoji: '◼',
    desc: 'Colores saturados, tipografía heavy y presencia visual que impacta.',
    palette: ['#E63946', '#1D3557', '#F1FAEE', '#A8DADC', '#457B9D'],
    fontSample: 'Impact',
    sampleStyle: { fontFamily: 'Impact, Arial Black, sans-serif', fontWeight: 900, letterSpacing: '-0.02em' },
  },
  {
    key: 'playful',
    label: 'Playful',
    emoji: '◕',
    desc: 'Colores vibrantes, formas redondeadas y energía que conecta con las personas.',
    palette: ['#FF6B6B', '#FFE66D', '#4ECDC4', '#A8E6CF', '#FF8B94'],
    fontSample: 'Nunito',
    sampleStyle: { fontFamily: 'Nunito, Quicksand, sans-serif', fontWeight: 700, letterSpacing: '0.02em' },
  },
  {
    key: 'corporate',
    label: 'Corporate',
    emoji: '▣',
    desc: 'Azules y grises, tipografía formal y estructura que transmite confianza y seriedad.',
    palette: ['#003A70', '#0066CC', '#4A90D9', '#B8C7D8', '#F0F4F8'],
    fontSample: 'Georgia',
    sampleStyle: { fontFamily: 'Georgia, Times New Roman, serif', fontWeight: 400, letterSpacing: '0.01em' },
  },
  {
    key: 'tech',
    label: 'Tech',
    emoji: '⬡',
    desc: 'Geometría precisa, gradientes digitales y una estética que comunica innovación.',
    palette: ['#0A0A0F', '#7B2FFF', '#00D4FF', '#1A1A2E', '#16213E'],
    fontSample: 'Space Grotesk',
    sampleStyle: { fontFamily: 'Space Grotesk, monospace', fontWeight: 500, letterSpacing: '0.03em' },
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export function StyleStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted } = useWizardStore();
  const [selected, setSelected] = useState<StyleStepData['stylePreset'] | null>(null);
  const [saving, setSaving]     = useState(false);
  const [error, setError]       = useState('');

  useEffect(() => {
    loadStepData(brandId, 'style').then((data) => {
      if (data?.stylePreset) setSelected(data.stylePreset);
    });
  }, [brandId]);

  async function handleContinue(): Promise<boolean> {
    if (!selected) { setError('Elige un estilo para continuar'); return false; }
    setError('');
    setSaving(true);
    try {
      await saveStepData(brandId, 'style', { stylePreset: selected });
      await advanceBrandStep(brandId, 'colors');
      setStepData('style', { stylePreset: selected });
      markCompleted('style');
      router.push(`/brand/${brandId}/wizard/colors`);
      return true;
    } catch {
      setSaving(false);
      return false;
    }
  }

  return (
    <StepShell brandId={brandId} step="style" stepNumber={2}
      title="Estilo visual"
      description="Elige el estilo que mejor representa la personalidad de tu marca."
      saving={saving} onContinue={handleContinue}
    >
      {error && <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-500">{error}</p>}

      <div className="grid gap-3 sm:grid-cols-1">
        {PRESETS.map((preset) => {
          const isSelected = selected === preset.key;
          return (
            <button
              key={preset.key}
              type="button"
              onClick={() => { setSelected(preset.key); setError(''); }}
              className={`group relative flex items-stretch overflow-hidden rounded-xl border-2 text-left transition ${
                isSelected
                  ? 'border-fbc-coral shadow-md'
                  : 'border-gray-100 hover:border-gray-300'
              }`}
            >
              {/* Color palette strip */}
              <div className="flex w-20 shrink-0 flex-col">
                {preset.palette.map((c, i) => (
                  <div key={i} className="flex-1" style={{ backgroundColor: c }} />
                ))}
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col justify-center gap-1 bg-white px-4 py-4">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{preset.emoji}</span>
                  <span className="text-base font-bold text-fbc-dark" style={preset.sampleStyle}>
                    {preset.label}
                  </span>
                  {isSelected && (
                    <span className="ml-auto rounded-full bg-fbc-coral px-2 py-0.5 text-[11px] font-semibold text-white">
                      ✓ Seleccionado
                    </span>
                  )}
                </div>
                <p className="text-sm text-fbc-gray">{preset.desc}</p>
                <p className="mt-1 text-xs text-gray-300" style={preset.sampleStyle}>
                  The quick brown fox jumps over the lazy dog
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </StepShell>
  );
}
