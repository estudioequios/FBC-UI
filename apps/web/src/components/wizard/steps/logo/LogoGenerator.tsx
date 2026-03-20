'use client';

import { useState } from 'react';

type Shape  = 'circle' | 'square' | 'hex' | 'diamond' | 'triangle';
type Weight = '400' | '600' | '700' | '900';

interface Props {
  initials:    string;
  brandName:   string;
  primaryColor: string;
  onSwitchPath: () => void;
  onShapeChange: (shape: Shape, weight: Weight) => void;
}

const SHAPES: { key: Shape; label: string; narrative: string; emoji: string }[] = [
  {
    key: 'circle',
    label: 'Círculo',
    emoji: '○',
    narrative: 'Comunica cercanía, continuidad e inclusión. Perfecto para marcas de comunidad, salud y servicios.',
  },
  {
    key: 'square',
    label: 'Cuadrado',
    emoji: '□',
    narrative: 'Transmite solidez, confianza y precisión. Ideal para finanzas, tecnología y empresas B2B.',
  },
  {
    key: 'hex',
    label: 'Hexágono',
    emoji: '⬡',
    narrative: 'Evoca estructura, eficiencia y naturaleza. Excelente para ciencia, ingeniería y sostenibilidad.',
  },
  {
    key: 'diamond',
    label: 'Diamante',
    emoji: '◇',
    narrative: 'Proyecta exclusividad, valor y aspiración. Indicado para marcas premium, joyería y lujo.',
  },
  {
    key: 'triangle',
    label: 'Triángulo',
    emoji: '△',
    narrative: 'Simboliza dirección, crecimiento y dinamismo. Adecuado para startups, consultoría y fintech.',
  },
];

const WEIGHTS: { value: Weight; label: string }[] = [
  { value: '400', label: 'Regular' },
  { value: '600', label: 'SemiBold' },
  { value: '700', label: 'Bold' },
  { value: '900', label: 'Black' },
];

export function LogoGenerator({ initials, brandName, primaryColor, onSwitchPath, onShapeChange }: Props) {
  const [shape,  setShape]  = useState<Shape>('circle');
  const [weight, setWeight] = useState<Weight>('700');

  const selectedNarrative = SHAPES.find((s) => s.key === shape)?.narrative ?? '';

  function handleShape(s: Shape) {
    setShape(s);
    onShapeChange(s, weight);
  }
  function handleWeight(w: Weight) {
    setWeight(w);
    onShapeChange(shape, w);
  }

  return (
    <div className="space-y-5">
      {/* Back link */}
      <button
        type="button"
        onClick={onSwitchPath}
        className="flex items-center gap-1 text-xs text-fbc-gray hover:text-fbc-violet"
      >
        ← Cambiar opción
      </button>

      {/* Shape selector */}
      <div>
        <p className="mb-3 text-sm font-medium text-fbc-dark">Forma del logomark</p>
        <div className="grid grid-cols-5 gap-2">
          {SHAPES.map((s) => {
            const isSelected = shape === s.key;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => handleShape(s.key)}
                title={s.label}
                className={`flex flex-col items-center gap-1 rounded-xl border-2 py-3 transition ${
                  isSelected
                    ? 'border-fbc-violet bg-fbc-violet/5'
                    : 'border-gray-100 bg-white hover:border-gray-200'
                }`}
              >
                <span
                  className="text-2xl"
                  style={{ color: isSelected ? primaryColor : '#9CA3AF' }}
                >
                  {s.emoji}
                </span>
                <span className={`text-[10px] font-medium ${isSelected ? 'text-fbc-violet' : 'text-fbc-gray'}`}>
                  {s.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Narrative meaning */}
        <div className="mt-3 rounded-lg bg-fbc-violet/5 px-3 py-2.5">
          <p className="text-[11px] italic text-fbc-violet">{selectedNarrative}</p>
        </div>
      </div>

      {/* Font weight */}
      <div>
        <p className="mb-3 text-sm font-medium text-fbc-dark">Peso tipográfico</p>
        <div className="grid grid-cols-4 gap-2">
          {WEIGHTS.map((w) => (
            <button
              key={w.value}
              type="button"
              onClick={() => handleWeight(w.value)}
              className={`rounded-lg border py-2.5 text-sm transition ${
                weight === w.value
                  ? 'border-fbc-violet bg-fbc-violet text-white'
                  : 'border-gray-200 text-fbc-gray hover:border-fbc-violet hover:text-fbc-violet'
              }`}
              style={{ fontWeight: parseInt(w.value) }}
            >
              {w.label}
            </button>
          ))}
        </div>
      </div>

      {/* External tool hint */}
      <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50/50 p-4 text-center">
        <p className="text-sm font-medium text-fbc-dark">¿Necesitas más control?</p>
        <p className="mt-1 text-xs text-fbc-gray">
          Diseña en una herramienta externa y sube el resultado.
        </p>
        <div className="mt-3 flex justify-center gap-2">
          <a
            href="https://www.figma.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-fbc-gray hover:border-fbc-violet hover:text-fbc-violet transition"
          >
            Figma
          </a>
          <a
            href="https://looka.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-fbc-gray hover:border-fbc-violet hover:text-fbc-violet transition"
          >
            Looka
          </a>
          <button
            type="button"
            onClick={onSwitchPath}
            className="rounded-lg border border-fbc-violet px-3 py-1.5 text-xs text-fbc-violet hover:bg-fbc-violet/5 transition"
          >
            Subir logo
          </button>
        </div>
      </div>
    </div>
  );
}
