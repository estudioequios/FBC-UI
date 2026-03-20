'use client';

import type { ColorProportions } from '@fbc/types';

const LABELS: { key: keyof ColorProportions; label: string }[] = [
  { key: 'primary',    label: 'Primario' },
  { key: 'secondary',  label: 'Secundario' },
  { key: 'accent',     label: 'Acento' },
  { key: 'neutral',    label: 'Neutros' },
  { key: 'background', label: 'Fondo' },
];

const DEFAULTS: ColorProportions = {
  primary: 60,
  secondary: 15,
  accent: 10,
  neutral: 10,
  background: 5,
};

interface Props {
  value: ColorProportions | undefined;
  onChange: (p: ColorProportions) => void;
  palette: Record<string, string>; // key → hex color for visual bars
}

export function ColorProportionsEditor({ value, onChange, palette }: Props) {
  const proportions = value ?? DEFAULTS;

  function handleChange(key: keyof ColorProportions, newVal: number) {
    const clamped = Math.max(0, Math.min(100, newVal));
    onChange({ ...proportions, [key]: clamped });
  }

  const total = Object.values(proportions).reduce((a, b) => a + b, 0);

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-medium text-fbc-dark">Proporciones de uso</p>
        <span className={`text-xs font-medium ${total === 100 ? 'text-green-600' : 'text-orange-500'}`}>
          Total: {total}%
        </span>
      </div>

      <div className="space-y-3">
        {LABELS.map(({ key, label }) => (
          <div key={key} className="flex items-center gap-3">
            <div
              className="h-4 w-4 shrink-0 rounded"
              style={{ backgroundColor: palette[key] || '#ccc' }}
            />
            <span className="w-20 shrink-0 text-xs text-fbc-gray">{label}</span>
            <div className="flex-1">
              <div className="h-2 w-full rounded-full bg-gray-100">
                <div
                  className="h-2 rounded-full transition-all"
                  style={{
                    width: `${proportions[key]}%`,
                    backgroundColor: palette[key] || '#ccc',
                  }}
                />
              </div>
            </div>
            <input
              type="number"
              min={0}
              max={100}
              value={proportions[key]}
              onChange={(e) => handleChange(key, parseInt(e.target.value) || 0)}
              className="w-14 rounded border border-gray-200 px-2 py-1 text-center text-xs font-medium text-fbc-dark outline-none focus:border-fbc-violet"
            />
            <span className="text-xs text-fbc-gray">%</span>
          </div>
        ))}
      </div>

      <p className="mt-2 text-[10px] text-fbc-gray">
        Define como distribuir cada color en tus materiales de marca.
      </p>
    </div>
  );
}
