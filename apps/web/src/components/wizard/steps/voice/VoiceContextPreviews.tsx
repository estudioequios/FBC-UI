'use client';

import { useState } from 'react';
import type { VoiceAxes } from '@fbc/types';

interface Props {
  axes:          VoiceAxes;
  brandName:     string;
  industry?:     string;
  primaryColor?: string;
}

type Channel = 'landing' | 'instagram' | 'email' | 'card';

const CHANNELS: { key: Channel; label: string; emoji: string }[] = [
  { key: 'landing',   label: 'Landing',   emoji: '🖥️' },
  { key: 'instagram', label: 'Instagram', emoji: '📸' },
  { key: 'email',     label: 'Email',     emoji: '✉️' },
  { key: 'card',      label: 'Tarjeta',   emoji: '💳' },
];

// Generate voice-aware copy snippets based on axes
function generateCopy(axes: VoiceAxes, brandName: string, channel: Channel, industry?: string): {
  headline: string;
  body:     string;
  cta:      string;
} {
  const isCercano   = axes.formalCercano     > 55;
  const isEmocional = axes.racionalEmocional > 55;
  const isAudaz     = axes.conservadorAudaz  > 55;
  const isSimple    = axes.tecnicoSimple      > 55;

  const industryCtx = industry ? ` en ${industry}` : '';

  if (channel === 'landing') {
    return {
      headline: isEmocional
        ? `${isAudaz ? 'Reinventa' : 'Transforma'} lo que es posible${industryCtx ? ` para ${isCercano ? 'tu' : 'su'} ${industry}` : ` para ${isCercano ? 'tu negocio' : 'su organización'}`}`
        : `${isSimple ? 'La solución más simple' : 'La plataforma más eficiente'} para ${isCercano ? 'tu equipo' : 'equipos de alto rendimiento'}${industryCtx}`,
      body: isEmocional
        ? `${brandName} ${isCercano ? 'está aquí para' : 'existe para'} que ${isCercano ? 'puedas' : 'pueda'} hacer lo que mejor ${isCercano ? 'sabes hacer' : 'sabe hacer'}.`
        : `${isSimple ? 'Sin configuración compleja.' : 'Arquitectura optimizada.'} ${isAudaz ? 'Resultados desde el día uno.' : 'Implementación gradual y segura.'}`,
      cta: isEmocional
        ? (isAudaz ? 'Empieza ahora' : (isCercano ? 'Comienza hoy' : 'Comenzar'))
        : (isSimple ? 'Ver demo' : 'Solicitar acceso'),
    };
  }

  if (channel === 'instagram') {
    return {
      headline: isEmocional
        ? (isAudaz ? '¿Y si esto cambia todo? 🔥' : '✨ Algo nuevo está llegando')
        : (isSimple ? '📊 Un número que lo dice todo' : '🔬 Datos que transforman decisiones'),
      body: isCercano
        ? `En ${brandName} creemos que ${isEmocional ? 'cada día es una oportunidad.' : 'los resultados hablan por sí solos.'} ${isAudaz ? '#NuevoCapítulo' : '#Crecimiento'}`
        : `${brandName} presenta ${isEmocional ? 'una nueva perspectiva' : 'nueva investigación'} sobre el futuro de tu industria. Enlace en bio.`,
      cta: isAudaz ? '¡Únete al cambio!' : 'Descúbrelo →',
    };
  }

  if (channel === 'email') {
    const greeting = isCercano ? 'Hola [Nombre],' : 'Estimado/a [Nombre]:';
    return {
      headline: greeting,
      body: isEmocional
        ? `Queríamos ${isCercano ? 'contarte algo' : 'compartir con usted'} que nos emociona mucho: ${brandName} ${isAudaz ? 'está cambiando las reglas del juego' : 'está creciendo'}. ${isCercano ? 'Y tú eres parte de esto.' : 'Usted es parte de este crecimiento.'}`
        : `A continuación, ${isSimple ? 'el resumen del mes' : 'el informe de rendimiento correspondiente al período'}. ${isSimple ? 'Puntos clave:' : 'Métricas principales:'}`,
      cta: isEmocional ? (isCercano ? 'Cuéntame más' : 'Ver más') : 'Ver informe completo',
    };
  }

  // card
  return {
    headline: brandName,
    body: isEmocional
      ? (isCercano ? 'Aquí para cuando nos necesites.' : 'Al servicio de su visión.')
      : (isSimple ? 'Soluciones que funcionan.' : 'Excelencia en cada detalle.'),
    cta: '',
  };
}

export function VoiceContextPreviews({ axes, brandName, industry, primaryColor = '#5B5BD6' }: Props) {
  const [active, setActive] = useState<Channel>('landing');
  const copy = generateCopy(axes, brandName, active, industry);

  return (
    <div className="rounded-xl border border-gray-100 bg-white overflow-hidden">
      <div className="border-b border-gray-100 px-4 py-3">
        <p className="text-sm font-semibold text-fbc-dark">
          ¿Cómo suena esta voz en cada canal?
        </p>
      </div>

      {/* Channel tabs */}
      <div className="flex border-b border-gray-100">
        {CHANNELS.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setActive(c.key)}
            className={`flex-1 py-2 text-[11px] font-medium transition ${
              active === c.key
                ? 'border-b-2 border-fbc-violet text-fbc-violet'
                : 'text-fbc-gray hover:text-fbc-dark'
            }`}
          >
            <span className="mr-1">{c.emoji}</span>
            {c.label}
          </button>
        ))}
      </div>

      {/* Copy preview */}
      <div className="p-4 space-y-2">
        {active === 'card' ? (
          /* Business card layout */
          <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50 p-4">
            <div>
              <p className="text-base font-bold text-fbc-dark">{copy.headline}</p>
              <p className="text-xs text-fbc-gray">{copy.body}</p>
            </div>
            <div className="text-right text-[10px] text-fbc-gray">
              <p className="font-medium">nombre@{brandName.toLowerCase().replace(/\s+/, '')}.com</p>
              <p>+34 600 000 000</p>
            </div>
          </div>
        ) : (
          <>
            <p className="text-sm font-bold text-fbc-dark">{copy.headline}</p>
            <p className="text-xs leading-relaxed text-fbc-gray">{copy.body}</p>
            {copy.cta && (
              <span
                className="inline-block rounded-lg px-3 py-1.5 text-xs font-semibold text-white"
                style={{ backgroundColor: primaryColor }}
              >
                {copy.cta}
              </span>
            )}
          </>
        )}
        <p className="text-[10px] italic text-fbc-gray/70">
          Texto generado automáticamente según tus ejes de voz.
        </p>
      </div>
    </div>
  );
}
