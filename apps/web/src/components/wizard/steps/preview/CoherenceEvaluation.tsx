'use client';

import { useState, useEffect } from 'react';
import type { VoiceAxes } from '@fbc/types';

interface DimensionScore {
  label:   string;
  score:   number;
  note:    string;
  color:   string;
  action?: string;   // shown when score < 70
}

interface Props {
  primaryColor:     string;
  style?:           string;
  voiceProfile?:    string;
  personality?:     string[];
  headingFont?:     string;
  industry?:        string;
  // additional props for AI analysis
  brandName?:       string;
  tagline?:         string;
  propuestaDeValor?: string;
  voiceAxes?:       VoiceAxes;
}

const DIMENSION_COLORS = ['#5B5BD6', '#F72585', '#2EC4B6', '#FF9F1C'];

function buildDimensions(props: Props): DimensionScore[] {
  const { style = '', voiceProfile = '', personality = [], headingFont = '', industry = '' } = props;
  const dims: DimensionScore[] = [];

  // Color + Style coherence
  const colorStyleScore =
    (style === 'luxury' && personality.some((p) => /premium|exclusi/i.test(p))) ? 90 :
    (style === 'minimal' && voiceProfile === 'direct') ? 88 :
    (style === 'bold'    && voiceProfile === 'inspirational') ? 85 : 75;

  dims.push({
    label:  'Color + Estilo',
    score:  colorStyleScore,
    note:   colorStyleScore >= 85 ? 'Excelente armonía entre paleta y estilo visual' : 'Combinación funcional, con margen de mejora',
    color:  '#5B5BD6',
    action: colorStyleScore < 70 ? 'Revisa el paso de Estilo Visual y elige un preset que encaje mejor con los atributos de personalidad de tu Brief.' : undefined,
  });

  // Voice + Personality coherence
  const hasVoiceMatch = voiceProfile && personality.length > 0;
  const voiceScore = hasVoiceMatch ? 82 : 65;
  dims.push({
    label:  'Voz + Personalidad',
    score:  voiceScore,
    note:   hasVoiceMatch ? 'Tu tono de voz está alineado con la personalidad' : 'Define más la personalidad para mejorar coherencia',
    color:  '#F72585',
    action: voiceScore < 70 ? 'Vuelve al paso de Brief y añade al menos 5 atributos de personalidad que reflejen cómo quieres que te perciban.' : undefined,
  });

  // Typography + Industry coherence
  const industryLower = industry.toLowerCase();
  const fontMatchesPremium = /playfair|cormorant|fraunces/i.test(headingFont);
  const fontMatchesTech    = /inter|space|ibm|outfit/i.test(headingFont);
  const isPremiumInd = /lujo|moda|joyeria|premium/i.test(industryLower);
  const isTechInd    = /tecnologia|saas|software|startup/i.test(industryLower);

  const typoScore =
    (isPremiumInd && fontMatchesPremium) ? 92 :
    (isTechInd    && fontMatchesTech)    ? 90 :
    headingFont ? 76 : 60;

  dims.push({
    label:  'Tipografía + Industria',
    score:  typoScore,
    note:   typoScore >= 85 ? 'La tipografía encaja perfectamente con tu industria' : 'Tipografía funcional para el sector',
    color:  '#2EC4B6',
    action: typoScore < 70 ? 'Regresa al paso de Tipografía y selecciona una combinación etiquetada con tu industria para maximizar coherencia.' : undefined,
  });

  return dims;
}

