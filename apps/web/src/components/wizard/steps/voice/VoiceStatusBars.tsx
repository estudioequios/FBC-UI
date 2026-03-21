'use client';

import type { VoiceAxes } from '@fbc/types';

interface Props {
  axes: VoiceAxes;
}

// Derive status bar values from axes
// FBC-601 fix: formalCercano 0=Formal, 100=Cercano
//   Formal  → alta racionalidad, baja emocionalidad
//   Cercano → alta emocionalidad, baja racionalidad
function deriveStatusBars(axes: VoiceAxes) {
  // Energía: driven by conservadorAudaz (audaz = high energy) + racionalEmocional (emocional = energy)
  const energia = Math.round(
    axes.conservadorAudaz * 0.6 + axes.racionalEmocional * 0.4,
  );

  // Emocionalidad: cercano (high formalCercano) → emocional; formal (low) → racional
  const emocionalidad = Math.round(
    axes.racionalEmocional * 0.5 + axes.formalCercano * 0.5,
  );

  // Racionalidad: formal (low formalCercano) → racional; técnico (low tecnicoSimple) → racional
  const racionalidad = Math.round(
    (100 - axes.formalCercano) * 0.4 + (100 - axes.tecnicoSimple) * 0.6,
  );

  return { energia, emocionalidad, racionalidad };
}

const BARS: { key: 'energia' | 'emocionalidad' | 'racionalidad'; label: string; color: string }[] = [
  { key: 'energia',       label: 'Energía',       color: '#F72585' },
  { key: 'emocionalidad', label: 'Emocionalidad', color: '#4361EE' },
  { key: 'racionalidad',  label: 'Racionalidad',  color: '#2EC4B6' },
];

export function VoiceStatusBars({ axes }: Props) {
  const bars = deriveStatusBars(axes);

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4">
      <p className="mb-3 text-sm font-medium text-fbc-dark">Perfil de voz</p>
      <div className="space-y-3">
        {BARS.map(({ key, label, color }) => (
          <div key={key}>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs text-fbc-gray">{label}</span>
              <span className="text-xs font-semibold text-fbc-dark">{bars[key]}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-gray-100">
              <div
                className="h-2 rounded-full transition-all duration-500"
                style={{ width: `${bars[key]}%`, backgroundColor: color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
