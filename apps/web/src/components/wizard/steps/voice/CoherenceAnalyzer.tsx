'use client';

import { useState } from 'react';
import type { VoiceAxes } from '@fbc/types';

interface Props {
  axes:         VoiceAxes;
  brandName:    string;
  personality?: string[];
  industry?:    string;
}

interface Finding {
  dimension: string;
  ok:        boolean;
  note:      string;
  penalty:   number;   // points deducted if !ok — used to rank suggestions
  action?:   string;   // what to do to fix it
}

interface AnalysisResult {
  score:    number;
  label:    string;
  color:    string;
  findings: Finding[];
}

function analyze(axes: VoiceAxes, personality: string[], industry: string): AnalysisResult {
  // Heuristic analysis — no external API required
  const findings: Finding[] = [];
  let score = 70;

  // Check formal vs. industry
  const isConsumer   = /moda|salud|educacion|comunidad|redes|marketplace/i.test(industry);
  const isCorporate  = /finanzas|legal|banca|consultoria|enterprise/i.test(industry);

  if (isConsumer && axes.formalCercano < 30) {
    findings.push({
      dimension: 'Tono vs Industria', ok: false, penalty: 10,
      note:   'Una voz muy formal puede alienar audiencias consumer.',
      action: 'Sube el slider "Formal → Cercano" a 45–65 para conectar mejor con tu audiencia.',
    });
    score -= 10;
  } else if (isCorporate && axes.formalCercano > 70) {
    findings.push({
      dimension: 'Tono vs Industria', ok: false, penalty: 10,
      note:   'Una voz muy cercana puede restar credibilidad en sectores corporativos.',
      action: 'Baja el slider "Formal → Cercano" a 30–50 para un tono más institucional.',
    });
    score -= 10;
  } else {
    findings.push({ dimension: 'Tono vs Industria', ok: true, penalty: 0, note: 'El tono encaja bien con la industria seleccionada.' });
    score += 5;
  }

  // Check emotional/rational vs personality
  const hasEmotionalPersonality = personality.some((p) => /empat|hum|cálid|cercana|amig/i.test(p));
  const hasTechnicalPersonality  = personality.some((p) => /técnic|precis|rigor|analít/i.test(p));

  if (hasEmotionalPersonality && axes.racionalEmocional < 30) {
    findings.push({
      dimension: 'Voz vs Personalidad', ok: false, penalty: 10,
      note:   'Tu personalidad sugiere empatía pero la voz es muy racional.',
      action: 'Sube "Racional → Emocional" a 50–70 para reflejar la calidez de tu personalidad.',
    });
    score -= 10;
  } else if (hasTechnicalPersonality && axes.racionalEmocional > 70) {
    findings.push({
      dimension: 'Voz vs Personalidad', ok: false, penalty: 8,
      note:   'Tu personalidad es técnica pero la voz es muy emocional.',
      action: 'Baja "Racional → Emocional" a 30–50 para reforzar autoridad técnica.',
    });
    score -= 8;
  } else {
    findings.push({ dimension: 'Voz vs Personalidad', ok: true, penalty: 0, note: 'La voz es coherente con la personalidad de marca definida.' });
    score += 5;
  }

  // Check audaz vs simple — riesgo de superficialidad
  if (axes.conservadorAudaz > 70 && axes.tecnicoSimple > 70) {
    findings.push({
      dimension: 'Audacia vs Lenguaje', ok: false, penalty: 5,
      note:   'Un tono audaz con lenguaje muy simple puede parecer superficial.',
      action: 'Baja "Técnico → Simple" a 45–60 para agregar especificidad sin perder accesibilidad.',
    });
    score -= 5;
  } else if (axes.conservadorAudaz < 30 && axes.tecnicoSimple < 30) {
    findings.push({
      dimension: 'Audacia vs Lenguaje', ok: false, penalty: 5,
      note:   'Voz conservadora con lenguaje muy técnico puede resultar inaccesible.',
      action: 'Sube "Técnico → Simple" a 40–55 para ampliar el alcance de tu comunicación.',
    });
    score -= 5;
  } else {
    findings.push({ dimension: 'Audacia vs Lenguaje', ok: true, penalty: 0, note: 'El nivel de audacia y complejidad del lenguaje están en equilibrio.' });
    score += 5;
  }

  score = Math.min(100, Math.max(40, score));
  const label = score >= 85 ? 'Excelente' : score >= 70 ? 'Buena' : score >= 55 ? 'Mejorable' : 'Baja';
  const color = score >= 85 ? 'text-green-700' : score >= 70 ? 'text-blue-700' : score >= 55 ? 'text-yellow-700' : 'text-red-700';

  return { score, label, color, findings };
}

