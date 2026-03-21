'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';
import type { GraphicStyle } from '@fbc/types';

// ── Style options ────────────────────────────────────────────────────────────

interface StyleOption {
  key: GraphicStyle;
  label: string;
  description: string;
  emoji: string;
  traits: string[];
}

const STYLE_OPTIONS: StyleOption[] = [
  {
    key: 'curves',
    label: 'Curvas y orgánico',
    description: 'Formas fluidas, suaves y naturales. Transmite calidez, accesibilidad y movimiento.',
    emoji: '〰️',
    traits: ['Accesible', 'Humano', 'Dinámico'],
  },
  {
    key: 'straight',
    label: 'Líneas y estructura',
    description: 'Formas geométricas, ángulos definidos y cuadrículas. Transmite precisión y solidez.',
    emoji: '▭',
    traits: ['Preciso', 'Profesional', 'Confiable'],
  },
  {
    key: 'creative',
    label: 'Creativo y expresivo',
    description: 'Mezcla libre de formas, texturas y composición asimétrica. Transmite originalidad.',
    emoji: '✦',
    traits: ['Original', 'Expresivo', 'Memorable'],
  },
];

// ── Context application items ────────────────────────────────────────────────

interface ContextItem {
  label: string;
  description: string;
  icon: string;
}

const CONTEXT_ITEMS: ContextItem[] = [
  { label: 'Iconografía', description: 'Íconos y símbolos que refuerzan tu comunicación.', icon: '◎' },
  { label: 'Ilustraciones', description: 'Imágenes que expresan el estilo visual de tu marca.', icon: '🖼' },
  { label: 'Patrones y texturas', description: 'Fondos y tramas que añaden profundidad visual.', icon: '⬡' },
  { label: 'Formas decorativas', description: 'Elementos gráficos de soporte para layouts.', icon: '◈' },
];

// ── Component ────────────────────────────────────────────────────────────────

