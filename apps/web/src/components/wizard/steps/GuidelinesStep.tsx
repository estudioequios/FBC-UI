'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep } from '@/lib/wizard';

// ── Types ───────────────────────────────────────────────────────────────────

interface GuidelineRule {
  icon: string;
  text: string;
}

interface GuidelineSection {
  title: string;
  emoji: string;
  dos: GuidelineRule[];
  donts: GuidelineRule[];
}

// ── Guidelines generator ─────────────────────────────────────────────────────

function buildGuidelines(
  brandName: string,
  primaryHex: string,
  headingFont: string,
  bodyFont: string,
  voiceProfile: string,
  stylePreset: string,
): GuidelineSection[] {
  const voiceRules: Record<string, { dos: GuidelineRule[]; donts: GuidelineRule[] }> = {
    direct: {
      dos: [
        { icon: '✓', text: 'Frases de menos de 12 palabras' },
        { icon: '✓', text: 'Verbos de acción: "Consigue", "Crea", "Escala"' },
        { icon: '✓', text: 'Números específicos: "3x más rápido", "< 48h"' },
      ],
      donts: [
        { icon: '✗', text: 'Adjetivos vacíos: "increíble", "único", "revolucionario"' },
        { icon: '✗', text: 'Frases pasivas: "puede ser utilizado para…"' },
        { icon: '✗', text: 'Jerga corporativa: "sinergia", "ecosistema", "paradigma"' },
      ],
    },
    inspirational: {
      dos: [
        { icon: '✓', text: 'Apela al potencial del cliente, no al producto' },
        { icon: '✓', text: 'Verbos de transformación: "Transforma", "Reimagina", "Construye"' },
        { icon: '✓', text: 'Narrativa de antes/después' },
      ],
      donts: [
        { icon: '✗', text: 'Lenguaje técnico sin contexto emocional' },
        { icon: '✗', text: 'Promesas que no puedes cumplir' },
        { icon: '✗', text: 'Tono pesimista o centrado en problemas' },
      ],
    },
    technical: {
      dos: [
        { icon: '✓', text: 'Citar métricas, fuentes y benchmarks' },
        { icon: '✓', text: 'Vocabulario técnico específico del sector' },
        { icon: '✓', text: 'Comparativas cuantificables con competidores' },
      ],
      donts: [
        { icon: '✗', text: 'Hipérboles sin sustento: "el mejor del mundo"' },
        { icon: '✗', text: 'Informalidad excesiva en comunicación oficial' },
        { icon: '✗', text: 'Afirmaciones sin datos de respaldo' },
      ],
    },
    friendly: {
      dos: [
        { icon: '✓', text: 'Segunda persona: "tú", "tu equipo", "tu empresa"' },
        { icon: '✓', text: 'Reconocer primero el dolor del cliente' },
        { icon: '✓', text: 'Emojis ocasionales en comunicación digital' },
      ],
      donts: [
        { icon: '✗', text: 'Lenguaje corporativo distante' },
        { icon: '✗', text: 'Sobre-formalidad en emails y redes sociales' },
        { icon: '✗', text: 'Ignorar el contexto emocional del cliente' },
      ],
    },
  };

  const voice = voiceRules[voiceProfile] ?? voiceRules['direct']!;

  return [
    {
      title: 'Logo',
      emoji: '◈',
      dos: [
        { icon: '✓', text: `Usa el logomark en su variante color sobre fondos blancos o claros` },
        { icon: '✓', text: `Mantén un espacio libre equivalente a la altura de una inicial alrededor del logo` },
        { icon: '✓', text: `Versión dark sobre fondos de color. Versión white sobre fondos oscuros` },
        { icon: '✓', text: `Tamaño mínimo digital: 24px. Tamaño mínimo print: 8mm` },
      ],
      donts: [
        { icon: '✗', text: 'No distorsiones el logo — mantén siempre la proporción original' },
        { icon: '✗', text: 'No apliques efectos: sombras, degradados, rotación o contornos' },
        { icon: '✗', text: 'No uses el logo sobre fondos de baja contrastación' },
        { icon: '✗', text: 'No recortes ni enmascare ninguna parte del logotipo' },
      ],
    },
    {
      title: 'Colores',
      emoji: '●',
      dos: [
        { icon: '✓', text: `Color primario ${primaryHex} para CTAs, links y elementos de acción` },
        { icon: '✓', text: 'Color Dark para textos principales, títulos y elementos de alto contraste' },
        { icon: '✓', text: 'Color Light para fondos de secciones, tarjetas y áreas de descanso visual' },
        { icon: '✓', text: 'Color Acento de forma puntual para resaltar información crítica' },
      ],
      donts: [
        { icon: '✗', text: 'No uses el primario en más del 30% de la superficie de una página' },
        { icon: '✗', text: 'No combines color primario + acento en el mismo elemento' },
        { icon: '✗', text: `No uses texto claro sobre el color Mid (ratio WCAG insuficiente)` },
        { icon: '✗', text: 'No agregues colores externos a la paleta en materiales de marca' },
      ],
    },
    {
      title: 'Tipografía',
      emoji: 'Aa',
      dos: [
        { icon: '✓', text: `${headingFont} para títulos H1-H3, peso 700 o superior` },
        { icon: '✓', text: `${bodyFont} para cuerpo de texto, peso 400. Interlineado 1.5–1.75` },
        { icon: '✓', text: 'Jerarquía clara: H1 > H2 > H3 > Body — máximo 3 tamaños por pantalla' },
        { icon: '✓', text: 'Alineación a la izquierda para bloques de texto de más de 2 líneas' },
      ],
      donts: [
        { icon: '✗', text: 'No mezcles más de 2 familias tipográficas en un mismo documento' },
        { icon: '✗', text: 'No uses todo en mayúsculas para cuerpo de texto (solo labels y badges)' },
        { icon: '✗', text: 'No uses tamaños menores a 12px en digital o 9pt en print' },
        { icon: '✗', text: `No sustituyas ${headingFont} por fuentes del sistema sin aprobación` },
      ],
    },
    {
      title: `Voz de marca`,
      emoji: '💬',
      dos: voice.dos,
      donts: voice.donts,
    },
  ];
}

