'use client';

interface Props {
  brandName: string;
  tagline?: string;
  primaryColor: string;
  headingFont: string;
  bodyFont: string;
  headingStyle: React.CSSProperties;
  bodyStyle: React.CSSProperties;
  buttonStyle: 'rounded' | 'square' | 'pill';
  spacingBehavior: 'compact' | 'balanced' | 'spacious';
}

const BUTTON_RADIUS: Record<Props['buttonStyle'], string> = {
  rounded: 'rounded-lg',
  square:  'rounded-none',
  pill:    'rounded-full',
};

const SPACING_PAD: Record<Props['spacingBehavior'], string> = {
  compact:   'p-4',
  balanced:  'p-6',
  spacious:  'p-8',
};

// FBC-505: line-height maps to spacingBehavior
const LINE_HEIGHT: Record<Props['spacingBehavior'], React.CSSProperties> = {
  compact:   { lineHeight: '1.3' },
  balanced:  { lineHeight: '1.6' },
  spacious:  { lineHeight: '2.0' },
};

export function BrandCardPreview({
  brandName,
  tagline,
  primaryColor,
  headingStyle,
  bodyStyle,
  buttonStyle,
  spacingBehavior,
}: Props) {
  const btnRadius  = BUTTON_RADIUS[buttonStyle];
  const cardPad    = SPACING_PAD[spacingBehavior];
  const lineHeight = LINE_HEIGHT[spacingBehavior];

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-md">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2" style={{ backgroundColor: primaryColor }}>
        <span className="text-[11px] font-bold uppercase tracking-widest text-white/80">
          Vista previa
        </span>
        <div className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-white/40" />
          <span className="h-2 w-2 rounded-full bg-white/40" />
          <span className="h-2 w-2 rounded-full bg-white/40" />
        </div>
      </div>

      {/* Card body */}
      <div className={`bg-white ${cardPad}`}>
        {/* Logotype placeholder */}
        <div className="mb-4 flex items-center gap-2">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold text-white"
            style={{ backgroundColor: primaryColor }}
          >
            {brandName.charAt(0).toUpperCase()}
          </div>
          <span
            className="text-lg font-bold text-gray-900"
            style={headingStyle}
          >
            {brandName}
          </span>
        </div>

        {/* Hero copy */}
        <h3
          className="mb-2 text-2xl font-bold text-gray-900"
          style={{ ...headingStyle, ...lineHeight }}
        >
          {tagline ?? 'Tu propuesta de valor en acción'}
        </h3>
        <p
          className="mb-4 text-sm text-gray-500"
          style={{ ...bodyStyle, ...lineHeight }}
        >
          La tipografía habla antes de que el usuario lea una sola palabra. Esta combinación refleja la personalidad de tu marca en cada pantalla.
        </p>

        {/* CTA button */}
        <button
          type="button"
          className={`px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 ${btnRadius}`}
          style={{ backgroundColor: primaryColor }}
        >
          Empezar ahora
        </button>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-100 bg-gray-50 px-4 py-2">
        <p className="text-[10px] text-gray-400" style={bodyStyle}>
          © 2025 {brandName} · Todos los derechos reservados
        </p>
      </div>
    </div>
  );
}
