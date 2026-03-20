'use client';

import { useState } from 'react';
import type { VoiceAxes } from '@fbc/types';

interface Props {
  axes:         VoiceAxes;
  brandName:    string;
  personality?: string[];
  industry?:    string;
}

interface AnalysisResult {
  score:       number;
  label:       string;
  color:       string;
  findings:    { dimension: string; ok: boolean; note: string }[];
}

function analyze(axes: VoiceAxes, personality: string[], industry: string): AnalysisResult {
  // Heuristic coherence check — real version calls POST /api/ai/coherence
  const findings: { dimension: string; ok: boolean; note: string }[] = [];
  let score = 70;

  // Check formal vs. industry
  const isConsumer   = /moda|salud|educacion|comunidad|redes|marketplace/i.test(industry);
  const isCorporate  = /finanzas|legal|banca|consultoria|enterprise/i.test(industry);

  if (isConsumer && axes.formalCercano < 30) {
    findings.push({ dimension: 'Tono vs Industria', ok: false, note: 'Una voz muy formal puede alienar audiencias consumer. Considera acercarte más.' });
    score -= 10;
  } else if (isCorporate && axes.formalCercano > 70) {
    findings.push({ dimension: 'Tono vs Industria', ok: false, note: 'Una voz muy cercana puede restar credibilidad en sectores corporativos.' });
    score -= 10;
  } else {
    findings.push({ dimension: 'Tono vs Industria', ok: true, note: 'El tono encaja bien con la industria seleccionada.' });
    score += 5;
  }

  // Check emotional/rational vs personality
  const hasEmotionalKeyword = personality.some(p =>
    /empat|hum|cálid|cercana|amig/i.test(p)
  );
  if (hasEmotionalKeyword && axes.racionalEmocional < 30) {
    findings.push({ dimension: 'Voz vs Personalidad', ok: false, note: 'Tu personalidad sugiere empatía pero la voz es muy racional.' });
    score -= 10;
  } else {
    findings.push({ dimension: 'Voz vs Personalidad', ok: true, note: 'La voz es coherente con la personalidad de marca definida.' });
    score += 5;
  }

  // Check audaz vs technical
  if (axes.conservadorAudaz > 70 && axes.tecnicoSimple > 70) {
    findings.push({ dimension: 'Audacia vs Lenguaje', ok: false, note: 'Un tono audaz con lenguaje muy simple puede parecer superficial. Agrega más especificidad.' });
    score -= 5;
  } else {
    findings.push({ dimension: 'Audacia vs Lenguaje', ok: true, note: 'El nivel de audacia y complejidad del lenguaje están en equilibrio.' });
    score += 5;
  }

  score = Math.min(100, Math.max(40, score));

  const label = score >= 85 ? 'Excelente' : score >= 70 ? 'Buena' : score >= 55 ? 'Aceptable' : 'Baja';
  const color = score >= 85 ? 'text-green-700' : score >= 70 ? 'text-blue-700' : score >= 55 ? 'text-yellow-700' : 'text-red-700';

  return { score, label, color, findings };
}

export function CoherenceAnalyzer({ axes, brandName, personality = [], industry = '' }: Props) {
  const [result,  setResult]  = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [open,    setOpen]    = useState(false);

  function runAnalysis() {
    setLoading(true);
    setOpen(true);
    // Simulate async call
    setTimeout(() => {
      setResult(analyze(axes, personality, industry));
      setLoading(false);
    }, 700);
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
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider text-fbc-gray">
                Coherencia de voz para {brandName}
              </p>
              <p className={`text-2xl font-bold ${result.color}`}>
                {result.score}% · {result.label}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-fbc-gray hover:text-fbc-dark"
            >
              ✕
            </button>
          </div>

          <div className="space-y-2">
            {result.findings.map(({ dimension, ok, note }) => (
              <div key={dimension} className="flex gap-2">
                <span className={`shrink-0 text-sm ${ok ? 'text-green-600' : 'text-orange-500'}`}>
                  {ok ? '✓' : '⚠'}
                </span>
                <div>
                  <p className="text-xs font-semibold text-fbc-dark">{dimension}</p>
                  <p className="text-xs text-fbc-gray">{note}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-3 text-[10px] text-fbc-gray">
            Análisis heurístico basado en los datos de tu marca.
          </p>
        </div>
      )}
    </div>
  );
}
