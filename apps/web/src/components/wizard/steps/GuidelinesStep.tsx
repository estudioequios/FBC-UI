'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep } from '@/lib/wizard';
import type { GuidelineClassification } from '@fbc/types';
import { RuleClassificationBadge }  from './guidelines/RuleClassificationBadge';
import { ContextApplicationTabs }   from './guidelines/ContextApplicationTabs';

// ── Types ───────────────────────────────────────────────────────────────────

interface GuidelineRule {
  icon:           string;
  text:           string;
  reason?:        string;
  classification: GuidelineClassification;
}

interface GuidelineSection {
  title:  string;
  emoji:  string;
  dos:    GuidelineRule[];
  donts:  GuidelineRule[];
}

// ── Guidelines generator ─────────────────────────────────────────────────────

function buildGuidelines(
  brandName:    string,
  primaryHex:   string,
  headingFont:  string,
  bodyFont:     string,
  voiceProfile: string,
  _stylePreset: string,
): GuidelineSection[] {
  const voiceRules: Record<string, { dos: GuidelineRule[]; donts: GuidelineRule[] }> = {
    direct: {
      dos: [
        { icon: '✓', text: 'Frases de menos de 12 palabras',                reason: 'El cerebro procesa mejor mensajes cortos',           classification: 'recomendacion' },
        { icon: '✓', text: 'Verbos de acción: "Consigue", "Crea", "Escala"', reason: 'Generan urgencia y claridad de propósito',          classification: 'recomendacion' },
        { icon: '✓', text: 'Números específicos: "3x más rápido", "< 48h"',  reason: 'La especificidad aumenta la credibilidad',          classification: 'ajustable' },
      ],
      donts: [
        { icon: '✗', text: 'Adjetivos vacíos: "increíble", "revolucionario"', reason: 'Sin sustento reducen la credibilidad',             classification: 'critica' },
        { icon: '✗', text: 'Frases pasivas: "puede ser utilizado para…"',     reason: 'Debilitan el mensaje y lo hacen menos memorable', classification: 'recomendacion' },
        { icon: '✗', text: 'Jerga corporativa: "sinergia", "paradigma"',      reason: 'Alejan a la audiencia y generan desconfianza',    classification: 'ajustable' },
      ],
    },
    inspirational: {
      dos: [
        { icon: '✓', text: 'Apela al potencial del cliente, no al producto',     reason: 'La gente compra resultados, no características',  classification: 'critica' },
        { icon: '✓', text: 'Verbos de transformación: "Transforma", "Reimagina"', reason: 'Refuerzan el mensaje aspiracional',             classification: 'recomendacion' },
        { icon: '✓', text: 'Narrativa de antes/después',                          reason: 'El contraste emocional aumenta la identificación', classification: 'ajustable' },
      ],
      donts: [
        { icon: '✗', text: 'Lenguaje técnico sin contexto emocional', reason: 'Rompe la conexión emocional buscada',          classification: 'critica' },
        { icon: '✗', text: 'Promesas que no puedes cumplir',          reason: 'Daña la confianza a largo plazo',             classification: 'critica' },
        { icon: '✗', text: 'Tono pesimista o centrado en problemas',  reason: 'Desmotiva y reduce la tasa de conversión',    classification: 'recomendacion' },
      ],
    },
    technical: {
      dos: [
        { icon: '✓', text: 'Citar métricas, fuentes y benchmarks',         reason: 'La evidencia cuantificable refuerza la autoridad', classification: 'critica' },
        { icon: '✓', text: 'Vocabulario específico del sector',            reason: 'Demuestra expertise',                            classification: 'recomendacion' },
        { icon: '✓', text: 'Comparativas cuantificables con competidores', reason: 'Facilita la decisión de compra',                 classification: 'ajustable' },
      ],
      donts: [
        { icon: '✗', text: 'Hipérboles sin sustento: "el mejor del mundo"', reason: 'Erosionan la credibilidad en audiencias técnicas', classification: 'critica' },
        { icon: '✗', text: 'Informalidad en comunicación oficial',          reason: 'Genera disonancia con el posicionamiento',        classification: 'recomendacion' },
        { icon: '✗', text: 'Afirmaciones sin datos de respaldo',            reason: 'La audiencia técnica necesita verificar',         classification: 'critica' },
      ],
    },
    friendly: {
      dos: [
        { icon: '✓', text: 'Segunda persona: "tú", "tu equipo"',      reason: 'La personalización aumenta relevancia percibida', classification: 'critica' },
        { icon: '✓', text: 'Reconocer primero el dolor del cliente',  reason: 'La empatía es la base de la confianza',           classification: 'recomendacion' },
        { icon: '✓', text: 'Emojis ocasionales en comunicación digital', reason: 'Aumentan el engagement en redes',              classification: 'ajustable' },
      ],
      donts: [
        { icon: '✗', text: 'Lenguaje corporativo distante',             reason: 'Rompe la proximidad de esta voz',               classification: 'critica' },
        { icon: '✗', text: 'Sobre-formalidad en emails y redes',        reason: 'Genera fricción con la audiencia',              classification: 'recomendacion' },
        { icon: '✗', text: 'Ignorar el contexto emocional del cliente', reason: 'La empatía fallida genera churn',               classification: 'critica' },
      ],
    },
    playful: {
      dos: [
        { icon: '✓', text: 'Humor ligero y referencias culturales',       reason: 'Construye identificación y shareability',     classification: 'recomendacion' },
        { icon: '✓', text: 'Emojis y formatos visuales en digital',       reason: 'Aumentan engagement y expresividad',         classification: 'ajustable' },
        { icon: '✓', text: 'CTAs creativos y memorables',                 reason: 'La diferenciación mejora el CTR',            classification: 'ajustable' },
      ],
      donts: [
        { icon: '✗', text: 'Ironía que pueda malinterpretarse',    reason: 'El humor mal calibrado genera crisis de reputación', classification: 'critica' },
        { icon: '✗', text: 'Formalidad innecesaria en redes',      reason: 'Contradice el posicionamiento jovial',              classification: 'critica' },
        { icon: '✗', text: 'Textos largos sin pausas visuales',    reason: 'Reduce legibilidad en consumo rápido',              classification: 'recomendacion' },
      ],
    },
    luxury: {
      dos: [
        { icon: '✓', text: 'Frases cortas — una idea por oración',       reason: 'La elegancia es precisión: menos es más',      classification: 'critica' },
        { icon: '✓', text: 'Vocabulario selecto: "curado", "singular"',  reason: 'El léxico proyecta el nivel de la marca',      classification: 'recomendacion' },
        { icon: '✓', text: 'Prueba social de referentes, no de mayorías', reason: 'La exclusividad se demuestra con quién',       classification: 'recomendacion' },
      ],
      donts: [
        { icon: '✗', text: 'Descuentos o urgencia artificial',          reason: 'Deterioran la percepción de exclusividad',     classification: 'critica' },
        { icon: '✗', text: 'Exclamaciones o MAYÚSCULAS de énfasis',     reason: 'Proyectan ansiedad incompatible con el premium', classification: 'critica' },
        { icon: '✗', text: 'Lenguaje coloquial en comunicación oficial', reason: 'Genera disonancia con expectativas premium',   classification: 'critica' },
      ],
    },
  };

  const voice = voiceRules[voiceProfile] ?? voiceRules['direct']!;

  return [
    {
      title: 'Logo',
      emoji: '◈',
      dos: [
        { icon: '✓', text: `Logomark en variante color sobre fondos claros`,       reason: 'El contraste garantiza legibilidad',               classification: 'critica' },
        { icon: '✓', text: `Espacio libre: altura de una inicial alrededor`,       reason: 'Espacio de seguridad protege la integridad',       classification: 'critica' },
        { icon: '✓', text: `Versión dark sobre color · White sobre oscuros`,       reason: 'Adaptabilidad garantiza visibilidad en todos los contextos', classification: 'recomendacion' },
        { icon: '✓', text: `Tamaño mínimo: 24px digital · 8mm print`,             reason: 'Debajo de estos tamaños pierde legibilidad',       classification: 'recomendacion' },
      ],
      donts: [
        { icon: '✗', text: `No distorsiones el logo`,                             reason: 'La deformación daña la percepción profesional',    classification: 'critica' },
        { icon: '✗', text: `No apliques efectos: sombras, gradientes, rotación`,  reason: 'Los efectos diluyen la marca',                     classification: 'critica' },
        { icon: '✗', text: `No uses el logo sobre fondos de bajo contraste`,      reason: 'Deteriora legibilidad y accesibilidad',            classification: 'critica' },
        { icon: '✗', text: `No recortes ninguna parte del logotipo`,              reason: 'El logo completo construye el reconocimiento',     classification: 'recomendacion' },
      ],
    },
    {
      title: 'Colores',
      emoji: '●',
      dos: [
        { icon: '✓', text: `Primario ${primaryHex} para CTAs y acciones`,         reason: 'Consistencia visual refuerza la acción deseada',  classification: 'critica' },
        { icon: '✓', text: 'Dark para textos principales y títulos',              reason: 'Contraste oscuro sobre claro es el más legible',  classification: 'critica' },
        { icon: '✓', text: 'Light para fondos de secciones y tarjetas',           reason: 'Crea descanso visual y jerarquía',                classification: 'recomendacion' },
        { icon: '✓', text: 'Acento de forma puntual para info crítica',           reason: 'Reservar el acento aumenta su poder de atención', classification: 'ajustable' },
      ],
      donts: [
        { icon: '✗', text: 'No uses el primario en más del 30% de superficie',   reason: 'Saturación reduce el impacto del color',          classification: 'critica' },
        { icon: '✗', text: 'No combines primario + acento en el mismo elemento', reason: 'Genera vibración visual y fatiga',                classification: 'recomendacion' },
        { icon: '✗', text: 'No uses texto claro sobre color Mid (WCAG < 4.5)',   reason: 'Accesibilidad visual obligatoria',                classification: 'critica' },
        { icon: '✗', text: 'No uses colores externos a la paleta de marca',      reason: 'La coherencia cromática construye reconocimiento', classification: 'ajustable' },
      ],
    },
    {
      title: 'Tipografía',
      emoji: 'Aa',
      dos: [
        { icon: '✓', text: `${headingFont} para H1-H3, peso 700+`,              reason: 'Define la jerarquía visual',                       classification: 'critica' },
        { icon: '✓', text: `${bodyFont} para cuerpo, peso 400 · Interlineado 1.5`, reason: 'Mejora legibilidad en lectura prolongada',       classification: 'recomendacion' },
        { icon: '✓', text: 'Máximo 3 niveles de tamaño por pantalla',           reason: 'Más niveles crean ruido visual',                  classification: 'recomendacion' },
        { icon: '✓', text: 'Alineación izquierda para bloques > 2 líneas',      reason: 'El ojo lee más rápido con punto de inicio fijo',  classification: 'ajustable' },
      ],
      donts: [
        { icon: '✗', text: 'No mezcles más de 2 familias tipográficas',         reason: 'Más de 2 familias generan inconsistencia',        classification: 'critica' },
        { icon: '✗', text: 'No uses todo en mayúsculas para cuerpo de texto',   reason: 'Las caps reducen velocidad de lectura un 13%',    classification: 'recomendacion' },
        { icon: '✗', text: 'No uses tamaños < 12px digital o 9pt print',        reason: 'Accesibilidad visual',                            classification: 'critica' },
        { icon: '✗', text: `No sustituyas ${headingFont} sin aprobación`,       reason: 'Coherencia tipográfica = reconocimiento de marca', classification: 'recomendacion' },
      ],
    },
    {
      title: 'Voz de marca',
      emoji: '💬',
      dos:   voice.dos,
      donts: voice.donts,
    },
  ];
}

