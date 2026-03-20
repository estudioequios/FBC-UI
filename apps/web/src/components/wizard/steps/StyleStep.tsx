'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';
import type { StyleStepData } from '@fbc/types';

// ── Style presets ─────────────────────────────────────────────────────────────

interface Preset {
  key: StyleStepData['stylePreset'];
  label: string;
  emoji: string;
  desc: string;
  palette: string[];
  fontSample: string;
  sampleStyle: React.CSSProperties;
  matchIndustries: string[];
  matchPersonality: string[];
}

const PRESETS: Preset[] = [
  {
    key: 'minimal',
    label: 'Minimal',
    emoji: '◻',
    desc: 'Espacios blancos, tipografia limpia y elementos esenciales. Menos es mas.',
    palette: ['#1A1A1A', '#555555', '#999999', '#F5F5F5', '#FFFFFF'],
    fontSample: 'Helvetica Neue',
    sampleStyle: { fontFamily: 'Helvetica Neue, Arial, sans-serif', fontWeight: 300, letterSpacing: '0.05em' },
    matchIndustries: ['SaaS / Software', 'Consulting / Asesoria', 'Marca Personal', 'Arte / Cultura'],
    matchPersonality: ['profesional', 'elegante', 'atemporal', 'premium'],
  },
  {
    key: 'bold',
    label: 'Bold',
    emoji: '◼',
    desc: 'Colores saturados, tipografia heavy y presencia visual que impacta.',
    palette: ['#E63946', '#1D3557', '#F1FAEE', '#A8DADC', '#457B9D'],
    fontSample: 'Impact',
    sampleStyle: { fontFamily: 'Impact, Arial Black, sans-serif', fontWeight: 900, letterSpacing: '-0.02em' },
    matchIndustries: ['Fitness / Deportes', 'Media / Entretenimiento', 'Gaming / Videojuegos'],
    matchPersonality: ['valiente', 'disruptora', 'innovadora', 'vanguardista'],
  },
  {
    key: 'playful',
    label: 'Playful',
    emoji: '◕',
    desc: 'Colores vibrantes, formas redondeadas y energia que conecta con las personas.',
    palette: ['#FF6B6B', '#FFE66D', '#4ECDC4', '#A8E6CF', '#FF8B94'],
    fontSample: 'Nunito',
    sampleStyle: { fontFamily: 'Nunito, Quicksand, sans-serif', fontWeight: 700, letterSpacing: '0.02em' },
    matchIndustries: ['Edtech', 'Food / Bebidas', 'Bienestar / Wellness', 'Nutricion'],
    matchPersonality: ['cercana', 'divertida', 'accesible', 'inclusiva', 'emocional'],
  },
  {
    key: 'corporate',
    label: 'Corporate',
    emoji: '▣',
    desc: 'Azules y grises, tipografia formal y estructura que transmite confianza y seriedad.',
    palette: ['#003A70', '#0066CC', '#4A90D9', '#B8C7D8', '#F0F4F8'],
    fontSample: 'Georgia',
    sampleStyle: { fontFamily: 'Georgia, Times New Roman, serif', fontWeight: 400, letterSpacing: '0.01em' },
    matchIndustries: ['Fintech', 'Banca / Seguros', 'Legal / Compliance', 'Contabilidad / Auditoria', 'Gobierno / GovTech'],
    matchPersonality: ['confiable', 'profesional', 'transparencia', 'excelencia'],
  },
  {
    key: 'tech',
    label: 'Tech',
    emoji: '⬡',
    desc: 'Geometria precisa, gradientes digitales y una estetica que comunica innovacion.',
    palette: ['#0A0A0F', '#7B2FFF', '#00D4FF', '#1A1A2E', '#16213E'],
    fontSample: 'Space Grotesk',
    sampleStyle: { fontFamily: 'Space Grotesk, monospace', fontWeight: 500, letterSpacing: '0.03em' },
    matchIndustries: ['AI / Machine Learning', 'Cybersecurity', 'Blockchain / Web3', 'Cloud / Infraestructura', 'Robotica / Automatizacion'],
    matchPersonality: ['innovadora', 'lider', 'tecnica', 'vanguardista', 'agilidad'],
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export function StyleStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted, steps } = useWizardStore();
  const [selected, setSelected] = useState<StyleStepData['stylePreset'] | null>(null);
  const [saving, setSaving]     = useState(false);
  const [error, setError]       = useState('');
  const [saveError, setSaveError] = useState('');

  // Read brief data for context-aware suggestions
  const briefData = steps.brief?.data as {
    name?: string;
    industry?: string;
    personality?: string[];
    personalityChain?: string[];
  } | null;

  const brandName = briefData?.name || 'tu marca';
  const industry = briefData?.industry || '';
  const personalityChain = briefData?.personalityChain || briefData?.personality || [];

  // Sort presets by relevance based on industry + personality
  const rankedPresets = useMemo(() => {
    return [...PRESETS]
      .map((preset) => {
        let score = 0;
        if (industry && preset.matchIndustries.some((ind) => industry.includes(ind))) {
          score += 3;
        }
        for (const p of personalityChain) {
          if (preset.matchPersonality.includes(p.toLowerCase())) {
            score += 2;
          }
        }
        return { ...preset, score };
      })
      .sort((a, b) => b.score - a.score);
  }, [industry, personalityChain]);

  const topScore = rankedPresets[0]?.score ?? 0;
  const hasContext = topScore > 0;

  useEffect(() => {
    loadStepData(brandId, 'style').then((data) => {
      if (data?.stylePreset) setSelected(data.stylePreset as StyleStepData['stylePreset']);
    });
  }, [brandId]);

  async function handleContinue(): Promise<boolean> {
    if (!selected) { setError('Elige un estilo para continuar'); return false; }
    setError('');
    setSaving(true);
    try {
      await saveStepData(brandId, 'style', { stylePreset: selected, contextAware: hasContext });
      await advanceBrandStep(brandId, 'colors');
      setStepData('style', { stylePreset: selected, contextAware: hasContext });
      markCompleted('style');
      router.push(`/brand/${brandId}/wizard/colors`);
      return true;
    } catch {
      setSaving(false);
      setSaveError('No se pudo guardar. Comprueba tu conexión e inténtalo de nuevo.');
      return false;
    }
  }

  return (
    <StepShell brandId={brandId} step="style" stepNumber={2}
      title="Estilo visual"
      description={
        hasContext
          ? `En base a la informacion entregada sobre ${brandName}, las sugerencias son:`
          : 'Elige el estilo que mejor representa la personalidad de tu marca.'
      }
      saving={saving} errorMsg={saveError} onContinue={handleContinue}
    >
      {/* Show personality context if available */}
      {personalityChain.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {personalityChain.map((p) => (
            <span
              key={p}
              className="rounded-full border border-fbc-violet/20 bg-fbc-violet/5 px-2.5 py-0.5 text-xs font-medium text-fbc-violet"
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </span>
          ))}
          {industry && (
            <span className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 text-xs font-medium text-fbc-gray">
              {industry}
            </span>
          )}
        </div>
      )}

      {error && <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-500">{error}</p>}

      <div className="grid gap-3 sm:grid-cols-1">
        {rankedPresets.map((preset, idx) => {
          const isSelected = selected === preset.key;
          const isRecommended = hasContext && preset.score > 0 && preset.score === topScore;
          return (
            <button
              key={preset.key}
              type="button"
              onClick={() => { setSelected(preset.key); setError(''); }}
              className={`group relative flex items-stretch overflow-hidden rounded-xl border-2 text-left transition ${
                isSelected
                  ? 'border-fbc-violet shadow-md'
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
                  {isRecommended && (
                    <span className="rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-bold text-green-600">
                      Recomendado
                    </span>
                  )}
                  {isSelected && (
                    <span className="ml-auto rounded-full bg-fbc-violet px-2 py-0.5 text-[11px] font-semibold text-white">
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