export function GraphicResourcesStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted, steps } = useWizardStore();

  const [selected,  setSelected]  = useState<GraphicStyle | null>(null);
  const [saving,    setSaving]    = useState(false);
  const [saveError, setSaveError] = useState('');

  // AI suggestion state
  const [aiLoading,    setAiLoading]    = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<{ style: GraphicStyle; rationale: string; description: string } | null>(null);
  const [aiApplied,    setAiApplied]    = useState(false);

  // Brand context from previous steps
  const briefData  = steps.brief?.data  as { name?: string; industry?: string; personalityChain?: string[]; personality?: string[] } | undefined;
  const styleData  = steps.style?.data  as { stylePreset?: string } | undefined;
  const colorsData = steps.colors?.data as { primaryHex?: string } | undefined;
  const voiceData  = steps.voice?.data  as { voiceProfile?: string } | undefined;
  const taglineData = steps.tagline?.data as { selectedTagline?: string } | undefined;

  const brandName  = briefData?.name       ?? 'Tu Marca';
  const industry   = briefData?.industry   ?? '';
  const personality = briefData?.personalityChain ?? briefData?.personality ?? [];
  const stylePreset = styleData?.stylePreset ?? '';
  const primaryHex  = colorsData?.primaryHex ?? '#5B5BD6';
  const voiceProfile = voiceData?.voiceProfile ?? '';
  const tagline     = taglineData?.selectedTagline ?? '';

  // Load saved data
  useEffect(() => {
    loadStepData(brandId, 'graphic-resources').then((data) => {
      if (data?.graphicStyle) {
        setSelected(data.graphicStyle as GraphicStyle);
        return; // already has a saved selection — skip AI suggestion
      }
      // No saved selection → fetch AI suggestion
      fetchAiSuggestion();
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brandId]);

  function fetchAiSuggestion() {
    setAiLoading(true);
    fetch('/api/ai/graphic-style', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ brandName, industry, personality, stylePreset, primaryHex, voiceProfile, tagline }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (!data.fallback && data.style) {
          setAiSuggestion({ style: data.style as GraphicStyle, rationale: data.rationale ?? '', description: data.description ?? '' });
          // Auto-select if still nothing chosen
          setSelected((prev) => prev ?? (data.style as GraphicStyle));
          setAiApplied(true);
        }
      })
      .catch(() => {/* keep manual selection */})
      .finally(() => setAiLoading(false));
  }

  async function handleContinue(): Promise<boolean> {
    if (!selected) {
      setSaveError('Selecciona un estilo gráfico para continuar.');
      return false;
    }

    setSaving(true);
    setSaveError('');

    try {
      const stepData = { graphicStyle: selected };
      await saveStepData(brandId, 'graphic-resources', stepData);
      await advanceBrandStep(brandId, 'guidelines');
      setStepData('graphic-resources', stepData);
      markCompleted('graphic-resources');
      router.push(`/brand/${brandId}/wizard/guidelines`);
      return true;
    } catch {
      setSaveError('Error al guardar. Inténtalo de nuevo.');
      return false;
    } finally {
      setSaving(false);
    }
  }

  return (
    <StepShell
      brandId={brandId}
      step="graphic-resources"
      stepNumber={8}
      title="Recursos gráficos"
      description="Define el estilo visual de los elementos gráficos que acompañarán tu marca."
      saving={saving}
      errorMsg={saveError}
      onContinue={handleContinue}
    >
      {/* Estilo gráfico */}
      <section>
        <h3 className="mb-1 text-sm font-semibold text-fbc-dark">Elige tu estilo gráfico</h3>
        <p className="mb-4 text-xs text-fbc-gray">
          Este estilo define cómo se verán los íconos, ilustraciones y formas de tu marca.
        </p>

        {/* AI suggestion banner */}
        {aiLoading && (
          <div className="mb-4 flex items-center gap-2 rounded-xl border border-fbc-violet/20 bg-fbc-violet/5 px-4 py-3">
            <span className="inline-block h-3 w-3 animate-spin rounded-full border-2 border-fbc-violet border-t-transparent" />
            <p className="text-xs text-fbc-violet">Analizando tu identidad de marca para sugerir el mejor estilo…</p>
          </div>
        )}

        {!aiLoading && aiSuggestion && aiApplied && (
          <div className="mb-4 rounded-xl border border-fbc-violet/20 bg-fbc-violet/5 px-4 py-3">
            <div className="flex items-start gap-2">
              <span className="mt-0.5 text-fbc-violet">⚡</span>
              <div className="flex-1">
                <p className="text-xs font-semibold text-fbc-violet">Sugerencia IA · {STYLE_OPTIONS.find((o) => o.key === aiSuggestion.style)?.label ?? aiSuggestion.style}</p>
                {aiSuggestion.rationale && (
                  <p className="mt-0.5 text-[11px] text-fbc-gray">{aiSuggestion.rationale}</p>
                )}
              </div>
              {selected !== aiSuggestion.style && (
                <button
                  type="button"
                  onClick={() => setSelected(aiSuggestion.style)}
                  className="shrink-0 rounded-lg border border-fbc-violet px-3 py-1 text-[11px] font-semibold text-fbc-violet transition hover:bg-fbc-violet hover:text-white"
                >
                  Aplicar
                </button>
              )}
            </div>
          </div>
        )}

        <div className="grid gap-3 sm:grid-cols-3">
          {STYLE_OPTIONS.map((opt) => {
            const isActive = selected === opt.key;
            const isAiPick = aiSuggestion?.style === opt.key && !aiLoading;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setSelected(opt.key)}
                className={`relative flex flex-col gap-2 rounded-2xl border-2 p-4 text-left transition ${
                  isActive
                    ? 'border-fbc-violet bg-fbc-violet/5'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                {isActive && (
                  <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-fbc-violet text-[10px] text-white">
                    ✓
                  </span>
                )}
                {isAiPick && !isActive && (
                  <span className="absolute right-3 top-3 rounded-full bg-fbc-violet/10 px-1.5 py-0.5 text-[9px] font-semibold text-fbc-violet">
                    IA
                  </span>
                )}
                <span className="text-2xl">{opt.emoji}</span>
                <span className={`text-sm font-semibold ${isActive ? 'text-fbc-violet' : 'text-fbc-dark'}`}>
                  {opt.label}
                </span>
                <p className="text-xs leading-snug text-fbc-gray">{opt.description}</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {opt.traits.map((t) => (
                    <span
                      key={t}
                      className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                        isActive
                          ? 'bg-fbc-violet/10 text-fbc-violet'
                          : 'bg-gray-100 text-fbc-gray'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Guidelines según contextos */}
      {selected && (
        <section className="mt-2">
          <h3 className="mb-1 text-sm font-semibold text-fbc-dark">Guidelines según contextos</h3>
          <p className="mb-4 text-xs text-fbc-gray">
            Cómo usar tus recursos gráficos en cada medio.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {CONTEXT_ITEMS.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4"
              >
                <span className="mt-0.5 text-xl">{item.icon}</span>
                <div>
                  <p className="text-sm font-semibold text-fbc-dark">{item.label}</p>
                  <p className="mt-0.5 text-xs text-fbc-gray">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </StepShell>
  );
}
