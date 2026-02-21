'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';
import type { BriefStepData } from '@fbc/types';

const INDUSTRIES = [
  'SaaS / Software', 'E-commerce / Retail', 'Consultoría / Servicios',
  'Salud / Bienestar', 'Educación / EdTech', 'Fintech / Banca',
  'Media / Contenido', 'Inmobiliaria', 'Legal / Jurídico',
  'Logística / Transporte', 'Gastronomía / Food', 'Moda / Lifestyle',
  'Turismo / Hospitalidad', 'ONG / Impacto social', 'Manufactura',
  'Agencia de marketing', 'Arte / Diseño', 'Deporte / Fitness',
  'Gaming / Entretenimiento', 'Otro',
];

const PERSONALITY_OPTIONS = [
  'Innovadora', 'Confiable', 'Creativa', 'Profesional', 'Cercana',
  'Ambiciosa', 'Transparente', 'Sostenible', 'Disruptiva', 'Elegante',
  'Accesible', 'Apasionada', 'Ágil', 'Premium', 'Auténtica',
  'Divertida', 'Seria', 'Global', 'Local', 'Minimalista',
];

export function BriefStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted } = useWizardStore();
  const [saving, setSaving]       = useState(false);
  const [name, setName]           = useState('');
  const [industry, setIndustry]   = useState('');
  const [mission, setMission]     = useState('');
  const [audience, setAudience]   = useState('');
  const [personality, setPersonality] = useState<string[]>([]);
  const [errors, setErrors]       = useState<Record<string, string>>({});

  useEffect(() => {
    loadStepData(brandId, 'brief').then((data) => {
      if (!data) return;
      if (data.name)        setName(data.name);
      if (data.industry)    setIndustry(data.industry);
      if (data.personality) setPersonality(data.personality);
      const ext = data as Record<string, unknown>;
      if (ext.mission)  setMission(String(ext.mission));
      if (ext.audience) setAudience(String(ext.audience));
    });
  }, [brandId]);

  function togglePersonality(adj: string) {
    setPersonality((prev) =>
      prev.includes(adj) ? prev.filter((a) => a !== adj) : prev.length < 3 ? [...prev, adj] : prev
    );
  }

  async function handleContinue(): Promise<boolean> {
    const errs: Record<string, string> = {};
    if (!name.trim())           errs.name = 'El nombre es obligatorio';
    if (!industry)              errs.industry = 'Selecciona una industria';
    if (personality.length < 1) errs.personality = 'Elige al menos 1 adjetivo';
    setErrors(errs);
    if (Object.keys(errs).length) return false;

    setSaving(true);
    try {
      const data: BriefStepData & { mission: string; audience: string } = {
        name: name.trim(), industry, personality,
        mission: mission.trim(), audience: audience.trim(),
      };
      await saveStepData(brandId, 'brief', data);
      await advanceBrandStep(brandId, 'style');
      setStepData('brief', { name: name.trim(), industry, personality });
      markCompleted('brief');
      router.push(`/brand/${brandId}/wizard/style`);
      return true;
    } catch {
      setSaving(false);
      return false;
    }
  }

  return (
    <StepShell brandId={brandId} step="brief" stepNumber={1}
      title="Brief de marca"
      description="Cuéntanos sobre tu empresa. Esta información es la base de toda tu identidad."
      saving={saving} onContinue={handleContinue}
    >
      {/* Brand name */}
      <Field label="Nombre de la marca *" error={errors.name}>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)}
          placeholder="ej. Acme Corp, Nexo, Bloom…" className={iCls(!!errors.name)} />
      </Field>

      {/* Industry */}
      <Field label="Industria *" error={errors.industry}>
        <select value={industry} onChange={(e) => setIndustry(e.target.value)} className={iCls(!!errors.industry)}>
          <option value="">Selecciona una industria…</option>
          {INDUSTRIES.map((i) => <option key={i}>{i}</option>)}
        </select>
      </Field>

      {/* Mission */}
      <Field label="Misión / Propuesta de valor" hint="(opcional)">
        <textarea value={mission} onChange={(e) => setMission(e.target.value)} rows={3}
          placeholder="¿Qué problema resuelves y para quién?"
          className={`${iCls(false)} resize-none`} />
      </Field>

      {/* Audience */}
      <Field label="Público objetivo" hint="(opcional)">
        <input type="text" value={audience} onChange={(e) => setAudience(e.target.value)}
          placeholder="ej. Founders de startups B2B entre 25–40 años" className={iCls(false)} />
      </Field>

      {/* Personality chips */}
      <div>
        <label className="mb-1 block text-sm font-medium text-fbc-dark">
          Personalidad de marca *{' '}
          <span className="font-normal text-fbc-gray">— elige hasta 3 ({personality.length}/3)</span>
        </label>
        <div className="mt-2 flex flex-wrap gap-2">
          {PERSONALITY_OPTIONS.map((adj) => {
            const sel = personality.includes(adj);
            return (
              <button key={adj} type="button" onClick={() => togglePersonality(adj)}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                  sel ? 'border-fbc-coral bg-fbc-coral text-white'
                      : 'border-gray-200 text-fbc-gray hover:border-fbc-coral hover:text-fbc-coral'
                }`}
              >{adj}</button>
            );
          })}
        </div>
        {errors.personality && <p className="mt-1.5 text-xs text-red-500">{errors.personality}</p>}
      </div>
    </StepShell>
  );
}

// ── helpers ───────────────────────────────────────────────────────────────────
const iCls = (err: boolean) =>
  `w-full rounded-lg border px-4 py-2.5 text-sm text-fbc-dark outline-none transition focus:ring-2 placeholder:text-gray-300 ${
    err ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
        : 'border-gray-200 focus:border-fbc-coral focus:ring-fbc-coral/20'
  }`;

function Field({ label, hint, error, children }: {
  label: string; hint?: string; error?: string; children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-fbc-dark">
        {label} {hint && <span className="font-normal text-fbc-gray">{hint}</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
