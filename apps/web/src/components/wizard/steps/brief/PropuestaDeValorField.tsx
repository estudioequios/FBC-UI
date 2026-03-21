'use client';

import { useState } from 'react';

const TEMPLATE = `"Ayudo a [Segmento muy específico] a lograr [Resultado deseado] mediante [Tu mecanismo único] sin tener que [Principal dolor o miedo]."`;

const EXAMPLE = `"Ayudo a dueños de talleres mecánicos a duplicar su agenda mensual mediante un sistema de reserva por WhatsApp, sin que tengan que gastar un dólar en anuncios de Facebook."`;

interface Props {
  value: string;
  onChange: (v: string) => void;
  error?: string;
  done?: boolean;
}

export function PropuestaDeValorField({ value, onChange, error, done }: Props) {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div>
      <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-fbc-dark">
        Propuesta de valor *
        {done && (
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-green-100 text-[9px] text-green-600">
            ✓
          </span>
        )}
        <span
          className="relative cursor-help"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-fbc-violet text-[10px] font-bold text-white">
            ?
          </span>
          {showTooltip && (
            <div className="absolute left-6 top-0 z-30 w-80 rounded-xl border border-gray-100 bg-white p-4 shadow-xl">
              <p className="mb-2 text-xs font-semibold text-fbc-dark">
                Usa esta plantilla:
              </p>
              <p className="text-xs text-fbc-gray leading-relaxed">
                {TEMPLATE}
              </p>
              <p className="mt-3 text-xs font-semibold text-fbc-dark">
                Ejemplo:
              </p>
              <p className="text-xs text-fbc-violet leading-relaxed">
                {EXAMPLE}
              </p>
            </div>
          )}
        </span>
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        maxLength={500}
        placeholder="Ayudo a [segmento] a lograr [resultado] mediante [mecanismo] sin tener que [dolor]…"
        className={`w-full resize-none rounded-lg border px-4 py-2.5 text-sm text-fbc-dark outline-none transition focus:ring-2 placeholder:text-gray-300 ${
          error
            ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
            : 'border-gray-200 focus:border-fbc-violet focus:ring-fbc-violet/20'
        }`}
      />
      <div className="mt-1 flex items-center justify-between">
        {error ? (
          <p className="text-xs text-red-500">{error}</p>
        ) : (
          <span />
        )}
        <span className="text-xs text-fbc-gray">{value.length}/500</span>
      </div>
    </div>
  );
}
