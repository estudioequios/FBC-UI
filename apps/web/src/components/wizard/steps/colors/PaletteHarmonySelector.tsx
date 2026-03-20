'use client';

import type { ColorHarmony } from '@fbc/brand-schema';

const HARMONIES: { key: ColorHarmony; label: string; desc: string; icon: string }[] = [
  { key: 'default',              label: 'Clasica',          desc: 'Analogo + complemento', icon: '🎯' },
  { key: 'analogous',            label: 'Analoga',          desc: 'Tonos cercanos',        icon: '🌈' },
  { key: 'complementary',        label: 'Complementaria',   desc: 'Opuestos en el circulo', icon: '⚡' },
  { key: 'triadic',              label: 'Triadica',         desc: 'Tres equidistantes',    icon: '🔺' },
  { key: 'split-complementary',  label: 'Split',            desc: 'Complemento dividido',  icon: '💎' },
];

interface Props {
  value: ColorHarmony;
  onChange: (harmony: ColorHarmony) => void;
}

export function PaletteHarmonySelector({ value, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {HARMONIES.map((h) => (
        <button
          key={h.key}
          type="button"
          onClick={() => onChange(h.key)}
          title={h.desc}
          className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
            value === h.key
              ? 'border-fbc-violet bg-fbc-violet text-white'
              : 'border-gray-200 text-fbc-gray hover:border-fbc-violet hover:text-fbc-violet'
          }`}
        >
          <span>{h.icon}</span>
          <span>{h.label}</span>
        </button>
      ))}
    </div>
  );
}