// ─── Component ────────────────────────────────────────────────────────────────

export function GuidelinesStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted, steps } = useWizardStore();
  const [saving, setSaving] = useState(false);

  // Pull brand data from Zustand
  const brief      = steps.brief?.data      as { name?: string } | null;
  const colors     = steps.colors?.data     as { primaryHex?: string } | null;
  const typography = steps.typography?.data as { headingFont?: string; bodyFont?: string } | null;
  const voice      = steps.voice?.data      as { voiceProfile?: string } | null;
  const style      = steps.style?.data      as { stylePreset?: string } | null;

  const brandName    = brief?.name              ?? 'Tu Marca';
  const primaryHex   = colors?.primaryHex       ?? '#FF3C5F';
  const headingFont  = typography?.headingFont   ?? 'Inter';
  const bodyFont     = typography?.bodyFont      ?? 'Inter';
  const voiceProfile = voice?.voiceProfile      ?? 'direct';
  const stylePreset  = style?.stylePreset       ?? 'minimal';

  const guidelines = buildGuidelines(brandName, primaryHex, headingFont, bodyFont, voiceProfile, stylePreset);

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
      return false;
    }
  }

  return (
    <StepShell
      brandId={brandId}
      step="guidelines"
      stepNumber={8}
      title="Brand Guidelines"
      description={`Reglas de uso de ${brandName} generadas automáticamente a partir de tus elecciones.`}
      saving={saving}
      onContinue={handleContinue}
    >
      {/* Guidelines sections */}
      {guidelines.map((section) => (
        <div key={section.title} className="overflow-hidden rounded-xl border border-gray-100 bg-white">
          {/* Section header */}
          <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-3">
            <span className="text-lg font-bold" style={{ color: primaryHex }}>{section.emoji}</span>
            <h3 className="font-semibold text-fbc-dark">{section.title}</h3>
          </div>

          {/* Dos & Don'ts grid */}
          <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
            {/* Dos */}
            <div className="p-4">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-green-600">✓ Sí</p>
              <ul className="space-y-2">
                {section.dos.map((rule, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-fbc-dark">
                    <span className="mt-0.5 shrink-0 font-bold text-green-500">{rule.icon}</span>
                    <span>{rule.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Don'ts */}
            <div className="p-4 bg-red-50/30">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-red-600">✗ No</p>
              <ul className="space-y-2">
                {section.donts.map((rule, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-fbc-dark">
                    <span className="mt-0.5 shrink-0 font-bold text-red-400">{rule.icon}</span>
                    <span>{rule.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}

      {/* Info note */}
      <p className="text-[11px] text-fbc-gray">
        * Estas guías son la base de tu Brand Book. Podrás descargarlas en PDF en el siguiente paso.
      </p>
    </StepShell>
  );
}