export function CoherenceAnalyzer({ axes, brandName, personality = [], industry = '' }: Props) {
  const [result,  setResult]  = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [open,    setOpen]    = useState(false);
  const [isAi,    setIsAi]    = useState(false);

  async function runAnalysis() {
    setLoading(true);
    setOpen(true);
    try {
      const res = await fetch('/api/ai/coherence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ brandName, industry, personality, voiceAxes: axes }),
      });
      const aiData = await res.json();

      if (!aiData.fallback && aiData.dimensions?.length > 0) {
        // Map AI dimensions to Finding[] format
        const findings: Finding[] = aiData.dimensions.map((d: { label: string; score: number; reasoning: string }) => ({
          dimension: d.label,
          ok:        d.score >= 70,
          note:      d.reasoning,
          penalty:   d.score < 70 ? Math.round((70 - d.score) / 10) * 5 : 0,
          action:    d.score < 70 ? aiData.recommendations?.find((r: { text: string }) => r.text)?.text : undefined,
        }));
        const score = aiData.overallScore;
        const label = score >= 85 ? 'Excelente' : score >= 70 ? 'Buena' : score >= 55 ? 'Mejorable' : 'Baja';
        const color = score >= 85 ? 'text-green-700' : score >= 70 ? 'text-blue-700' : score >= 55 ? 'text-yellow-700' : 'text-red-700';
        setResult({ score, label, color, findings });
        setIsAi(true);
      } else {
        setResult(analyze(axes, personality, industry));
        setIsAi(false);
      }
    } catch {
      setResult(analyze(axes, personality, industry));
      setIsAi(false);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={runAnalysis}
        disabled={loading}
        className="flex items-center gap-2 rounded-full border border-fbc-violet px-4 py-2 text-xs font-semibold text-fbc-violet transition hover:bg-fbc-violet hover:text-white disabled:opacity-50"
      >
        {loading ? (
          <>
            <span className="inline-block h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
            Analizando coherencia…
          </>
        ) : (
          <>⚡ Analizar coherencia de voz</>
        )}
      </button>

      {open && result && !loading && (
        <div className="mt-3 rounded-xl border border-gray-100 bg-white p-4">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <div className="mb-1 flex items-center gap-2">
                <p className="text-xs uppercase tracking-wider text-fbc-gray">
                  Coherencia de voz · {brandName}
                </p>
                <span className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${isAi ? 'bg-fbc-violet/10 text-fbc-violet' : 'bg-gray-100 text-fbc-gray'}`}>
                  {isAi ? 'Análisis IA' : 'Análisis local'}
                </span>
              </div>
              <p className={`text-2xl font-bold ${result.color}`}>
                {result.score}% · {result.label}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-0.5 shrink-0 text-fbc-gray hover:text-fbc-dark"
            >
              ✕
            </button>
          </div>

          <div className="space-y-2">
            {result.findings.map(({ dimension, ok, note }) => (
              <div key={dimension} className="flex gap-2">
                <span className={`mt-0.5 shrink-0 text-sm ${ok ? 'text-green-600' : 'text-orange-500'}`}>
                  {ok ? '✓' : '⚠'}
                </span>
                <div>
                  <p className="text-xs font-semibold text-fbc-dark">{dimension}</p>
                  <p className="text-xs text-fbc-gray">{note}</p>
                </div>
              </div>
            ))}
          </div>

          {/* FBC-1002: improvement suggestions when score < 70% */}
          {result.score < 70 && (() => {
            const gaps = result.findings
              .filter((f) => !f.ok && f.action)
              .sort((a, b) => b.penalty - a.penalty);
            return gaps.length > 0 ? (
              <div className="mt-4 rounded-xl border border-orange-100 bg-orange-50/60 p-3">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-orange-700">
                  Acciones para mejorar la coherencia
                </p>
                <ol className="space-y-2">
                  {gaps.map((f, i) => (
                    <li key={f.dimension} className="flex gap-2">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-orange-200 text-[9px] font-bold text-orange-700">
                        {i + 1}
                      </span>
                      <div>
                        <p className="text-[10px] font-semibold text-orange-800">{f.dimension}</p>
                        <p className="text-[10px] text-orange-700">{f.action}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null;
          })()}

          <p className="mt-3 text-[10px] text-fbc-gray">
            {isAi
              ? 'Análisis generado por IA basado en los ejes de voz y el contexto de tu marca.'
              : 'Análisis heurístico basado en los ejes de voz. Añade ANTHROPIC_API_KEY para análisis con IA.'}
          </p>
        </div>
      )}
    </div>
  );
}
