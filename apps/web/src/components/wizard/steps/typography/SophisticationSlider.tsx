'use client';

interface Props {
  value: number;           // 0–100
  onChange: (v: number) => void;
}

const LEVELS = [
  { min: 0,  max: 20,  label: 'Casual',     desc: 'Accesible, cercano, sin pretensiones',   color: 'text-green-600' },
  { min: 20, max: 40,  label: 'Amigable',   desc: 'Cálido, directo, orientado a personas',  color: 'text-teal-600' },
  { min: 40, max: 60,  label: 'Profesional',desc: 'Balanceado, confiable, versátil',         color: 'text-blue-600' },
  { min: 60, max: 80,  label: 'Sofisticado', desc: 'Refinado, con carácter, aspiracional',  color: 'text-indigo-600' },
  { min: 80, max: 101, label: 'Premium',    desc: 'Exclusivo, minimalista, de élite',        color: 'text-purple-700' },
];

function getLevelForValue(v: number) {
  return LEVELS.find((l) => v >= l.min && v < l.max) ?? LEVELS[4]!;
}

export function SophisticationSlider({ value, onChange }: Props) {
  const level = getLevelForValue(value);

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-medium text-fbc-dark">Nivel de sofisticación</p>
        <span className={`text-sm font-bold ${level.color}`}>
          {level.label}
        </span>
      </div>

      {/* Gradient track + thumb */}
      <div className="relative mb-2">
        {/* Gradient background */}
        <div
          className="h-2 w-full rounded-full"
          style={{
            background: 'linear-gradient(to right, #22c55e, #14b8a6, #3b82f6, #6366f1, #7c3aed)',
          }}
        />
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          aria-label="Nivel de sofisticación"
        />
        {/* Custom thumb */}
        <div
          className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-2 border-white shadow-md transition-all"
          style={{
            left: `calc(${value}% - 10px)`,
            backgroundColor: '#5B5BD6',
          }}
        />
      </div>

      {/* Scale labels */}
      <div className="flex justify-between text-[9px] text-fbc-gray">
        <span>Casual</span>
        <span>Profesional</span>
        <span>Premium</span>
      </div>

      {/* Level description */}
      <p className="mt-2.5 text-xs text-fbc-gray">{level.desc}</p>
    </div>
  );
}
