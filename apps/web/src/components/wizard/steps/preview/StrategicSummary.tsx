'use client';

interface Props {
  brandName:    string;
  industry?:    string;
  personality?: string[];
  voiceProfile?: string;
  stylePreset?:  string;
  tagline?:     string;
  propuestaDeValor?: string;
}

function buildSummary(props: Props): string[] {
  const {
    brandName,
    industry = 'su sector',
    personality = [],
    voiceProfile = 'directa',
    stylePreset = 'moderna',
    tagline = '',
    propuestaDeValor = '',
  } = props;

  const p1 = `${brandName} es una marca ${stylePreset} diseñada para ${industry.toLowerCase()}, con una identidad visual que combina coherencia y carácter propio. ${
    tagline ? `Su tagline "${tagline}" captura de forma concisa la propuesta de valor.` : 'Su identidad visual refleja los valores fundamentales del negocio.'
  }`;

  const p2 = personality.length > 0
    ? `La personalidad de marca está construida sobre atributos como ${personality.slice(0, 3).join(', ')}, lo que define cómo ${brandName} se percibe en cada punto de contacto con su audiencia.`
    : `La personalidad de marca define cómo ${brandName} se percibe en cada punto de contacto con su audiencia.`;

  const p3 = propuestaDeValor
    ? `La propuesta de valor — "${propuestaDeValor.slice(0, 120)}${propuestaDeValor.length > 120 ? '…' : ''}" — guía todas las decisiones creativas, desde el color hasta el tono de voz ${voiceProfile}.`
    : `Con un tono de voz ${voiceProfile}, ${brandName} comunica de forma consistente en todos los canales, desde redes sociales hasta presentaciones corporativas.`;

  return [p1, p2, p3];
}

export function StrategicSummary(props: Props) {
  const paragraphs = buildSummary(props);

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-5">
      <p className="mb-3 text-sm font-semibold text-fbc-dark">Resumen estratégico</p>
      <div className="space-y-3">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-xs leading-relaxed text-fbc-gray">{p}</p>
        ))}
      </div>
    </div>
  );
}