export function CoherenceEvaluation(props: Props) {
  const {
    primaryColor, style, voiceProfile, personality = [], headingFont, industry,
    brandName, tagline, propuestaDeValor, voiceAxes,
  } = props;

  const [dims,    setDims]    = useState<DimensionScore[]>(() => buildDimensions(props));
  const [avg,     setAvg]     = useState(() => {
    const d = buildDimensions(props);
    return Math.round(d.reduce((a, x) => a + x.score, 0) / d.length);
  });
  const [isAi,   setIsAi]    = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Reset to local heuristic when props change
    const local = buildDimensions(props);
    setDims(local);
    setAvg(Math.round(local.reduce((a, x) => a + x.score, 0) / local.length));
    setIsAi(false);

    if (!brandName) return;

    setLoading(true);
    fetch('/api/ai/coherence', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        brandName,
        industry:        industry ?? '',
        personality,
        stylePreset:     style ?? '',
        primaryHex:      primaryColor,
        headingFont:     headingFont ?? '',
        voiceProfile:    voiceProfile ?? '',
        voiceAxes:       voiceAxes ?? {},
        tagline:         tagline ?? '',
        propuestaDeValor: propuestaDeValor ?? '',
      }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (!data.fallback && data.dimensions?.length > 0) {
          const aiDims: DimensionScore[] = data.dimensions.map(
            (d: { label: string; score: number; reasoning: string }, i: number) => ({
              label:  d.label,
              score:  d.score,
              note:   d.reasoning,
              color:  DIMENSION_COLORS[i % DIMENSION_COLORS.length]!,
              action: d.score < 70
                ? data.recommendations?.find((r: { text: string }) => r.text)?.text
                : undefined,
            }),
          );
          setDims(aiDims);
          setAvg(data.overallScore ?? Math.round(aiDims.reduce((a, x) => a + x.score, 0) / aiDims.length));
          setIsAi(true);
        }
      })
      .catch(() => {/* keep local */})
      .finally(() => setLoading(false));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brandName]);

  const avgColor = avg >= 85 ? 'text-green-700' : avg >= 70 ? 'text-blue-700' : avg >= 55 ? 'text-yellow-700' : 'text-red-600';

  // FBC-1002: suggestions ranked by lowest score
  const gaps = dims
    .filter((d) => d.score < 70 && d.action)
    .sort((a, b) => a.score - b.score);

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-fbc-dark">Evaluación de coherencia</p>
          {loading ? (
            <span className="flex items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5 text-[9px] font-semibold text-fbc-gray">
              <span className="inline-block h-2 w-2 animate-spin rounded-full border border-current border-t-transparent" />
              Analizando…
            </span>
          ) : (
            <span className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${isAi ? 'bg-fbc-violet/10 text-fbc-violet' : 'bg-gray-100 text-fbc-gray'}`}>
              {isAi ? 'Análisis IA' : 'Análisis local'}
            </span>
          )}
        </div>
        <span className={`text-sm font-bold ${avgColor}`}>{avg}%</span>
      </div>

      <div className="space-y-3">
        {dims.map((d) => (
          <div key={d.label}>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs font-medium text-fbc-dark">{d.label}</span>
              <span className={`text-xs font-bold ${d.score < 70 ? 'text-yellow-700' : 'text-fbc-dark'}`}>{d.score}%</span>
            </div>
            <div className="mb-1 h-2 w-full rounded-full bg-gray-100">
              <div
                className="h-2 rounded-full transition-all duration-700"
                style={{ width: `${d.score}%`, backgroundColor: d.color }}
              />
            </div>
            <p className="text-[10px] italic text-fbc-gray">{d.note}</p>
          </div>
        ))}
      </div>

      {/* FBC-1002: ranked improvement suggestions when avg < 70% */}
      {gaps.length > 0 && (
        <div className="mt-4 rounded-xl border border-orange-100 bg-orange-50/60 p-3">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-orange-700">
            Mejoras recomendadas · de mayor a menor impacto
          </p>
          <ol className="space-y-2">
            {gaps.map((d, i) => (
              <li key={d.label} className="flex gap-2">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-orange-200 text-[9px] font-bold text-orange-700">
                  {i + 1}
                </span>
                <div>
                  <p className="text-[10px] font-semibold text-orange-800">{d.label} · {d.score}%</p>
                  <p className="text-[10px] text-orange-700">{d.action}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      <p className="mt-3 text-[10px] text-fbc-gray">
        {isAi
          ? 'Análisis generado por IA basado en la identidad completa de tu marca.'
          : 'Análisis heurístico basado en los datos de tu marca. Añade ANTHROPIC_API_KEY para análisis con IA.'}
      </p>
    </div>
  );
}
