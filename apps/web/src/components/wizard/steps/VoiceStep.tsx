'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';

// ── Quiz data ────────────────────────────────────────────────────────────────

const QUESTIONS = [
  {
    id: 1,
    question: 'Si tu marca fuera una persona en una reunión, ¿cómo hablaría?',
    options: [
      { key: 'a', label: 'Directa', copy: '"Aquí está el problema y aquí la solución. Sin rodeos."' },
      { key: 'b', label: 'Motivadora', copy: '"¡Esto va a cambiar cómo trabaja tu equipo!"' },
      { key: 'c', label: 'Analítica', copy: '"Los datos muestran un 3.2x de mejora en Q3."' },
      { key: 'd', label: 'Empática', copy: '"Entendemos lo que necesitas. Vamos paso a paso."' },
    ],
  },
  {
    id: 2,
    question: 'Un cliente tiene un problema urgente. Tu marca lo comunica:',
    options: [
      { key: 'a', label: 'Resolución', copy: '"Solucionado en 2 horas. Garantizado."' },
      { key: 'b', label: 'Compromiso', copy: '"¡Estamos en ello! Esto no te volverá a pasar."' },
      { key: 'c', label: 'Técnico', copy: '"Detectado: Nodo 3. ETA resolución: 2h 14m."' },
      { key: 'd', label: 'Humano', copy: '"Sabemos lo frustrante que es. Estamos aquí."' },
    ],
  },
  {
    id: 3,
    question: 'El headline de tu landing page es más parecido a:',
    options: [
      { key: 'a', label: 'Bold', copy: '"El CRM que cierra deals, no los pierde."' },
      { key: 'b', label: 'Aspiracional', copy: '"Conecta, crece y conquista tu mercado."' },
      { key: 'c', label: 'Métrico', copy: '"3.2x más conversiones con IA integrada."' },
      { key: 'd', label: 'Cercano', copy: '"Tu equipo, siempre en sintonía."' },
    ],
  },
  {
    id: 4,
    question: 'En redes sociales, tu marca publica principalmente:',
    options: [
      { key: 'a', label: 'Posicionamientos', copy: 'Opiniones fuertes y puntos de vista claros sobre la industria.' },
      { key: 'b', label: 'Historias', copy: 'Casos de éxito, inspiración y momentos detrás de cámaras.' },
      { key: 'c', label: 'Datos', copy: 'Insights, métricas, benchmarks y análisis del sector.' },
      { key: 'd', label: 'Recursos', copy: 'Contenido práctico que ayuda, educa y resuelve dudas.' },
    ],
  },
  {
    id: 5,
    question: 'El CTA principal de tu sitio web dice:',
    options: [
      { key: 'a', label: 'Urgente', copy: '"Empieza hoy — sin tarjeta de crédito."' },
      { key: 'b', label: 'Transformador', copy: '"Transforma tu negocio ahora."' },
      { key: 'c', label: 'Informado', copy: '"Ver demo de 3 minutos."' },
      { key: 'd', label: 'Confiable', copy: '"Hablar con un experto."' },
    ],
  },
] as const;

// ── Voice profiles ────────────────────────────────────────────────────────────

const VOICE_PROFILES: Record<string, {
  label: string;
  emoji: string;
  desc: string;
  attributes: string[];
  dos: string[];
  donts: string[];
}> = {
  direct: {
    label: 'Directa y Concisa',
    emoji: '⚡',
    desc: 'Tu marca va al punto. Sin relleno, sin palabrería. Comunica con precisión y genera confianza inmediata.',
    attributes: ['Concisa', 'Segura', 'Eficiente', 'Honesta', 'Clara'],
    dos: ['Frases cortas (< 12 palabras)', 'Verbos de acción en imperativo', 'Números específicos'],
    donts: ['Adjetivos vacíos ("increíble", "único")', 'Frases pasivas', 'Jerga corporativa'],
  },
  inspirational: {
    label: 'Inspiracional',
    emoji: '🚀',
    desc: 'Tu marca moviliza emociones y aspiraciones. Habla del potencial del cliente, no del producto.',
    attributes: ['Motivadora', 'Aspiracional', 'Energética', 'Positiva', 'Visionaria'],
    dos: ['Apelar al "mejor yo" del cliente', 'Verbos de movimiento y cambio', 'Narrativa de transformación'],
    donts: ['Lenguaje técnico frío', 'Estadísticas sin contexto emocional', 'Tono pesimista o de problema'],
  },
  technical: {
    label: 'Técnica y Precisa',
    emoji: '📊',
    desc: 'Tu marca habla con datos. La credibilidad viene de la evidencia, no de las promesas.',
    attributes: ['Precisa', 'Analítica', 'Experta', 'Rigurosa', 'Factual'],
    dos: ['Citar métricas y fuentes', 'Lenguaje específico del sector', 'Comparativas y benchmarks'],
    donts: ['Generalidades sin sustento', 'Hipérboles ("el mejor del mundo")', 'Informalidad en comunicación'],
  },
  friendly: {
    label: 'Cercana y Empática',
    emoji: '🤝',
    desc: 'Tu marca es un amigo de confianza. Cálida, humana y siempre pensando en el cliente primero.',
    attributes: ['Empática', 'Cálida', 'Accesible', 'Auténtica', 'Confiable'],
    dos: ['Segunda persona ("tú", "tu equipo")', 'Preguntas retóricas', 'Reconocer los dolores del cliente'],
    donts: ['Lenguaje corporativo distante', 'Sobre-formalidad', 'Ignorar el contexto emocional'],
  },
};

