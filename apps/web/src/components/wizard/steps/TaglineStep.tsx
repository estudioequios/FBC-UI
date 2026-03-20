'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';
import type { TaglineApproach } from '@fbc/types';

// ── Types ────────────────────────────────────────────────────────────────────

interface TaglineOption {
  tagline:  string;
  rationale: string;
  tone:     string;
  approach?: TaglineApproach;
}

// ── Strategic approaches ─────────────────────────────────────────────────────

const APPROACHES: {
  key: TaglineApproach;
  label: string;
  desc: string;
  example: string;
  emoji: string;
}[] = [
  {
    key: 'impact',
    label: 'Impacto',
    desc: 'Frases de alto impacto que golpean de inmediato',
    example: '"Solo hazlo." "Think different."',
    emoji: '⚡',
  },
  {
    key: 'trust',
    label: 'Confianza',
    desc: 'Transmiten solidez, seguridad y respaldo',
    example: '"En buenas manos." "El banco que necesitas."',
    emoji: '🛡️',
  },
  {
    key: 'innovation',
    label: 'Innovación',
    desc: 'Posicionan tu marca como líder del futuro',
    example: '"Inventamos el mañana." "El futuro es ahora."',
    emoji: '🚀',
  },
  {
    key: 'community',
    label: 'Comunidad',
    desc: 'Construyen un sentido de pertenencia',
    example: '"Somos más juntos." "Tu tribu te espera."',
    emoji: '🤝',
  },
  {
    key: 'results',
    label: 'Resultados',
    desc: 'Prometen un beneficio claro y medible',
    example: '"3x más ventas." "Cero tiempo perdido."',
    emoji: '📈',
  },
  {
    key: 'purpose',
    label: 'Propósito',
    desc: 'Conectan con un "por qué" mayor',
    example: '"Para un mundo mejor." "Por las personas."',
    emoji: '🌱',
  },
];

const APPROACH_STYLE: Record<TaglineApproach, { cls: string }> = {
  impact:     { cls: 'bg-orange-50 text-orange-700' },
  trust:      { cls: 'bg-blue-50 text-blue-700' },
  innovation: { cls: 'bg-indigo-50 text-indigo-700' },
  community:  { cls: 'bg-green-50 text-green-700' },
  results:    { cls: 'bg-teal-50 text-teal-700' },
  purpose:    { cls: 'bg-purple-50 text-purple-700' },
};

// ── Component ─────────────────────────────────────────────────────────────────

