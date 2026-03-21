'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';
import type { VoiceAxes } from '@fbc/types';
import { VoiceAxisSlider }      from './voice/VoiceAxisSlider';
import { VoiceLiveResults }     from './voice/VoiceLiveResults';
import { VoiceStatusBars }      from './voice/VoiceStatusBars';
import { VoiceContextPreviews } from './voice/VoiceContextPreviews';
import { CoherenceAnalyzer }    from './voice/CoherenceAnalyzer';

// ── Local voice profile heuristic (used as fallback when no API key) ─────────

function deriveVoiceProfileLocal(axes: VoiceAxes): string {
  if (axes.formalCercano > 65 && axes.racionalEmocional > 65) return 'friendly';
  if (axes.formalCercano < 35 && axes.racionalEmocional < 35) return 'technical';
  if (axes.conservadorAudaz > 65 && axes.racionalEmocional > 65) return 'inspirational';
  if (axes.conservadorAudaz > 65) return 'bold';
  if (axes.formalCercano < 35) return 'authoritative';
  return 'direct';
}

// ── Default axes ──────────────────────────────────────────────────────────────

const DEFAULT_AXES: VoiceAxes = {
  formalCercano:     50,
  racionalEmocional: 50,
  conservadorAudaz:  50,
  tecnicoSimple:     50,
};

const AXIS_CONFIGS: {
  key: keyof VoiceAxes;
  left:  string;
  right: string;
  desc:  string;
}[] = [
  {
    key:   'formalCercano',
    left:  'Formal',
    right: 'Cercano',
    desc:  '¿Cómo se dirige tu marca a las personas?',
  },
  {
    key:   'racionalEmocional',
    left:  'Racional',
    right: 'Emocional',
    desc:  '¿Qué pesa más en tu comunicación: argumentos o emociones?',
  },
  {
    key:   'conservadorAudaz',
    left:  'Conservador',
    right: 'Audaz',
    desc:  '¿Tu marca juega sobre seguro o desafía el status quo?',
  },
  {
    key:   'tecnicoSimple',
    left:  'Técnico',
    right: 'Simple',
    desc:  '¿Tu lenguaje es especializado o accesible para todos?',
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export function VoiceStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted, steps } = useWizardStore();

  const [axes,         setAxes]         = useState<VoiceAxes>(DEFAULT_AXES);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [saving,       setSaving]       = useState(false);
  const [saveError,    setSaveError]    = useState('');

  // Pull context from previous steps
  const briefData  = steps.brief?.data  as { name?: string; industry?: string; personalityChain?: string[]; personality?: string[] } | undefined;
  const colorsData = steps.colors?.data as { primaryHex?: string } | undefined;
  const styleData  = steps.style?.data  as { stylePreset?: string } | undefined;

  const brandName   = briefData?.name      ?? 'Tu Marca';
  const industry    = briefData?.industry  ?? '';
  const personality = briefData?.personalityChain ?? briefData?.personality ?? [];
  const primaryColor = colorsData?.primaryHex ?? '#5B5BD6';
  const stylePreset  = styleData?.stylePreset;

  // Restore saved state
  useEffect(() => {
    loadStepData(brandId, 'voice').then((data) => {
      if (!data) return;
      if (data.axes) {
        setAxes(data.axes as VoiceAxes);
      }
      // Backward compat: old quizAnswers format — keep defaults
    });
  }, [brandId]);

  function handleAxisChange(key: keyof VoiceAxes, value: number) {
    setAxes((prev) => ({ ...prev, [key]: value }));
  }

  async function handleContinue(): Promise<boolean> {
    setSaving(true);
    try {
      // Derive voice profile via AI (falls back to heuristic if no API key or error)
      let voiceProfile = deriveVoiceProfileLocal(axes);
      try {
        const res = await fetch('/api/ai/voice', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ brandName, industry, personality, stylePreset, axes }),
        });
        const aiData = await res.json();
        if (aiData.voiceProfile && !aiData.fallback) voiceProfile = aiData.voiceProfile;
      } catch { /* keep local fallback */ }

      const data = { axes, voiceProfile };
      await saveStepData(brandId, 'voice', data);
      await advanceBrandStep(brandId, 'tagline');
      setStepData('voice', data);
      markCompleted('voice');
      router.push(`/brand/${brandId}/wizard/tagline`);
      return true;
    } catch {
      setSaving(false);
      setSaveError('No se pudo guardar. Comprueba tu conexión e inténtalo de nuevo.');
      return false;
    }
  }

  return (
    <StepShell
      brandId={brandId}
      step="voice"
      stepNumber={6}
      title="Tono de voz"
      description={`Define cómo habla ${brandName} con el mundo mediante 4 ejes de personalidad.`}
      saving={saving}
      errorMsg={saveError}
      onContinue={handleContinue}
    >

      {/* ── 4 axis sliders ─────────────────────────────────────────────── */}
      <div className="space-y-6 rounded-xl border border-gray-100 bg-white p-5">
        {AXIS_CONFIGS.map(({ key, left, right, desc }) => (
          <VoiceAxisSlider
            key={key}
            labelLeft={left}
            labelRight={right}
            value={axes[key]}
            onChange={(v) => handleAxisChange(key, v)}
            description={desc}
          />
        ))}
      </div>

      {/* ── Live results ───────────────────────────────────────────────── */}
      <VoiceLiveResults axes={axes} brandName={brandName} />

      {/* ── Status bars ────────────────────────────────────────────────── */}
      <VoiceStatusBars axes={axes} />

      {/* ── Context previews ───────────────────────────────────────────── */}
      <VoiceContextPreviews axes={axes} brandName={brandName} industry={industry} primaryColor={primaryColor} />

      {/* ── Coherence analyzer ─────────────────────────────────────────── */}
      <CoherenceAnalyzer
        axes={axes}
        brandName={brandName}
        personality={personality}
        industry={industry}
      />

      {/* ── Advanced: fine-tuning ─────────────────────────────────────── */}
      <div>
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-xs font-medium text-fbc-violet hover:underline"
        >
          {showAdvanced ? '▾ Ocultar ajuste fino' : '▸ Personalizar más'}
        </button>

        {showAdvanced && (
          <div className="mt-4 rounded-xl border border-gray-100 bg-white p-4">
            <p className="mb-3 text-sm font-medium text-fbc-dark">Notas adicionales de voz</p>
            <p className="mb-3 text-xs text-fbc-gray">
              Describe particularidades de tu tono que los ejes no capturen completamente.
            </p>
            <textarea
              placeholder="Ej: Usamos humor sutil pero nunca sarcasmo. Siempre en segunda persona singular…"
              rows={3}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs text-fbc-dark outline-none placeholder:text-fbc-gray/50 focus:border-fbc-violet focus:ring-2 focus:ring-fbc-violet/20"
            />
            <p className="mt-1 text-[10px] text-fbc-gray">
              Estas notas se incluirán en las guías de marca (paso 8).
            </p>
          </div>
        )}
      </div>

    </StepShell>
  );
}
