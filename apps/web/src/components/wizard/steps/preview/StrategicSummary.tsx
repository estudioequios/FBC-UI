'use client';

import { useState, useEffect } from 'react';

interface Props {
  brandName:        string;
  industry?:        string;
  personality?:     string[];
  voiceProfile?:    string;
  stylePreset?:     string;
  tagline?:         string;
  propuestaDeValor?: string;
  publicoObjetivo?: string;
  headingFont?:     string;
  primaryHex?:      string;
}

// ── Local fallback generator ──────────────────────────────────────────────────

const STYLE_DESCRIPTIONS: Record<string, string> = {
  minimal:       'minimalista y funcional',
  bold:          'audaz y de alto impacto visual',
  luxury:        'premium y de alta distinción',
  playful:       'juguetona y llena de energía',
  corporate:     'corporativa y estructurada',
  editorial:     'editorial y narrativa',
  'tech-dark':   'tecnológica y sofisticada',
};

const VOICE_DESCRIPTIONS: Record<string, string> = {
  direct:        'directa y sin rodeos',
  inspirational: 'inspiracional y aspiracional',
  technical:     'técnica y basada en evidencia',
  friendly:      'cercana y empática',
  playful:       'juguetona y memorable',
  luxury:        'elegante y selecta',
};

function buildLocalParagraphs(props: Props): string[] {
  const {
    brandName,
    industry         = 'su sector',
    personality      = [],
    voiceProfile     = 'direct',
    stylePreset      = 'minimal',
    tagline          = '',
    propuestaDeValor = '',
  } = props;

  const styleDesc = STYLE_DESCRIPTIONS[stylePreset] ?? stylePreset;
  const voiceDesc = VOICE_DESCRIPTIONS[voiceProfile] ?? voiceProfile;
  const topPersonality = personality.slice(0, 3);

  const p1 = `${brandName} es una marca ${styleDesc} orientada a ${industry.toLowerCase()}. ${
    tagline
      ? `Su tagline — "${tagline}" — condensa la esencia de la propuesta y actúa como ancla comunicacional en todos los soportes.`
      : 'Su identidad visual está diseñada para proyectar coherencia y carácter propio en cada punto de contacto.'
  }`;

  const p2 = topPersonality.length > 0
    ? `La personalidad de ${brandName} gravita en torno a atributos como ${topPersonality.join(', ')}${personality.length > 3 ? ` y ${personality.length - 3} más` : ''}. Esta base define las decisiones de diseño, desde la paleta de colores hasta la elección tipográfica, creando una identidad internamente consistente.`
    : `La identidad de ${brandName} está construida para proyectar coherencia visual y narrativa en cada interacción con su audiencia.`;

  const p3 = propuestaDeValor
    ? `La propuesta de valor — "${propuestaDeValor.slice(0, 130)}${propuestaDeValor.length > 130 ? '…' : ''}" — es el hilo conductor de todas las decisiones creativas. El tono de comunicación ${voiceDesc} refuerza esta propuesta en cada canal, desde contenido orgánico en redes hasta materiales de venta.`
    : `Con un tono de voz ${voiceDesc}, ${brandName} comunica de forma consistente en todos los canales, manteniendo la coherencia que construye reconocimiento de marca a largo plazo.`;

  return [p1, p2, p3];
}

// ── Component ─────────────────────────────────────────────────────────────────

export function StrategicSummary(props: Props) {
  const { brandName, industry, personality, voiceProfile, stylePreset, tagline, propuestaDeValor, publicoObjetivo, headingFont, primaryHex } = props;

  const [paragraphs, setParagraphs] = useState<string[]>(() => buildLocalParagraphs(props));
  const [isAi,       setIsAi]       = useState(false);
  const [loading,    setLoading]    = useState(false);

  useEffect(() => {
    // Reset to local when props change (e.g. step re-visited)
    setParagraphs(buildLocalParagraphs(props));
    setIsAi(false);

    setLoading(true);
    fetch('/api/ai/brand-summary', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        brandName, industry, personality, stylePreset, primaryHex,
        headingFont, voiceProfile, tagline, propuestaDeValor, publicoObjetivo,
      }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (!data.fallback && data.paragraphs?.length >= 3) {
          setParagraphs(data.paragraphs.map((p: { text: string }) => p.text));
          setIsAi(true);
        }
      })
      .catch(() => {/* keep local fallback */})
      .finally(() => setLoading(false));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brandName]);

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-5">
      <div className="mb-3 flex items-center gap-2">
        <p className="text-sm font-semibold text-fbc-dark">Resumen estratégico</p>
        {loading ? (
          <span className="flex items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5 text-[9px] font-semibold text-fbc-gray">
            <span className="inline-block h-2 w-2 animate-spin rounded-full border border-current border-t-transparent" />
            Generando con IA…
          </span>
        ) : (
          <span className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${isAi ? 'bg-fbc-violet/10 text-fbc-violet' : 'bg-gray-100 text-fbc-gray'}`}>
            {isAi ? 'Generado con IA' : 'Generado automáticamente'}
          </span>
        )}
      </div>
      <div className="space-y-3">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-xs leading-relaxed text-fbc-gray">{p}</p>
        ))}
      </div>
    </div>
  );
}
