'use client';

import { usePathname } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';

// ── Style meta ────────────────────────────────────────────────────────────────
const STYLE_META: Record<string, { label: string; desc: string }> = {
  minimal:   { label: 'Minimal',   desc: 'Clean · Spacious · Elegant' },
  bold:      { label: 'Bold',      desc: 'Strong · Expressive · Dynamic' },
  playful:   { label: 'Playful',   desc: 'Fun · Colourful · Approachable' },
  corporate: { label: 'Corporate', desc: 'Serious · Trustworthy · Refined' },
  tech:      { label: 'Tech',      desc: 'Modern · Geometric · Precise' },
  luxury:    { label: 'Luxury',    desc: 'Premium · Exclusive · Timeless' },
  organic:   { label: 'Organic',   desc: 'Natural · Warm · Sustainable' },
  retro:     { label: 'Retro',     desc: 'Nostalgic · Distinctive · Crafted' },
};

// ── Quality grade ─────────────────────────────────────────────────────────────
const TOTAL_STEPS = 8; // brief, style, colors, typography, logo, voice, tagline, guidelines

function computeGrade(done: number): { letter: string; color: string } {
  const pct = done / TOTAL_STEPS;
  if (pct >= 0.95) return { letter: 'A+', color: '#16a34a' };
  if (pct >= 0.75) return { letter: 'A',  color: '#22c55e' };
  if (pct >= 0.5)  return { letter: 'B',  color: '#f59e0b' };
  return { letter: 'C', color: '#ef4444' };
}

// ── Tiny SVG logo builder ─────────────────────────────────────────────────────
function buildTinyLogo(initials: string, shape: string, fill: string): string {
  const s = 40; const c = s / 2;
  let el: string;
  if (shape === 'circle') {
    el = `<circle cx="${c}" cy="${c}" r="${c - 2}" fill="${fill}"/>`;
  } else if (shape === 'square') {
    el = `<rect x="2" y="2" width="${s - 4}" height="${s - 4}" rx="6" fill="${fill}"/>`;
  } else {
    const r = c - 2;
    const pts = Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      return `${(c + r * Math.cos(a)).toFixed(1)},${(c + r * Math.sin(a)).toFixed(1)}`;
    }).join(' ');
    el = `<polygon points="${pts}" fill="${fill}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${s}">${el}<text x="${c}" y="${c}" text-anchor="middle" dominant-baseline="central" fill="white" font-family="Arial" font-size="14" font-weight="700">${initials}</text></svg>`;
}

// ── Voice axes summary ────────────────────────────────────────────────────────
interface VoiceAxes { formalCercano: number; racionalEmocional: number; conservadorAudaz: number; tecnicoSimple: number; }

function buildVoiceLine(axes: VoiceAxes): string {
  const parts: string[] = [];
  if (axes.formalCercano < 35)       parts.push('Formal');
  else if (axes.formalCercano > 65)  parts.push('Cercano');
  if (axes.racionalEmocional > 65)   parts.push('Emocional');
  else if (axes.racionalEmocional < 35) parts.push('Racional');
  if (axes.conservadorAudaz > 65)    parts.push('Audaz');
  if (axes.tecnicoSimple > 65)       parts.push('Simple');
  else if (axes.tecnicoSimple < 35)  parts.push('Técnico');
  return parts.length ? parts.join(' · ') : 'Balanceada';
}

// ── Step detection from pathname ──────────────────────────────────────────────
function useCurrentWizardStep(): string {
  const pathname = usePathname() ?? '';
  const match = pathname.match(/\/wizard\/([^/]+)/);
  return match?.[1] ?? '';
}