export function TaglineStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted, steps } = useWizardStore();

  const [taglines,     setTaglines]     = useState<TaglineOption[]>([]);
  const [selected,     setSelected]     = useState<number | null>(null);
  const [editingIdx,   setEditingIdx]   = useState<number | null>(null);
  const [editText,     setEditText]     = useState('');
  const [loading,      setLoading]      = useState(false);
  const [saving,       setSaving]       = useState(false);
  const [error,        setError]        = useState('');
  const [saveError,    setSaveError]    = useState('');
  const [isFallback,   setIsFallback]   = useState(false);
  const [cooldown,     setCooldown]     = useState(0);
  const [approach,     setApproach]     = useState<TaglineApproach | null>(null);
  const [showApproach, setShowApproach] = useState(false);

  const inputRef   = useRef<HTMLInputElement>(null);
  const hasFetched = useRef(false);

  // Pull brand data from Zustand for the API call
  const brief = steps.brief?.data as {
    name?: string;
    industry?: string;
    personality?: string[];
    personalityChain?: string[];
    propuestaDeValor?: string;
  } | undefined;
  const style = steps.style?.data as { stylePreset?: string } | undefined;
  const voice = steps.voice?.data as unknown as { voiceProfile?: string; axes?: Record<string, number> } | undefined;

  const brandName  = brief?.name     ?? 'Mi Marca';
  const industry   = brief?.industry ?? '';
  const personality = brief?.personalityChain ?? brief?.personality ?? [];

  async function generateTaglines(targetApproach?: TaglineApproach) {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/ai/taglines', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brandName,
          industry,
          personality,
          style:        style?.stylePreset  ?? 'minimal',
          voiceProfile: voice?.voiceProfile ?? 'direct',
          approach:     targetApproach ?? approach ?? undefined,
          propuestaDeValor: brief?.propuestaDeValor,
        }),
      });
      const data = await res.json();
      setTaglines(data.taglines ?? []);
      setIsFallback(data.fallback ?? false);
      setSelected(null);
    } catch {
      setError('No se pudieron generar los taglines. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }

  // On mount: restore saved OR generate new
  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    loadStepData(brandId, 'tagline').then((saved) => {
      if (saved?.selectedTagline) {
        setTaglines([{
          tagline:   saved.selectedTagline as string,
          rationale: 'Tagline guardado anteriormente.',
          tone:      'functional',
          approach:  saved.approach as TaglineApproach | undefined,
        }]);
        if (saved.approach) setApproach(saved.approach as TaglineApproach);
        setSelected(0);
      } else {
        generateTaglines();
      }
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brandId]);

  // Cooldown countdown
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  useEffect(() => {
    if (editingIdx !== null) inputRef.current?.focus();
  }, [editingIdx]);

  function startEdit(idx: number) {
    setEditingIdx(idx);
    setEditText(taglines[idx]!.tagline);
    setSelected(idx);
  }

  function confirmEdit() {
    if (editingIdx === null) return;
    setTaglines((prev) =>
      prev.map((t, i) => (i === editingIdx ? { ...t, tagline: editText } : t)),
    );
    setEditingIdx(null);
  }

  function handleRegenerate(targetApproach?: TaglineApproach) {
    if (cooldown > 0 || loading) return;
    setCooldown(15);
    generateTaglines(targetApproach);
  }

  function handleApproachSelect(a: TaglineApproach) {
    setApproach(a);
    setShowApproach(false);
    handleRegenerate(a);
  }

  async function handleContinue(): Promise<boolean> {
    if (selected === null || !taglines[selected]) {
      setError('Elige un tagline para continuar.');
      return false;
    }
    setError('');
    setSaving(true);
    const chosen = taglines[selected]!;
    try {
      await saveStepData(brandId, 'tagline', {
        selectedTagline: chosen.tagline,
        selectedIndex:   selected,
        approach:        chosen.approach ?? approach ?? undefined,
      });
      await advanceBrandStep(brandId, 'guidelines');
      setStepData('tagline', {
        selectedTagline: chosen.tagline,
        selectedIndex:   selected,
        approach:        chosen.approach ?? approach ?? undefined,
      });
      markCompleted('tagline');
      router.push(`/brand/${brandId}/wizard/guidelines`);
      return true;
    } catch {
      setSaving(false);
      setSaveError('No se pudo guardar. Comprueba tu conexión e inténtalo de nuevo.');
      return false;
    }
  }

  const selectedApproachConfig = approach ? APPROACHES.find((a) => a.key === approach) : null;

  return (
    <StepShell
      brandId={brandId}
      step="tagline"
      stepNumber={7}
      title="Tagline de marca"
      description={`Elige el tagline que mejor captura la esencia de ${brandName}.`}
      saving={saving}
      errorMsg={saveError}
      onContinue={handleContinue}
    >

      {/* ── Active approach badge ─────────────────────────────────────── */}
      {approach && selectedApproachConfig && (
        <div className="flex items-center gap-2">
          <span className="text-xs text-fbc-gray">Enfoque actual:</span>
          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${APPROACH_STYLE[approach].cls}`}>
            {selectedApproachConfig.emoji} {selectedApproachConfig.label}
          </span>
          <button
            type="button"
            onClick={() => { setApproach(null); handleRegenerate(undefined); }}
            className="text-[10px] text-fbc-gray underline hover:text-fbc-violet"
          >
            Quitar
          </button>
        </div>
      )}

      {/* ── Approach selector toggle ──────────────────────────────────── */}
      {!showApproach && (
        <button
          type="button"
          onClick={() => setShowApproach(true)}
          className="text-xs font-medium text-fbc-violet hover:underline"
        >
          ▸ Seleccionar enfoque estratégico
        </button>
      )}

      {/* ── Approach selector ────────────────────────────────────────── */}
      {showApproach && (
        <div className="rounded-xl border border-gray-100 bg-white p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-medium text-fbc-dark">¿Qué quieres comunicar más?</p>
            <button
              type="button"
              onClick={() => setShowApproach(false)}
              className="text-xs text-fbc-gray hover:text-fbc-dark"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {APPROACHES.map((a) => (
              <button
                key={a.key}
                type="button"
                onClick={() => handleApproachSelect(a.key)}
                className={`flex flex-col items-start rounded-xl border p-3 text-left transition hover:border-fbc-violet ${
                  approach === a.key
                    ? 'border-fbc-violet bg-fbc-violet/5'
                    : 'border-gray-100'
                }`}
              >
                <span className="mb-1 text-lg">{a.emoji}</span>
                <p className="text-xs font-bold text-fbc-dark">{a.label}</p>
                <p className="text-[10px] text-fbc-gray">{a.desc}</p>
                <p className="mt-1 text-[9px] italic text-fbc-gray/70">{a.example}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Loading ──────────────────────────────────────────────────── */}
      {loading && (
        <div className="flex flex-col items-center gap-4 py-10">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-fbc-violet border-t-transparent" />
          <p className="text-sm text-fbc-gray">
            Generando taglines{approach ? ` con enfoque "${selectedApproachConfig?.label}"` : ''}…
          </p>
        </div>
      )}

      {/* ── Tagline cards ────────────────────────────────────────────── */}
      {!loading && taglines.length > 0 && (
        <div className="grid gap-3">
          {taglines.map((t, idx) => {
            const isSelected = selected === idx;
            const isEditing  = editingIdx === idx;
            const tApproach  = t.approach ?? approach;
            const approachCfg = tApproach
              ? APPROACHES.find((a) => a.key === tApproach)
              : null;
            const approachStyle = tApproach ? APPROACH_STYLE[tApproach] : null;

            return (
              <div
                key={idx}
                onClick={() => !isEditing && setSelected(idx)}
                className={`relative cursor-pointer rounded-xl border-2 p-5 transition ${
                  isSelected
                    ? 'border-fbc-violet bg-fbc-violet/5 shadow-md'
                    : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm'
                }`}
              >
                {/* Approach badge + radio */}
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {approachCfg && approachStyle && (
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${approachStyle.cls}`}>
                        {approachCfg.emoji} {approachCfg.label}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {/* Per-card regenerate */}
                    <button
                      type="button"
                      title="Regenerar solo este"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (cooldown <= 0) { setCooldown(15); generateTaglines(tApproach ?? undefined); }
                      }}
                      className="text-[10px] text-fbc-gray hover:text-fbc-violet"
                      disabled={cooldown > 0 || loading}
                    >
                      ↺
                    </button>
                    <div
                      className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition ${
                        isSelected ? 'border-fbc-violet bg-fbc-violet text-white' : 'border-gray-300'
                      }`}
                    >
                      {isSelected && (
                        <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none">
                          <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                  </div>
                </div>

                {/* Tagline text or edit input */}
                {isEditing ? (
                  <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                    <input
                      ref={inputRef}
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') confirmEdit();
                        if (e.key === 'Escape') setEditingIdx(null);
                      }}
                      maxLength={60}
                      className="flex-1 rounded-lg border border-fbc-violet px-3 py-1.5 text-lg font-bold text-fbc-dark outline-none focus:ring-2 focus:ring-fbc-violet/20"
                    />
                    <button
                      type="button"
                      onClick={confirmEdit}
                      className="rounded-lg bg-fbc-violet px-3 py-1.5 text-sm font-medium text-white"
                    >
                      OK
                    </button>
                  </div>
                ) : (
                  <p className="text-xl font-bold text-fbc-dark">&ldquo;{t.tagline}&rdquo;</p>
                )}

                {/* Rationale */}
                <p className="mt-2 text-xs text-fbc-gray">{t.rationale}</p>

                {/* Live preview */}
                {isSelected && (
                  <div className="mt-3 rounded-lg bg-white border border-gray-100 px-3 py-2">
                    <p className="text-[10px] uppercase tracking-wider text-fbc-gray mb-1">
                      Vista previa — header
                    </p>
                    <p className="text-base font-bold text-fbc-dark">{brandName}</p>
                    <p className="text-xs text-fbc-gray italic">{t.tagline}</p>
                  </div>
                )}

                {/* Edit button */}
                {!isEditing && (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); startEdit(idx); }}
                    className="mt-2.5 text-[11px] text-fbc-gray underline underline-offset-2 hover:text-fbc-violet"
                  >
                    ✏️ Editar
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ── Error ────────────────────────────────────────────────────── */}
      {error && <p className="text-xs text-red-500">{error}</p>}

      {/* ── Controls bar ─────────────────────────────────────────────── */}
      {!loading && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => handleRegenerate()}
            disabled={cooldown > 0 || loading}
            className="flex items-center gap-1.5 text-sm text-fbc-gray transition hover:text-fbc-violet disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span>↺ Regenerar todos</span>
            {cooldown > 0 && <span className="text-xs">({cooldown}s)</span>}
          </button>

          {isFallback && (
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-700">
              ⚡ Modo demo — añade ANTHROPIC_API_KEY para IA real
            </span>
          )}
        </div>
      )}

      <p className="text-[11px] text-fbc-gray">
        * Usa ✏️ Editar para personalizar cualquier tagline, o selecciona un enfoque estratégico para dirigir la generación.
      </p>
    </StepShell>
  );
}
