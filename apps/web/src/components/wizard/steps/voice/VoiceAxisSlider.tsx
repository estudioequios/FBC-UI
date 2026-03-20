'use client';

interface Props {
  labelLeft:  string;
  labelRight: string;
  value: number;          // 0 = full left, 100 = full right
  onChange: (v: number) => void;
  description?: string;
}

export function VoiceAxisSlider({ labelLeft, labelRight, value, onChange, description }: Props) {
  // 0-49 leans left, 50 neutral, 51-100 leans right
  const leftWeight  = value < 45;
  const rightWeight = value > 55;

  return (
    <div className="space-y-1.5">
      {/* Labels */}
      <div className="flex items-center justify-between">
        <span
          className={`text-xs font-semibold transition ${
            leftWeight ? 'text-fbc-violet' : 'text-fbc-gray'
          }`}
        >
          {labelLeft}
        </span>
        <span
          className={`text-xs font-semibold transition ${
            rightWeight ? 'text-fbc-violet' : 'text-fbc-gray'
          }`}
        >
          {labelRight}
        </span>
      </div>

      {/* Track */}
      <div className="relative h-6 cursor-pointer">
        {/* Background gradient */}
        <div
          className="absolute top-1/2 h-2 w-full -translate-y-1/2 rounded-full"
          style={{
            background: 'linear-gradient(to right, #5B5BD6, #e5e7eb, #5B5BD6)',
          }}
        />
        {/* Range input */}
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          aria-label={`${labelLeft} — ${labelRight}`}
        />
        {/* Custom thumb */}
        <div
          className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-2 border-white bg-fbc-violet shadow-md transition-all"
          style={{ left: `calc(${value}% - 10px)` }}
        />
        {/* Center marker */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-3 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded bg-gray-300 opacity-50" />
      </div>

      {description && (
        <p className="text-[10px] text-fbc-gray">{description}</p>
      )}
    </div>
  );
}
