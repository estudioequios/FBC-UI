'use client';

import type { LogoVariant } from '@fbc/types';

interface VariantConfig {
  key: LogoVariant;
  label: string;
  desc: string;
  bg: string;
}

const VARIANTS: VariantConfig[] = [
  { key: 'principal',    label: 'Principal',    desc: 'Versión completa a color',          bg: 'bg-white' },
  { key: 'logomark',     label: 'Logomark',     desc: 'Solo el ícono sin texto',           bg: 'bg-white' },
  { key: 'wordmark',     label: 'Wordmark',     desc: 'Solo el nombre de la marca',        bg: 'bg-white' },
  { key: 'icon-app',     label: 'App Icon',     desc: 'Para app stores · cuadrado',        bg: 'bg-gray-100' },
  { key: 'monochrome',   label: 'Monochroma',   desc: 'Un solo color para impresos',       bg: 'bg-white' },
  { key: 'social-media', label: 'Redes',        desc: 'Avatar optimizado 1:1',             bg: 'bg-gray-900' },
];

interface Props {
  variants: Partial<Record<LogoVariant, string>>;   // key → SVG string or dataUrl
  primaryColor: string;
  brandName: string;
  /** When true, the uploaded logo is predominantly light → use dark backgrounds. */
  logoIsLight?: boolean;
}

export function LogoVariantsGrid({ variants, primaryColor, brandName, logoIsLight }: Props) {
  return (
    <div>
      <p className="mb-3 text-sm font-medium text-fbc-dark">6 variantes automáticas</p>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {VARIANTS.map((v) => {
          const svg = variants[v.key];
          // For principal/logomark variants with an uploaded logo, adapt bg to logo brightness
          const adaptedBg =
            logoIsLight !== undefined && (v.key === 'principal' || v.key === 'logomark')
              ? logoIsLight ? 'bg-gray-900' : 'bg-white'
              : v.bg;
          return (
            <div key={v.key} className="flex flex-col items-center">
              <div
                className={`flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border border-gray-100 ${adaptedBg}`}
              >
                {svg ? (
                  v.key === 'wordmark' ? (
                    /* Wordmark: text only */
                    <span
                      className="truncate px-1 text-center text-xs font-bold"
                      style={{ color: primaryColor }}
                    >
                      {brandName}
                    </span>
                  ) : svg.startsWith('data:') || svg.startsWith('http') ? (
                    /* Logo subido: renderizar como imagen */
                    <img
                      src={svg}
                      alt={v.label}
                      className="h-full w-full object-contain p-1"
                    />
                  ) : (
                    /* SVG generado: inyectar como markup */
                    <div
                      className="h-full w-full"
                      dangerouslySetInnerHTML={{ __html: svg }}
                    />
                  )
                ) : (
                  <span className="text-xs text-gray-300">—</span>
                )}
              </div>
              <p className="mt-1.5 text-center text-[10px] font-semibold text-fbc-dark">{v.label}</p>
              <p className="text-center text-[9px] text-fbc-gray">{v.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
