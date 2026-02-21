'use client';

import { useWizardStore } from '@/store/wizard';

const STYLE_META: Record<string, { label: string; desc: string }> = {
  minimal:   { label: 'Minimal',   desc: 'Clean · Spacious · Elegant' },
  bold:      { label: 'Bold',      desc: 'Strong · Expressive · Dynamic' },
  playful:   { label: 'Playful',   desc: 'Fun · Colourful · Approachable' },
  corporate: { label: 'Corporate', desc: 'Serious · Trustworthy · Refined' },
  tech:      { label: 'Tech',      desc: 'Modern · Geometric · Precise' },
};

export function BrandPreviewPanel() {
  const { steps } = useWizardStore();

  const brief = steps.brief?.data as { name?: string; industry?: string; personality?: string[] } | null ?? null;
  const style = steps.style?.data as { stylePreset?: string } | null ?? null;
  const colors = steps.colors?.data as { primaryHex?: string; palette?: Record<string, { hex: string }> } | null ?? null;
  const typography = steps.typography?.data as { headingFont?: string; bodyFont?: string } | null ?? null;

  const brandName = brief?.name || 'Tu Marca';
  const primaryHex = colors?.primaryHex || '#FF3C5F';
  const styleMeta = style?.stylePreset ? STYLE_META[style.stylePreset] : null;
  const swatches: string[] = colors?.palette
    ? Object.values(colors.palette).slice(0, 5).map((t) => t.hex)
    : [primaryHex];

  return (
    <aside className="flex h-full w-80 flex-col border-l border-gray-100 bg-white">
      <div className="border-b border-gray-100 px-5 py-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-fbc-gray">
          Preview en vivo
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5">
        <div className="overflow-hidden rounded-xl border border-gray-100 shadow-sm">
          {/* Cover */}
          <div
            className="flex h-28 items-center justify-center px-4 text-center"
            style={{ backgroundColor: primaryHex }}
          >
            <span
              className="text-xl font-bold text-white"
              style={{ fontFamily: typography?.headingFont ? `'${typography.headingFont}', sans-serif` : 'inherit' }}
            >
              {brandName}
            </span>
          </div>

          <div className="space-y-4 bg-white p-4">
            {brief?.industry && (
              <span className="inline-block rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-fbc-gray">
                {brief.industry}
              </span>
            )}

            {styleMeta && (
              <div>
                <p className="text-[10px] uppercase tracking-wider text-fbc-gray">Estilo</p>
                <p className="text-sm font-semibold text-fbc-dark">{styleMeta.label}</p>
                <p className="text-[11px] text-fbc-gray">{styleMeta.desc}</p>
              </div>
            )}

            <div>
              <p className="mb-2 text-[10px] uppercase tracking-wider text-fbc-gray">Paleta</p>
              <div className="flex gap-1.5">
                {swatches.map((hex, i) => (
                  <div key={i} className="h-8 flex-1 rounded-md shadow-sm" style={{ backgroundColor: hex }} title={hex} />
                ))}
              </div>
              <p className="mt-1 text-[10px] text-fbc-gray">{primaryHex.toUpperCase()}</p>
            </div>

            {typography?.headingFont && (
              <div>
                <p className="mb-1 text-[10px] uppercase tracking-wider text-fbc-gray">Tipografía</p>
                <p className="text-base font-bold text-fbc-dark" style={{ fontFamily: `'${typography.headingFont}', sans-serif` }}>
                  {brandName}
                </p>
                <p className="text-xs text-fbc-gray" style={{ fontFamily: `'${typography.bodyFont}', sans-serif` }}>
                  {typography.headingFont} · {typography.bodyFont}
                </p>
              </div>
            )}

            {brief?.personality && brief.personality.length > 0 && (
              <div>
                <p className="mb-1.5 text-[10px] uppercase tracking-wider text-fbc-gray">Personalidad</p>
                <div className="flex flex-wrap gap-1">
                  {brief.personality.map((adj) => (
                    <span key={adj} className="rounded-full border px-2 py-0.5 text-[11px] font-medium" style={{ borderColor: primaryHex, color: primaryHex }}>
                      {adj}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {!brief?.name && !colors?.primaryHex && !style?.stylePreset && (
          <p className="mt-6 text-center text-xs text-fbc-gray">
            Completa los pasos y verás tu marca tomar forma aquí.
          </p>
        )}
      </div>
    </aside>
  );
}
