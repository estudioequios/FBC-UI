'use client';

import { useState, useMemo } from 'react';

/** Each question in the personality micro-wizard */
interface PersonalityQuestion {
  id: number;
  question: string;
  options: { key: string; label: string; emoji: string }[];
}

const QUESTIONS: PersonalityQuestion[] = [
  {
    id: 1,
    question: 'Si tu marca fuera una persona, seria sobre todo…',
    options: [
      { key: 'innovadora', label: 'Innovadora', emoji: '🚀' },
      { key: 'confiable', label: 'Confiable', emoji: '🛡️' },
      { key: 'creativa', label: 'Creativa', emoji: '🎨' },
      { key: 'profesional', label: 'Profesional', emoji: '💼' },
      { key: 'cercana', label: 'Cercana', emoji: '🤝' },
    ],
  },
  {
    id: 2,
    question: 'Al comunicarse, tu marca prefiere ser…',
    options: [
      { key: 'directa', label: 'Directa', emoji: '🎯' },
      { key: 'inspiradora', label: 'Inspiradora', emoji: '✨' },
      { key: 'tecnica', label: 'Tecnica', emoji: '🔬' },
      { key: 'emocional', label: 'Emocional', emoji: '💖' },
      { key: 'divertida', label: 'Divertida', emoji: '😄' },
    ],
  },
  {
    id: 3,
    question: 'Tu marca quiere que la perciban como…',
    options: [
      { key: 'premium', label: 'Premium', emoji: '💎' },
      { key: 'accesible', label: 'Accesible', emoji: '🌍' },
      { key: 'exclusiva', label: 'Exclusiva', emoji: '👑' },
      { key: 'inclusiva', label: 'Inclusiva', emoji: '🫶' },
      { key: 'vanguardista', label: 'Vanguardista', emoji: '⚡' },
    ],
  },
  {
    id: 4,
    question: 'El valor mas importante para tu marca es…',
    options: [
      { key: 'transparencia', label: 'Transparencia', emoji: '🔍' },
      { key: 'excelencia', label: 'Excelencia', emoji: '🏆' },
      { key: 'sostenibilidad', label: 'Sostenibilidad', emoji: '🌱' },
      { key: 'agilidad', label: 'Agilidad', emoji: '💨' },
      { key: 'autenticidad', label: 'Autenticidad', emoji: '🎭' },
    ],
  },
  {
    id: 5,
    question: 'Tu marca aspira a ser vista como…',
    options: [
      { key: 'lider', label: 'Lider del sector', emoji: '🏅' },
      { key: 'disruptora', label: 'Disruptora', emoji: '💥' },
      { key: 'colaborativa', label: 'Colaborativa', emoji: '🤲' },
      { key: 'atemporal', label: 'Atemporal', emoji: '⏳' },
      { key: 'valiente', label: 'Valiente', emoji: '🦁' },
    ],
  },
];

interface Props {
  value: string[];      // current personality chain (0-5 answers)
  onChange: (chain: string[]) => void;
  error?: string;
}

export function PersonalityMicroWizard({ value, onChange, error }: Props) {
  const [currentQ, setCurrentQ] = useState(value.length < 5 ? value.length : 4);

  const handleSelect = (key: string) => {
    const newChain = [...value];
    newChain[currentQ] = key;
    // Trim any answers after current if user went back
    const trimmed = newChain.slice(0, currentQ + 1);
    onChange(trimmed);

    if (currentQ < 4) {
      setCurrentQ(currentQ + 1);
    }
  };

  const handleBack = () => {
    if (currentQ > 0) setCurrentQ(currentQ - 1);
  };

  const handleReset = () => {
    onChange([]);
    setCurrentQ(0);
  };

  const question = QUESTIONS[currentQ]!;
  const isComplete = value.length === 5;

  // Derive display labels for the chain
  const chainLabels = useMemo(() => {
    return value.map((key, i) => {
      const q = QUESTIONS[i];
      const opt = q?.options.find((o) => o.key === key);
      return opt ? { emoji: opt.emoji, label: opt.label } : { emoji: '?', label: key };
    });
  }, [value]);

  return (
    <div>
      <div className="mb-1 flex items-center gap-1.5">
        <label className="text-sm font-medium text-fbc-dark">Personalidad de marca *</label>
        {value.length >= 5 && (
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-green-100 text-[9px] text-green-600">
            ✓
          </span>
        )}
      </div>
      <p className="mb-3 text-xs text-fbc-gray">
        Responde 5 preguntas para definir la personalidad de tu marca.
      </p>

      {/* Visual chain */}
      {chainLabels.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center gap-1.5">
          {chainLabels.map((item, i) => (
            <span key={i} className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setCurrentQ(i)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                  i === currentQ
                    ? 'border-fbc-violet bg-fbc-violet text-white'
                    : 'border-fbc-violet/30 bg-fbc-violet/5 text-fbc-violet hover:bg-fbc-violet/10'
                }`}
              >
                {item.emoji} {item.label}
              </button>
              {i < chainLabels.length - 1 && (
                <span className="text-fbc-gray">→</span>
              )}
            </span>
          ))}
          {!isComplete && (
            <span className="ml-1 text-xs text-fbc-gray">
              ({value.length}/5)
            </span>
          )}
        </div>
      )}

      {/* Question card */}
      {!isComplete || currentQ < 4 ? (
        <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-5">
          {/* Progress */}
          <div className="mb-3 flex items-center gap-2">
            <div className="h-1 flex-1 rounded-full bg-gray-200">
              <div
                className="h-1 rounded-full bg-fbc-violet transition-all"
                style={{ width: `${((currentQ + 1) / 5) * 100}%` }}
              />
            </div>
            <span className="text-xs font-medium text-fbc-gray">{currentQ + 1}/5</span>
          </div>

          <p className="mb-4 text-sm font-semibold text-fbc-dark">
            {question.question}
          </p>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {question.options.map((opt) => {
              const selected = value[currentQ] === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => handleSelect(opt.key)}
                  className={`flex items-center gap-2.5 rounded-lg border px-4 py-3 text-left text-sm transition ${
                    selected
                      ? 'border-fbc-violet bg-fbc-violet/5 font-semibold text-fbc-violet'
                      : 'border-gray-200 text-fbc-dark hover:border-fbc-violet/50 hover:bg-fbc-violet/5'
                  }`}
                >
                  <span className="text-lg">{opt.emoji}</span>
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="mt-4 flex items-center justify-between">
            <button
              type="button"
              onClick={handleBack}
              disabled={currentQ === 0}
              className="text-xs text-fbc-gray hover:text-fbc-dark disabled:opacity-30"
            >
              ← Anterior
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-red-400 hover:text-red-600"
            >
              Reiniciar
            </button>
          </div>
        </div>
      ) : (
        /* Complete state */
        <div className="rounded-xl border border-green-200 bg-green-50/50 p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-green-700">
              Personalidad definida ✓
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-fbc-gray hover:text-fbc-dark"
            >
              Cambiar
            </button>
          </div>
        </div>
      )}

      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  );
}