// ── Section wrapper ───────────────────────────────────────────────────────────
function Section({
  label,
  active,
  children,
}: {
  label: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-lg px-3 py-3 transition-colors ${
        active ? 'bg-fbc-violet/5 ring-1 ring-fbc-violet/20' : ''
      }`}
    >
      <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-fbc-gray">{label}</p>
      {children}
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
export function BrandPreviewPanel() {
  const { steps } = useWizardStore();
  const currentStep = useCurrentWizardStep();

  // ── Extract data from all steps ───────────────────────────────────────────
  const brief      = steps.brief?.data      as { name?: string; industry?: string; personality?: string[]; personalityChain?: string[]; propuestaDeValor?: string } | undefined;
  const style      = steps.style?.data      as { stylePreset?: string } | undefined;
  const colors     = steps.colors?.data     as { primaryHex?: string; palette?: Record<string, { hex: string }> } | undefined;
  const typography = steps.typography?.data as { headingFont?: string; bodyFont?: string } | undefined;
  const logo       = steps.logo?.data       as { shape?: string; logoUrl?: string } | undefined;
  const voice      = steps.voice?.data      as { axes?: VoiceAxes } | undefined;
  const tagline    = steps.tagline?.data    as { selectedTagline?: string } | undefined;

  // ── Derived values ────────────────────────────────────────────────────────
  const brandName   = brief?.name      ?? 'Tu Marca';
  const primaryHex  = colors?.primaryHex ?? '#5B5BD6';
  const headingFont = typography?.headingFont;
  const taglineText = tagline?.selectedTagline ?? '';
  const personality = brief?.personalityChain ?? brief?.personality ?? [];
  const styleMeta   = style?.stylePreset ? STYLE_META[style.stylePreset] : null;
  const voiceLine   = voice?.axes ? buildVoiceLine(voice.axes) : null;

  const swatches: string[] = colors?.palette
    ? Object.values(colors.palette).slice(0, 5).map((t) => t.hex)
    : [primaryHex];

  // Quality score
  const COUNTED_KEYS = ['brief', 'style', 'colors', 'typography', 'logo', 'voice', 'tagline', 'guidelines'] as const;
  const completedCount = COUNTED_KEYS.filter((k) => steps[k]?.completed).length;
  const grade = computeGrade(completedCount);
  const progressPct = Math.round((completedCount / TOTAL_STEPS) * 100);

  // Logo preview
  const initials = brandName.trim().split(/\s+/).reduce((acc, w, i, arr) =>
    i === 0 || i === arr.length - 1 ? acc + w[0]!.toUpperCase() : acc, '').slice(0, 2) || 'FG';
  const logoSvg = buildTinyLogo(initials, logo?.shape ?? 'circle', primaryHex);

  const hasAnyData = !!(brief?.name || colors?.primaryHex || style?.stylePreset);

  return (
    <aside className="flex h-full w-80 flex-col border-l border-gray-100 bg-white">
      {/* Header */}
      <div className="border-b border-gray-100 px-5 py-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-fbc-gray">
          Preview en vivo
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        {!hasAnyData ? (
          <p className="mt-10 px-5 text-center text-xs text-fbc-gray">
            Completa los pasos y verás tu marca tomar forma aquí.
          </p>
        ) : (
          <div className="space-y-1 px-3 py-4">

            {/* ── Brand cover card ──────────────────────────────────── */}
            <div className="overflow-hidden rounded-xl border border-gray-100 shadow-sm">
              <div
                className="relative flex min-h-20 items-end px-4 pb-4 pt-10"
                style={{ backgroundColor: primaryHex }}
              >
                {/* Logo */}
                <div
                  className="absolute left-4 top-3 h-8 w-8 overflow-hidden rounded-lg"
                  dangerouslySetInnerHTML={{
                    __html: logo?.logoUrl
                      ? `<img src="${logo.logoUrl}" style="width:100%;height:100%;object-fit:cover;"/>`
                      : logoSvg,
                  }}
                />
                <div>
                  <h3
                    className="text-base font-bold leading-tight text-white"
                    style={{ fontFamily: headingFont ? `'${headingFont}', sans-serif` : 'inherit' }}
                  >
                    {brandName}
                  </h3>
                  {taglineText && (
                    <p className="mt-0.5 text-[11px] text-white/75 leading-tight">{taglineText}</p>
                  )}
                </div>
              </div>
              {/* Palette strip */}
              <div className="flex h-1.5">
                {swatches.map((hex, i) => (
                  <div key={i} className="flex-1" style={{ backgroundColor: hex }} />
                ))}
              </div>
            </div>

            {/* ── Quality score ──────────────────────────────────────── */}
            <Section label="Calidad de marca" active={currentStep === 'preview'}>
              <div className="flex items-center gap-3">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-extrabold text-white"
                  style={{ backgroundColor: grade.color }}
                >
                  {grade.letter}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-fbc-gray">{completedCount}/{TOTAL_STEPS} pasos</span>
                    <span className="font-semibold text-fbc-dark">{progressPct}%</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${progressPct}%`, backgroundColor: grade.color }}
                    />
                  </div>
                </div>
              </div>
            </Section>

            {/* ── Industry ───────────────────────────────────────────── */}
            {brief?.industry && (
              <Section label="Industria" active={currentStep === 'brief'}>
                <span className="inline-block rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-medium text-fbc-dark">
                  {brief.industry}
                </span>
              </Section>
            )}

            {/* ── Tagline ────────────────────────────────────────────── */}
            {taglineText && (
              <Section label="Tagline" active={currentStep === 'tagline'}>
                <p className="text-xs font-semibold italic text-fbc-dark">&ldquo;{taglineText}&rdquo;</p>
              </Section>
            )}

            {/* ── Estilo ─────────────────────────────────────────────── */}
            {styleMeta && (
              <Section label="Estilo" active={currentStep === 'style'}>
                <p className="text-sm font-semibold text-fbc-dark">{styleMeta.label}</p>
                <p className="text-[11px] text-fbc-gray">{styleMeta.desc}</p>
              </Section>
            )}

            {/* ── Paleta ─────────────────────────────────────────────── */}
            <Section label="Paleta de colores" active={currentStep === 'colors'}>
              <div className="flex gap-1.5">
                {swatches.map((hex, i) => (
                  <div key={i} className="h-7 flex-1 rounded-md shadow-sm" style={{ backgroundColor: hex }} title={hex} />
                ))}
              </div>
              <p className="mt-1 text-[10px] text-fbc-gray">{primaryHex.toUpperCase()}</p>
            </Section>

            {/* ── Tipografía ─────────────────────────────────────────── */}
            {typography?.headingFont && (
              <Section label="Tipografía" active={currentStep === 'typography'}>
                <p
                  className="text-sm font-bold text-fbc-dark"
                  style={{ fontFamily: `'${typography.headingFont}', sans-serif` }}
                >
                  {brandName}
                </p>
                <p className="text-[11px] text-fbc-gray">
                  {typography.headingFont}{typography.bodyFont && ` · ${typography.bodyFont}`}
                </p>
              </Section>
            )}

            {/* ── Voz ────────────────────────────────────────────────── */}
            {voiceLine && (
              <Section label="Tono de voz" active={currentStep === 'voice'}>
                <p className="text-xs font-medium text-fbc-dark">{voiceLine}</p>
                {voice?.axes && (
                  <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
                    {[
                      { label: 'F↔C', value: voice.axes.formalCercano },
                      { label: 'R↔E', value: voice.axes.racionalEmocional },
                      { label: 'C↔A', value: voice.axes.conservadorAudaz },
                      { label: 'T↔S', value: voice.axes.tecnicoSimple },
                    ].map(({ label, value }) => (
                      <div key={label}>
                        <div className="mb-0.5 flex items-center justify-between text-[9px] text-fbc-gray">
                          <span>{label}</span>
                          <span>{value}</span>
                        </div>
                        <div className="h-1 overflow-hidden rounded-full bg-gray-100">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${value}%`, backgroundColor: primaryHex }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Section>
            )}

            {/* ── Personalidad ───────────────────────────────────────── */}
            {personality.length > 0 && (
              <Section label="Personalidad" active={currentStep === 'brief'}>
                <div className="flex flex-wrap gap-1">
                  {personality.slice(0, 5).map((adj) => (
                    <span
                      key={adj}
                      className="rounded-full border px-2 py-0.5 text-[10px] font-medium"
                      style={{ borderColor: primaryHex, color: primaryHex }}
                    >
                      {adj}
                    </span>
                  ))}
                </div>
              </Section>
            )}

            {/* ── Propuesta de valor ─────────────────────────────────── */}
            {brief?.propuestaDeValor && (
              <Section label="Propuesta de valor" active={currentStep === 'brief'}>
                <p className="text-[11px] leading-relaxed text-fbc-gray line-clamp-3">
                  {brief.propuestaDeValor}
                </p>
              </Section>
            )}

          </div>
        )}
      </div>
    </aside>
  );
}
