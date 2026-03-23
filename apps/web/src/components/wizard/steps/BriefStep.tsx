'use client';

import { useState, useEffect, useRef } from 'react';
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
  const [dropdownOpen, setDropdownOpen]          = useState(false);
  const [isCustomIndustry, setIsCustomIndustry]  = useState(false);
  const [customIndustryText, setCustomIndustryText] = useState('');
  const [propuestaDeValor, setPropuestaDeValor] = useState('');
  const [publicoObjetivo, setPublicoObjetivo]   = useState('');
  const [personalityChain, setPersonalityChain] = useState<string[]>([]);
  const [errors, setErrors]                     = useState<Record<string, string>>({});
  const [showAudienceTooltip, setShowAudienceTooltip] = useState(false);
  const [saveError,           setSaveError]           = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadStepData(brandId, 'brief').then((data) => {
      if (!data) return;
      const d = data as Record<string, unknown>;
      if (d.name)              setName(String(d.name));
      if (d.industry) {
        const val = String(d.industry);
        // Check if it's a known industry or custom
        const allIndustries = INDUSTRY_CATEGORIES.flatMap((c) => c.industries);
        if (allIndustries.includes(val as never)) {
          setIndustry(val);
        } else {
          setIsCustomIndustry(true);
          setCustomIndustryText(val);
          setIndustry(val);
        }
      }
      if (d.propuestaDeValor)  setPropuestaDeValor(String(d.propuestaDeValor));
      if (d.publicoObjetivo)   setPublicoObjetivo(String(d.publicoObjetivo));
      if (Array.isArray(d.personalityChain)) setPersonalityChain(d.personalityChain as string[]);
      if (!d.propuestaDeValor && d.mission) setPropuestaDeValor(String(d.mission));
      if (!d.publicoObjetivo && d.audience) setPublicoObjetivo(String(d.audience));
    });
  }, [brandId]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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

  // Effective industry value (custom text overrides dropdown selection)
  const effectiveIndustry = isCustomIndustry ? customIndustryText.trim() : industry;

  function handleIndustrySelect(value: string) {
    if (value === '__custom__') {
      setIsCustomIndustry(true);
      setIndustry('');
      setDropdownOpen(false);
      setIndustrySearch('');
    } else {
      setIsCustomIndustry(false);
      setIndustry(value);
      setDropdownOpen(false);
      setIndustrySearch('');
    }
  }

  async function handleContinue(): Promise<boolean> {
    const errs: Record<string, string> = {};
    if (!name.trim())                errs.name = 'El nombre es obligatorio';
    if (!effectiveIndustry)          errs.industry = 'Selecciona o escribe una industria';
    if (!propuestaDeValor.trim())    errs.propuestaDeValor = 'La propuesta de valor es obligatoria';
    if (!publicoObjetivo.trim())     errs.publicoObjetivo = 'El publico objetivo es obligatorio';
    if (personalityChain.length < 5) errs.personality = 'Completa las 5 preguntas de personalidad';
    setErrors(errs);
    if (Object.keys(errs).length) return false;

    setSaving(true);
    try {
      const data = {
        name: name.trim(),
        industry: effectiveIndustry,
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
      stepNumber={2}
      title="Brief de marca"
      description="Cuentanos sobre tu empresa. Esta informacion es la base de toda tu identidad."
      saving={saving}
      errorMsg={saveError}
      onContinue={handleContinue}
    >
      {/* Brand name */}
      <FieldLabel label="Nombre de la marca *" done={!!name.trim()} error={errors.name}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="ej. Acme Corp, Nexo, Bloom…"
          className={iCls(!!errors.name)}
        />
      </FieldLabel>

      {/* Industry — custom dropdown with search + custom option */}
      <div>
        <div className="mb-1.5 flex items-center gap-1.5">
          <label className="text-sm font-medium text-fbc-dark">Industria *</label>
          {effectiveIndustry && (
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-green-100 text-[9px] text-green-600">
              ✓
            </span>
          )}
        </div>

        <div ref={dropdownRef} className="relative">
          {/* Trigger button */}
          <button
            type="button"
            onClick={() => setDropdownOpen((o) => !o)}
            className={`flex w-full items-center justify-between rounded-lg border px-4 py-2.5 text-sm transition focus:outline-none focus:ring-2 ${
              errors.industry
                ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
                : 'border-gray-200 focus:border-fbc-violet focus:ring-fbc-violet/20'
            } ${effectiveIndustry ? 'text-fbc-dark' : 'text-gray-400'}`}
          >
            <span>{effectiveIndustry || '— Selecciona una industria —'}</span>
            <span className="ml-2 text-gray-400">{dropdownOpen ? '▲' : '▼'}</span>
          </button>

          {/* Dropdown panel */}
          {dropdownOpen && (
            <div className="absolute z-50 mt-1 w-full rounded-xl border border-gray-200 bg-white shadow-xl">
              {/* Search input */}
              <div className="border-b border-gray-100 p-2">
                <input
                  type="text"
                  autoFocus
                  placeholder="Buscar industria…"
                  value={industrySearch}
                  onChange={(e) => setIndustrySearch(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 px-3 py-1.5 text-sm outline-none transition focus:border-fbc-violet focus:ring-2 focus:ring-fbc-violet/20 placeholder:text-gray-300"
                />
              </div>

              {/* Options list */}
              <ul className="max-h-52 overflow-y-auto py-1">
                {filteredCategories.map((cat) => (
                  <li key={cat.label}>
                    <div className="px-3 pt-2 pb-0.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      {cat.label}
                    </div>
                    {cat.industries.map((ind) => (
                      <button
                        key={ind}
                        type="button"
                        onMouseDown={(e) => { e.preventDefault(); handleIndustrySelect(ind); }}
                        className={`w-full px-4 py-1.5 text-left text-sm transition hover:bg-fbc-violet/5 hover:text-fbc-violet ${
                          industry === ind && !isCustomIndustry
                            ? 'bg-fbc-violet/8 font-semibold text-fbc-violet'
                            : 'text-fbc-dark'
                        }`}
                      >
                        {ind}
                      </button>
                    ))}
                  </li>
                ))}

                {/* Custom option */}
                <li className="border-t border-gray-100 mt-1">
                  <button
                    type="button"
                    onMouseDown={(e) => { e.preventDefault(); handleIndustrySelect('__custom__'); }}
                    className={`w-full px-4 py-2 text-left text-sm transition hover:bg-fbc-violet/5 hover:text-fbc-violet ${
                      isCustomIndustry ? 'bg-fbc-violet/8 font-semibold text-fbc-violet' : 'text-fbc-gray'
                    }`}
                  >
                    ✏️ Otra industria...
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Custom industry text input */}
        {isCustomIndustry && (
          <input
            type="text"
            value={customIndustryText}
            onChange={(e) => setCustomIndustryText(e.target.value)}
            placeholder="Escribe tu industria (ej. Moda sostenible, Agro-tech…)"
            maxLength={100}
            autoFocus
            className={`mt-2 ${iCls(!!errors.industry)}`}
          />
        )}

        {errors.industry && <p className="mt-1 text-xs text-red-500">{errors.industry}</p>}
      </div>

      {/* Propuesta de Valor */}
      <PropuestaDeValorField
        value={propuestaDeValor}
        onChange={setPropuestaDeValor}
        error={errors.propuestaDeValor}
        done={!!propuestaDeValor.trim()}
      />

      {/* Publico Objetivo */}
      <div>
        <div className="mb-1.5 flex items-center gap-1.5">
          <label className="text-sm font-medium text-fbc-dark">Publico objetivo *</label>
          {publicoObjetivo.trim() && (
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-green-100 text-[9px] text-green-600">
              ✓
            </span>
          )}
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
        </div>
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

function FieldLabel({
  label,
  done,
  error,
  children,
}: {
  label: string;
  done?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center gap-1.5">
        <label className="text-sm font-medium text-fbc-dark">{label}</label>
        {done && (
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-green-100 text-[9px] text-green-600">
            ✓
          </span>
        )}
      </div>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
