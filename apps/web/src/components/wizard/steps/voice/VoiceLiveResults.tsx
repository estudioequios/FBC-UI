'use client';

import type { VoiceAxes } from '@fbc/types';

interface Props {
  axes: VoiceAxes;
  brandName?: string;
}

function buildInsights(axes: VoiceAxes): { label: string; value: string }[] {
  const insights: { label: string; value: string }[] = [];

  // Formal↔Cercano
  if (axes.formalCercano < 35) {
    insights.push({ label: 'Tono', value: 'Formal e institucional — proyecta autoridad y credibilidad' });
  } else if (axes.formalCercano > 65) {
    insights.push({ label: 'Tono', value: 'Cercano y personal — genera confianza y empatía' });
  } else {
    insights.push({ label: 'Tono', value: 'Balanceado — profesional sin perder calidez' });
  }

  // Racional↔Emocional
  if (axes.racionalEmocional < 35) {
    insights.push({ label: 'Mensaje', value: 'Racional — datos, lógica y evidencia al frente' });
  } else if (axes.racionalEmocional > 65) {
    insights.push({ label: 'Mensaje', value: 'Emocional — conecta con aspiraciones y sentimientos' });
  } else {
    insights.push({ label: 'Mensaje', value: 'Mixto — combina argumento y emoción según el contexto' });
  }

  // Conservador↔Audaz
  if (axes.conservadorAudaz < 35) {
    insights.push({ label: 'Actitud', value: 'Conservadora — transmite estabilidad y tradición' });
  } else if (axes.conservadorAudaz > 65) {
    insights.push({ label: 'Actitud', value: 'Audaz — desafía el status quo y sorprende' });
  } else {
    insights.push({ label: 'Actitud', value: 'Moderada — innovadora dentro de lo reconocible' });
  }

  // Técnico↔Simple
  if (axes.tecnicoSimple < 35) {
    insights.push({ label: 'Lenguaje', value: 'Técnico — para audiencias expertas y early adopters' });
  } else if (axes.tecnicoSimple > 65) {
    insights.push({ label: 'Lenguaje', value: 'Simple — accesible para cualquier audiencia' });
  } else {
    insights.push({ label: 'Lenguaje', value: 'Claro — específico sin perder accesibilidad' });
  }

  return insights;
}

export function VoiceLiveResults({ axes, brandName }: Props) {
  const insights = buildInsights(axes);

  return (
    <div className="rounded-xl border border-fbc-violet/20 bg-fbc-violet/5 p-4">
      <p className="mb-3 text-sm font-semibold text-fbc-violet">
        Esta voz transmite{brandName ? ` para ${brandName}` : ''}:
      </p>
      <div className="space-y-2">
        {insights.map(({ label, value }) => (
          <div key={label} className="flex gap-2">
            <span className="shrink-0 rounded-full bg-fbc-violet/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-fbc-violet">
              {label}
            </span>
            <p className="text-xs text-fbc-dark">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
