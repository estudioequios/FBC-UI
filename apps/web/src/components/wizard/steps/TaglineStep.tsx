'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';

// ── Types ───────────────────────────────────────────────────────────────────

interface TaglineOption {
  tagline: string;
  rationale: string;
  tone: string;
}

const TONE_STYLES: Record<string, { label: string; cls: string }> = {
  emotional:    { label: 'Emocional',    cls: 'bg-purple-50 text-purple-700' },
  aspirational: { label: 'Aspiracional', cls: 'bg-blue-50 text-blue-700' },
  functional:   { label: 'Funcional',    cls: 'bg-green-50 text-green-700' },
  bold:         { label: 'Bold',         cls: 'bg-orange-50 text-orange-700' },
};

// ── Component ─────────────────────────────────────────────────────────────────

export function TaglineStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted, steps } = useWizardStore();
  const [taglines, setTaglines] = useState<TaglineOption[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [editText, setEditText] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [isFallback, setIsFallback] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const hasFetched = useRef(false);

  // Pull brand data from Zustand for the API call
  const brief = steps.brief?.data as { name?: string; industry?: string; personality?: string[] } | null;
  const style  = steps.style?.data  as { stylePreset?: string } | null;
  const voice  = steps.voice?.data  as { voiceProfile?: string } | null;

  async function generateTaglines() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/ai/taglines', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brandName:    brief?.name        ?? 'Mi Marca',
          industry:     brief?.industry    ?? '',
          personality:  brief?.personality ?? [],
          style:        style?.stylePreset ?? 'minimal',
          voiceProfile: voice?.voiceProfile ?? 'direct',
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
          tagline:   saved.selectedTagline,
          rationale: 'Tagline guardado anteriormente.',
          tone:      'functional',
        }]);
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

  // Focus edit input when editing starts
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

  function handleRegenerate() {
    if (cooldown > 0 || loading) return;
    setCooldown(15);
    generateTaglines();
  }

  async function handleContinue(): Promise<boolean> {
    if (selected === null || !taglines[selected]) {
      setError('Elige un tagline para continuar.');
      return false;
    }
    setError('');
    setSaving(true);
    const chosenTagline = taglines[selected]!.tagline;
    try {
      await saveStepData(brandId, 'tagline', {
        selectedTagline: chosenTagline,
        selectedIndex: selected,
      });
      await advanceBrandStep(brandId, 'guidelines');
      setStepData('tagline', { selectedTagline: chosenTagline, selectedIndex: selected });
      markCompleted('tagline');
      router.push(`/brand/${brandId}/wizard/guidelines`);
      return true;
    } catch {
      setSaving(false);
      return false;
    }
  }

  return (
    <StepShell
      brandId={brandId}
      step="tagline"
      stepNumber={7}
      title="Tagline de marca"
      description="Tu tagline captura la esencia de tu marca en una frase. Elige el que más resuene."
      saving={saving}
      onContinue={handleContinue}
    >
      {/* ── Loading ─────────────────────────────────────────────────────── */}
      {loading && (
        <div className="flex flex-col items-center gap-4 py-10">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-fbc-coral border-t-transparent" />
          <p className="text-sm text-fbc-gray">Generando taglines con IA…</p>
        </div>
      )}

      {/* ── Tagline cards ────────────────────────────────────────────────── */}
      {!loading && taglines.length > 0 && (
        <div className="grid gap-3">
          {taglines.map((t, idx) => {
            const isSelected  = selected === idx;
            const isEditing   = editingIdx === idx;
            const toneStyle   = TONE_STYLES[t.tone] ?? { label: t.tone, cls: 'bg-gray-100 text-gray-600' };

            return (
              <div
                key={idx}
                onClick={() => !isEditing && setSelected(idx)}
                className={`relative cursor-pointer rounded-xl border-2 p-5 transition ${
                  isSelected
                    ? 'border-fbc-coral bg-fbc-coral/5 shadow-md'
                    : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm'
                }`}
              >
                {/* Tone badge + radio */}
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${toneStyle.cls}`}>
                    {toneStyle.label}
                  </span>
                  <div
                    className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition ${
                      isSelected ? 'border-fbc-coral bg-fbc-coral text-white' : 'border-gray-300'
                    }`}
                  >
                    {isSelected && (
                      <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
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
                      className="flex-1 rounded-lg border border-fbc-coral px-3 py-1.5 text-lg font-bold text-fbc-dark outline-none focus:ring-2 focus:ring-fbc-coral/20"
                    />
                    <button
                      type="button"
                      onClick={confirmEdit}
                      className="rounded-lg bg-fbc-coral px-3 py-1.5 text-sm font-medium text-white"
                    >
                      OK
                    </button>
                  </div>
                ) : (
                  <p className="text-xl font-bold text-fbc-dark">&ldquo;{t.tagline}&rdquo;</p>
                )}

                {/* Rationale */}
                <p className="mt-2 text-xs text-fbc-gray">{t.rationale}</p>

                {/* Edit button */}
                {!isEditing && (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); startEdit(idx); }}
                    className="mt-2.5 text-[11px] text-fbc-gray underline underline-offset-2 hover:text-fbc-coral"
                  >
                    ✏️ Editar
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ── Error ───────────────────────────────────────────────────────── */}
      {error && <p className="text-xs text-red-500">{error}</p>}

      {/* ── Controls bar ────────────────────────────────────────────────── */}
      {!loading && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleRegenerate}
            disabled={cooldown > 0 || loading}
            className="flex items-center gap-1.5 text-sm text-fbc-gray transition hover:text-fbc-coral disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span>↺ Regenerar</span>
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
        * Usa ✏️ Editar para personalizar cualquier tagline antes de continuar.
      </p>
    </StepShell>
  );
}