function deriveVoiceProfile(answers: string[]): string {
  const count: Record<string, number> = { a: 0, b: 0, c: 0, d: 0 };
  answers.forEach((a) => { count[a] = (count[a] || 0) + 1; });
  const map: Record<string, string> = { a: 'direct', b: 'inspirational', c: 'technical', d: 'friendly' };
  const winner = Object.entries(count).sort((x, y) => y[1] - x[1])[0]![0];
  return map[winner]!;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function VoiceStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted } = useWizardStore();
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [saving, setSaving] = useState(false);

  const voiceProfile = showResult ? deriveVoiceProfile(answers) : null;
  const profile = voiceProfile ? VOICE_PROFILES[voiceProfile] : null;

  useEffect(() => {
    loadStepData(brandId, 'voice').then((data) => {
      if (data?.quizAnswers && data.quizAnswers.length === 5) {
        setAnswers(data.quizAnswers);
        setShowResult(true);
      }
    });
  }, [brandId]);

  function handleAnswer(key: string) {
    const newAnswers = [...answers, key];
    setAnswers(newAnswers);
    if (newAnswers.length === QUESTIONS.length) {
      setShowResult(true);
    } else {
      setCurrentQ((prev) => prev + 1);
    }
  }

  function handleReset() {
    setAnswers([]);
    setCurrentQ(0);
    setShowResult(false);
  }

  async function handleContinue(): Promise<boolean> {
    if (!voiceProfile) return false;
    setSaving(true);
    try {
      await saveStepData(brandId, 'voice', {
        quizAnswers: answers,
        voiceProfile,
      });
      await advanceBrandStep(brandId, 'tagline');
      setStepData('voice', { quizAnswers: answers, voiceProfile });
      markCompleted('voice');
      router.push(`/brand/${brandId}/wizard/tagline`);
      return true;
    } catch {
      setSaving(false);
      return false;
    }
  }

  const question = QUESTIONS[currentQ];
  const progress = (answers.length / QUESTIONS.length) * 100;

  return (
    <StepShell
      brandId={brandId}
      step="voice"
      stepNumber={6}
      title="Tono de voz"
      description="Responde 5 preguntas para definir cómo habla tu marca con el mundo."
      saving={saving}
      onContinue={showResult ? handleContinue : async () => false}
    >
      {/* ── Progress bar ────────────────────────────────────────────────── */}
      {!showResult && (
        <div>
          <div className="mb-2 flex items-center justify-between text-xs text-fbc-gray">
            <span>Pregunta {Math.min(answers.length + 1, 5)} de 5</span>
            <span>{Math.round(progress)}% completado</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-fbc-coral transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* ── Quiz ────────────────────────────────────────────────────────── */}
      {!showResult && question && (
        <div>
          <p className="mb-5 text-base font-semibold text-fbc-dark">{question.question}</p>
          <div className="grid gap-3">
            {question.options.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => handleAnswer(opt.key)}
                className="w-full rounded-xl border-2 border-gray-100 bg-white p-4 text-left transition hover:border-fbc-coral hover:shadow-sm active:scale-[0.99]"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-gray-200 text-xs font-bold uppercase text-fbc-gray">
                    {opt.key}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-fbc-dark">{opt.label}</p>
                    <p className="mt-0.5 text-xs italic text-fbc-gray">{opt.copy}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Result ──────────────────────────────────────────────────────── */}
      {showResult && profile && (
        <div className="space-y-5">
          {/* Profile header */}
          <div className="rounded-2xl border-2 border-fbc-coral/20 bg-fbc-coral/5 p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">{profile.emoji}</span>
              <div>
                <p className="text-xs uppercase tracking-wider text-fbc-gray">Tu voz de marca</p>
                <p className="text-xl font-bold text-fbc-dark">{profile.label}</p>
              </div>
            </div>
            <p className="text-sm text-fbc-gray leading-relaxed">{profile.desc}</p>
          </div>

          {/* Attributes */}
          <div>
            <p className="mb-2 text-sm font-medium text-fbc-dark">Atributos de voz</p>
            <div className="flex flex-wrap gap-2">
              {profile.attributes.map((attr) => (
                <span
                  key={attr}
                  className="rounded-full border border-fbc-coral/30 bg-white px-3 py-1 text-sm font-medium text-fbc-coral"
                >
                  {attr}
                </span>
              ))}
            </div>
          </div>

          {/* Dos & Don'ts */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-green-50 p-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-green-700">✓ Sí</p>
              <ul className="space-y-1">
                {profile.dos.map((d) => (
                  <li key={d} className="text-xs text-green-800">{d}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-red-50 p-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-700">✕ No</p>
              <ul className="space-y-1">
                {profile.donts.map((d) => (
                  <li key={d} className="text-xs text-red-800">{d}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Redo quiz */}
          <button
            type="button"
            onClick={handleReset}
            className="text-xs text-fbc-gray underline underline-offset-2 hover:text-fbc-coral"
          >
            ↺ Repetir quiz
          </button>
        </div>
      )}

      {/* Hint when quiz not finished */}
      {!showResult && (
        <p className="text-[11px] text-fbc-gray">
          * Haz click en la opción que mejor describe a tu marca. No hay respuestas correctas o incorrectas.
        </p>
      )}
    </StepShell>
  );
}
