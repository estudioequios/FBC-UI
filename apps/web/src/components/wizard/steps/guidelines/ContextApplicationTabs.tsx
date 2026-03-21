'use client';

import { useState } from 'react';

type Context = 'web' | 'redes' | 'presentacion' | 'email';

interface ContextRule {
  rule: string;
  reason: string;
}

interface Props {
  primaryColor: string;
  headingFont:  string;
  bodyFont:     string;
  brandName:    string;
}

const CONTEXTS: { key: Context; label: string; emoji: string }[] = [
  { key: 'web',          label: 'Web',          emoji: '🖥️' },
  { key: 'redes',        label: 'Redes',        emoji: '📱' },
  { key: 'presentacion', label: 'Presentación', emoji: '📊' },
  { key: 'email',        label: 'Email',        emoji: '✉️' },
];

function buildContextRules(
  ctx: Context,
  primaryColor: string,
  headingFont: string,
  bodyFont: string,
  brandName: string,
): ContextRule[] {
  const rules: Record<Context, ContextRule[]> = {
    web: [
      { rule: `CTA principal siempre en ${primaryColor}`, reason: 'Consistencia visual facilita que el usuario identifique acciones' },
      { rule: `H1-H2 en ${headingFont}, mín. 32px`,      reason: 'Jerarquía clara reduce la carga cognitiva del visitante' },
      { rule: 'Espaciado generoso entre secciones',       reason: 'El espacio en blanco aumenta la legibilidad y sensación premium' },
      { rule: 'Favicon: logomark de 32×32px mínimo',      reason: `${brandName} debe ser reconocible en pestañas y bookmarks` },
    ],
    redes: [
      { rule: 'Logo siempre visible en esquina superior', reason: 'Brand recall en feed competitivo requiere consistencia' },
      { rule: 'Máx. 1 frase por imagen estática',         reason: 'El scroll rápido requiere mensajes inmediatos y escaneables' },
      { rule: `Color ${primaryColor} en al menos 30% del post`, reason: 'Consistencia cromática construye identidad en el tiempo' },
      { rule: 'Stories: texto mín. 32pt sobre fondo sólido', reason: 'Accesibilidad y legibilidad en pantallas móviles' },
    ],
    presentacion: [
      { rule: 'Slide de título solo con logo + tagline',  reason: 'Primera impresión: no saturar, dejar espacio al impacto' },
      { rule: 'Máx. 3 puntos por slide de contenido',    reason: 'Más de 3 puntos reduce la retención de la audiencia' },
      { rule: `${headingFont} para títulos, ${bodyFont} para bullets`, reason: 'Jerarquía tipográfica facilita el escaneo visual' },
      { rule: 'Diapositivas finales: CTA + datos de contacto', reason: 'Cierra con acción clara para continuar la conversación' },
    ],
    email: [
      { rule: 'Preheader < 85 caracteres con propuesta de valor', reason: 'El preheader afecta la tasa de apertura tanto como el asunto' },
      { rule: `Logo al inicio, ${brandName} como remitente`,      reason: 'Reconocimiento inmediato reduce rebotes y spam' },
      { rule: 'CTA único y visible — botón, no enlace de texto',  reason: 'Un solo CTA aumenta el CTR hasta 3x vs. múltiples enlaces' },
      { rule: 'Firma consistente con datos de contacto estándar', reason: 'Profesionalismo y fácil seguimiento del receptor' },
    ],
  };
  return rules[ctx];
}

export function ContextApplicationTabs({ primaryColor, headingFont, bodyFont, brandName }: Props) {
  const [active, setActive] = useState<Context>('web');
  const rules = buildContextRules(active, primaryColor, headingFont, bodyFont, brandName);

  return (
    <div className="rounded-xl border border-gray-100 bg-white overflow-hidden">
      <div className="border-b border-gray-100 px-4 py-3">
        <p className="text-sm font-semibold text-fbc-dark">Guidelines según contextos</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-100">
        {CONTEXTS.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setActive(c.key)}
            className={`flex-1 py-2.5 text-[11px] font-medium transition ${
              active === c.key
                ? 'border-b-2 border-fbc-violet text-fbc-violet'
                : 'text-fbc-gray hover:text-fbc-dark'
            }`}
          >
            <span className="mr-1">{c.emoji}</span>
            {c.label}
          </button>
        ))}
      </div>

      {/* Rules */}
      <div className="divide-y divide-gray-50">
        {rules.map(({ rule, reason }, i) => (
          <div key={i} className="px-4 py-3">
            <p className="text-xs font-semibold text-fbc-dark">{rule}</p>
            <p className="mt-0.5 text-[10px] text-fbc-gray">→ {reason}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