// ─── Component ────────────────────────────────────────────────────────────────

export function GuidelinesStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted, steps } = useWizardStore();
  const [saving,       setSaving]       = useState(false);
  const [saveError,    setSaveError]    = useState('');
  const [expandedSecs, setExpandedSecs] = useState<Record<string, boolean>>({});

  // Pull brand data from Zustand
  const brief      = steps.brief?.data      as { name?: string } | undefined;
  const colors     = steps.colors?.data     as { primaryHex?: string } | undefined;
  const typography = steps.typography?.data as { headingFont?: string; bodyFont?: string } | undefined;
  const voice      = steps.voice?.data      as { voiceProfile?: string } | undefined;
  const style      = steps.style?.data      as { stylePreset?: string } | undefined;

  const brandName    = brief?.name            ?? 'Tu Marca';
  const primaryHex   = colors?.primaryHex     ?? '#5B5BD6';
  const headingFont  = typography?.headingFont ?? 'Inter';
  const bodyFont     = typography?.bodyFont    ?? 'Inter';
  const voiceProfile = voice?.voiceProfile    ?? 'direct';
  const stylePreset  = style?.stylePreset     ?? 'minimal';

  const guidelines = buildGuidelines(brandName, primaryHex, headingFont, bodyFont, voiceProfile, stylePreset);

  function isSectionExpanded(title: string) {
    return expandedSecs[title] !== false; // default expanded
  }

  function toggleSection(title: string) {
    setExpandedSecs((prev) => ({ ...prev, [title]: !isSectionExpanded(title) }));
  }

  async function handleContinue(): Promise<boolean> {
    setSaving(true);
    try {
      await saveStepData(brandId, 'guidelines', { reviewed: true });
      await advanceBrandStep(brandId, 'preview');
      setStepData('guidelines', { reviewed: true });
      markCompleted('guidelines');
      router.push(`/brand/${brandId}/wizard/preview`);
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
      step="guidelines"
      stepNumber={8}
      title="Brand Guidelines"
      description={`Reglas de uso para ${brandName} generadas automáticamente.`}
      saving={saving}
      errorMsg={saveError}
      onContinue={handleContinue}
    >

      {/* ── Classification legend ─────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-gray-100 bg-white px-4 py-3">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-fbc-gray">
          Clasificación:
        </span>
        {(['critica', 'recomendacion', 'ajustable'] as GuidelineClassification[]).map((c) => (
          <RuleClassificationBadge key={c} classification={c} />
        ))}
        <span className="ml-auto text-[10px] text-fbc-gray">
          {guidelines.reduce((acc, s) => acc + s.dos.length + s.donts.length, 0)} reglas totales
        </span>
      </div>

      {/* ── Guidelines sections ────────────────────────────────────────── */}
      {guidelines.map((section) => (
        <div key={section.title} className="overflow-hidden rounded-xl border border-gray-100 bg-white">
          {/* Section header */}
          <button
            type="button"
            onClick={() => toggleSection(section.title)}
            className="flex w-full items-center justify-between gap-3 border-b border-gray-100 px-5 py-3 text-left"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg font-bold" style={{ color: primaryHex }}>{section.emoji}</span>
              <h3 className="font-semibold text-fbc-dark">{section.title}</h3>
              <span className="text-[10px] text-fbc-gray">
                {section.dos.length + section.donts.length} reglas
              </span>
            </div>
            <span className="text-fbc-gray">{isSectionExpanded(section.title) ? '▾' : '▸'}</span>
          </button>

          {isSectionExpanded(section.title) && (
            <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
              {/* Dos */}
              <div className="p-4">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-green-600">✓ Sí</p>
                <ul className="space-y-3">
                  {section.dos.map((rule, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-0.5 shrink-0 font-bold text-green-500">{rule.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-start gap-1.5">
                          <span className="text-xs text-fbc-dark">{rule.text}</span>
                          <RuleClassificationBadge classification={rule.classification} />
                        </div>
                        {rule.reason && (
                          <p className="mt-0.5 text-[10px] italic text-fbc-gray">→ {rule.reason}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Don'ts */}
              <div className="p-4 bg-red-50/30">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-red-600">✗ No</p>
                <ul className="space-y-3">
                  {section.donts.map((rule, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-0.5 shrink-0 font-bold text-red-400">{rule.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-start gap-1.5">
                          <span className="text-xs text-fbc-dark">{rule.text}</span>
                          <RuleClassificationBadge classification={rule.classification} />
                        </div>
                        {rule.reason && (
                          <p className="mt-0.5 text-[10px] italic text-fbc-gray">→ {rule.reason}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      ))}

      {/* ── Context application tabs ──────────────────────────────────── */}
      <ContextApplicationTabs
        primaryColor={primaryHex}
        headingFont={headingFont}
        bodyFont={bodyFont}
        brandName={brandName}
      />

      {/* Info note */}
      <p className="text-[11px] text-fbc-gray">
        * <strong>Críticas</strong>: nunca ignorar. <strong>Recomendaciones</strong>: buenas prácticas. <strong>Ajustables</strong>: adaptar según contexto.
      </p>

    </StepShell>
  );
}
