'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';
import { INDUSTRY_CATEGORIES } from '@fbc/types';
import { PropuestaDeValorField } from './brief/PropuestaDeValorField';
import { PersonalityMicroWizard } from './brief/PersonalityMicroWizard';

const AUDIENCE_EXAMPLE = `"Dueños de pymes de retail en Latinoamérica, 30-50 años, que buscan digitalizar su negocio sin invertir en infraestructura costosa."`;

export function BriefStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted } = useWizardStore();
  const [saving, setSaving]                     = useState(false);
  const [name, setName]                         = useState('');
  const [industry, setIndustry]                 = useState('');
  const [industrySearch, setIndustrySearch]      = useState('');
  const [propuestaDeValor, setPropuestaDeValor] = useState('');
  const [publicoObjetivo, setPublicoObjetivo]   = useState('');
  const [personalityChain, setPersonalityChain] = useState<string[]>([]);
  const [errors, setErrors]                     = useState<Record<string, string>>({});
  const [showAudienceTooltip, setShowAudienceTooltip] = useState(false);
  const [saveError,           setSaveError]           = useState('');

  useEffect(() => {
    loadStepData(brandId, 'brief').then((data) => {
      if (!data) return;
      const d = data as Record<string, unknown>;
      if (d.name)              setName(String(d.name));
      if (d.industry)          setIndustry(String(d.industry));
      if (d.propuestaDeValor)  setPropuestaDeValor(String(d.propuestaDeValor));
      if (d.publicoObjetivo)   setPublicoObjetivo(String(d.publicoObjetivo));
      if (Array.isArray(d.personalityChain)) setPersonalityChain(d.personalityChain as string[]);
      // backward compat: load old mission/audience fields
      if (!d.propuestaDeValor && d.mission) setPropuestaDeValor(String(d.mission));
      if (!d.publicoObjetivo && d.audience) setPublicoObjetivo(String(d.audience));
    });
  }, [brandId]);

  // Derive personality adjectives from the chain
  const personality = personalityChain.map((key) =>
    key.charAt(0).toUpperCase() + key.slice(1),
  );

  // Filtered industries for search
  const filteredCategories = INDUSTRY_CATEGORIES
    .map((cat) => ({
      ...cat,
      industries: cat.industries.filter((ind) =>
        ind.toLowerCase().includes(industrySearch.toLowerCase()),
      ),
    }))
    .filter((cat) => cat.industries.length > 0);

  async function handleContinue(): Promise<boolean> {
    const errs: Record<string, string> = {};
    if (!name.trim())                errs.name = 'El nombre es obligatorio';
    if (!industry)                   errs.industry = 'Selecciona una industria';
    if (!propuestaDeValor.trim())    errs.propuestaDeValor = 'La propuesta de valor es obligatoria';
    if (!publicoObjetivo.trim())     errs.publicoObjetivo = 'El publico objetivo es obligatorio';
    if (personalityChain.length < 5) errs.personality = 'Completa las 5 preguntas de personalidad';
    setErrors(errs);
    if (Object.keys(errs).length) return false;

    setSaving(true);
    try {
      const data = {
        name: name.trim(),
        industry,
        propuestaDeValor: propuestaDeValor.trim(),
        publicoObjetivo: publicoObjetivo.trim(),
        personalityChain,
        personality,
      };
      await saveStepData(brandId, 'brief', data);
      await advanceBrandStep(brandId, 'style');
      setStepData('brief', data);
      markCompleted('brief');
      router.push(`/brand/${brandId}/wizard/style`);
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
      step="brief"
      stepNumber={1}
      title="Brief de marca"
      description="Cuentanos sobre tu empresa. Esta informacion es la base de toda tu identidad."
      saving={saving}
      errorMsg={saveError}
      onContinue={handleContinue}
    >
      {/* Brand name */}
      <Field label="Nombre de la marca *" error={errors.name}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="ej. Acme Corp, Nexo, Bloom…"
          className={iCls(!!errors.name)}
        />
      </Field>

      {/* Industry — grouped select with search */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-fbc-dark">
          Industria *
        </label>
        <input
          type="text"
          placeholder="Buscar industria…"
          value={industrySearch}
          onChange={(e) => setIndustrySearch(e.target.value)}
          className="mb-2 w-full rounded-lg border border-gray-200 px-4 py-2 text-sm outline-none transition focus:border-fbc-violet focus:ring-2 focus:ring-fbc-violet/20 placeholder:text-gray-300"
        />
        <select
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          size={5}
          className={`w-full rounded-lg border px-2 py-1 text-sm outline-none transition focus:ring-2 ${
            errors.industry
              ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
              : 'border-gray-200 focus:border-fbc-violet focus:ring-fbc-violet/20'
          }`}
        >
          <option value="">— Selecciona una industria —</option>
          {filteredCategories.map((cat) => (
            <optgroup key={cat.label} label={cat.label}>
              {cat.industries.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        {industry && (
          <p className="mt-1 text-xs text-fbc-violet">{industry}</p>
        )}
        {errors.industry && <p className="mt-1 text-xs text-red-500">{errors.industry}</p>}
      </div>

      {/* Propuesta de Valor */}
      <PropuestaDeValorField
        value={propuestaDeValor}
        onChange={setPropuestaDeValor}
        error={errors.propuestaDeValor}
      />

      {/* Publico Objetivo */}
      <div>
        <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-fbc-dark">
          Publico objetivo *
          <span
            className="relative cursor-help"
            onMouseEnter={() => setShowAudienceTooltip(true)}
            onMouseLeave={() => setShowAudienceTooltip(false)}
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-fbc-violet text-[10px] font-bold text-white">
              ?
            </span>
            {showAudienceTooltip && (
              <div className="absolute left-6 top-0 z-30 w-80 rounded-xl border border-gray-100 bg-white p-4 shadow-xl">
                <p className="text-xs font-semibold text-fbc-dark">Ejemplo:</p>
                <p className="mt-1 text-xs text-fbc-violet leading-relaxed">
                  {AUDIENCE_EXAMPLE}
                </p>
              </div>
            )}
          </span>
        </label>
        <textarea
          value={publicoObjetivo}
          onChange={(e) => setPublicoObjetivo(e.target.value)}
          rows={2}
          maxLength={300}
          placeholder="Describe a tu cliente ideal: segmento, edad, necesidades…"
          className={`w-full resize-none rounded-lg border px-4 py-2.5 text-sm text-fbc-dark outline-none transition focus:ring-2 placeholder:text-gray-300 ${
            errors.publicoObjetivo
              ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
              : 'border-gray-200 focus:border-fbc-violet focus:ring-fbc-violet/20'
          }`}
        />
        <div className="mt-1 flex items-center justify-between">
          {errors.publicoObjetivo ? (
            <p className="text-xs text-red-500">{errors.publicoObjetivo}</p>
          ) : (
            <span />
          )}
          <span className="text-xs text-fbc-gray">{publicoObjetivo.length}/300</span>
        </div>
      </div>

      {/* Personality micro-wizard */}
      <PersonalityMicroWizard
        value={personalityChain}
        onChange={setPersonalityChain}
        error={errors.personality}
      />
    </StepShell>
  );
}

// ── helpers ───────────────────────────────────────────────────────────────────
const iCls = (err: boolean) =>
  `w-full rounded-lg border px-4 py-2.5 text-sm text-fbc-dark outline-none transition focus:ring-2 placeholder:text-gray-300 ${
    err
      ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
      : 'border-gray-200 focus:border-fbc-violet focus:ring-fbc-violet/20'
  }`;

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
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
