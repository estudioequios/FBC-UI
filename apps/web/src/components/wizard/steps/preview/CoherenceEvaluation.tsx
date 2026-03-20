'use client';

interface DimensionScore {
  label:  string;
  score:  number;
  note:   string;
  color:  string;
}

interface Props {
  primaryColor:  string;
  style?:        string;
  voiceProfile?: string;
  personality?:  string[];
  headingFont?:  string;
  industry?:     string;
}

function buildDimensions(props: Props): DimensionScore[] {
  const { style = '', voiceProfile = '', personality = [], headingFont = '', industry = '' } = props;
  const dims: DimensionScore[] = [];

  // Color + Style coherence
  const colorStyleScore =
    (style === 'luxury' && personality.some((p) => /premium|exclusi/i.test(p))) ? 90 :
    (style === 'minimal' && voiceProfile === 'direct') ? 88 :
    (style === 'bold'    && voiceProfile === 'inspirational') ? 85 : 75;

  dims.push({
    label: 'Color + Estilo',
    score: colorStyleScore,
    note:  colorStyleScore >= 85 ? 'Excelente armonía entre paleta y estilo visual' : 'Combinación funcional, con margen de mejora',
    color: '#5B5BD6',
  });

  // Voice + Personality coherence
  const hasVoiceMatch = voiceProfile && personality.length > 0;
  const voiceScore = hasVoiceMatch ? 82 : 65;
  dims.push({
    label: 'Voz + Personalidad',
    score: voiceScore,
    note:  hasVoiceMatch ? 'Tu tono de voz está alineado con la personalidad' : 'Define más la personalidad para mejorar coherencia',
    color: '#F72585',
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
    label: 'Tipografía + Industria',
    score: typoScore,
    note:  typoScore >= 85 ? 'La tipografía encaja perfectamente con tu industria' : 'Tipografía funcional para el sector',
    color: '#2EC4B6',
  });

  return dims;
}

export function CoherenceEvaluation(props: Props) {
  const dims = buildDimensions(props);
  const avg  = Math.round(dims.reduce((a, d) => a + d.score, 0) / dims.length);

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-fbc-dark">Evaluación de coherencia</p>
        <span className="text-sm font-bold text-fbc-violet">{avg}% promedio</span>
      </div>

      <div className="space-y-3">
        {dims.map((d) => (
          <div key={d.label}>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs font-medium text-fbc-dark">{d.label}</span>
              <span className="text-xs font-bold text-fbc-dark">{d.score}%</span>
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
    </div>
  );
}
