'use client';

import type { LogoVariant } from '@fbc/types';

interface VariantConfig {
  key: LogoVariant;
  label: string;
  desc: string;
  bg: string;
  filter?: string;
}

const VARIANTS: VariantConfig[] = [
  { key: 'principal',    label: 'Principal',     desc: 'Logo completo a color',          bg: 'bg-white' },
  { key: 'isotipo',      label: 'Isotipo',        desc: 'Solo el ícono, sin texto',       bg: 'bg-white' },
  { key: 'monochrome',   label: 'Monocroma',      desc: 'Logo full negro sobre blanco',   bg: 'bg-white',      filter: 'grayscale(1)' },
  { key: 'social-media', label: 'Redes sociales', desc: 'Isotipo sobre fondo',            bg: 'bg-white' },
  { key: 'dark-bg',      label: 'Fondo oscuro',   desc: 'Logo blanco sobre fondo oscuro', bg: 'bg-[#1A1A2E]',  filter: 'brightness(0) invert(1)' },
];

interface Props {
  logoUrl: string;        // Zona A — siempre presente
  isotopoUrl?: string;    // Zona B — opcional
  primaryColor: string;
  brandName: string;
  isLightLogo?: boolean;
}

export function LogoVariantsGrid({ logoUrl, isotopoUrl, primaryColor, brandName, isLightLogo }: Props) {
  // Build variant srcs internally using CSS filters — no SVG generation needed
  const variantSrcs: Partial<Record<LogoVariant, string>> = {
    principal:      logoUrl,
    isotipo:        isotopoUrl ?? logoUrl,
    monochrome:     logoUrl,
    'social-media': isotopoUrl ?? logoUrl,
    'dark-bg':      logoUrl,
  };

  return (
    <div>
      <p className="mb-3 text-sm font-medium text-fbc-dark">5 variantes automáticas</p>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
        {VARIANTS.map((v) => {
          const src = variantSrcs[v.key];
          const adaptedBg =
            isLightLogo !== undefined && (v.key === 'principal' || v.key === 'isotipo')
              ? isLightLogo ? 'bg-gray-900' : 'bg-white'
              : v.bg;
          return (
            <div key={v.key} className="flex flex-col items-center">
              <div
                className={`flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border border-gray-100 ${adaptedBg}`}
              >
                {src ? (
                  <img
                    src={src}
                    alt={v.label}
                    className="h-full w-full object-contain p-1"
                    style={v.filter ? { filter: v.filter } : undefined}
                  />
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
