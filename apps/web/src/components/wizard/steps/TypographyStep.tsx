'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';
import type { TypographyStepData } from '@fbc/types';
import { BrandCardPreview } from './typography/BrandCardPreview';
import { SophisticationSlider } from './typography/SophisticationSlider';

// ── Curated font combinations ──────────────────────────────────────────────

const FONT_COMBOS = [
  {
    key: 'inter',
    label: 'Inter — Limpio y Moderno',
    heading: 'Inter',
    body: 'Inter',
    emoji: '⚡',
    description: 'El estándar de la industria SaaS. Legible, neutro y versátil para cualquier contexto digital.',
    tag: 'SaaS · Tech · Corporativo',
    sampleHeading: 'Construye el futuro hoy',
    sampleBody: 'Una plataforma diseñada para equipos que quieren mover rápido sin romper nada.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap',
    headingStyle: { fontFamily: "'Inter', sans-serif", fontWeight: 700 },
    bodyStyle: { fontFamily: "'Inter', sans-serif", fontWeight: 400 },
    matchPersonality: ['innovadora', 'tecnológica', 'profesional', 'moderna', 'eficiente'],
    matchIndustries:  ['tecnologia', 'saas', 'software', 'fintech', 'startup'],
    sophisticationRange: [40, 75] as [number, number],
  },
  {
    key: 'playfair-lato',
    label: 'Playfair Display + Lato',
    heading: 'Playfair Display',
    body: 'Lato',
    emoji: '✦',
    description: 'Elegancia editorial con cuerpo legible. Perfecto para marcas premium y luxury.',
    tag: 'Premium · Moda · Editorial',
    sampleHeading: 'La excelencia es un estilo de vida',
    sampleBody: 'Cada detalle importa cuando buscas lo extraordinario.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Lato:wght@400;600&display=swap',
    headingStyle: { fontFamily: "'Playfair Display', serif", fontWeight: 700 },
    bodyStyle: { fontFamily: "'Lato', sans-serif", fontWeight: 400 },
    matchPersonality: ['elegante', 'sofisticada', 'premium', 'exclusiva', 'refinada'],
    matchIndustries:  ['moda', 'lujo', 'joyeria', 'consultoria', 'inmobiliaria'],
    sophisticationRange: [70, 100] as [number, number],
  },
  {
    key: 'space-grotesk',
    label: 'Space Grotesk — Tech Futurista',
    heading: 'Space Grotesk',
    body: 'Space Grotesk',
    emoji: '◈',
    description: 'Geométrico y digital. La elección de startups de deep-tech, cripto y Web3.',
    tag: 'Tech · Web3 · Startup',
    sampleHeading: 'Protocolo de próxima generación',
    sampleBody: 'Infraestructura descentralizada para el ecosistema del mañana.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&display=swap',
    headingStyle: { fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 },
    bodyStyle: { fontFamily: "'Space Grotesk', sans-serif", fontWeight: 400 },
    matchPersonality: ['innovadora', 'disruptiva', 'tecnológica', 'audaz', 'futurista'],
    matchIndustries:  ['tecnologia', 'blockchain', 'gaming', 'ia', 'deeptech'],
    sophisticationRange: [50, 85] as [number, number],
  },
  {
    key: 'poppins',
    label: 'Poppins — Amigable y Accesible',
    heading: 'Poppins',
    body: 'Poppins',
    emoji: '◉',
    description: 'Redondo, cálido y cercano. Ideal para EdTech, salud, comunidades y apps consumer.',
    tag: 'EdTech · Salud · Comunidad',
    sampleHeading: 'Aprende a tu propio ritmo',
    sampleBody: 'Más de 10 000 personas ya transformaron sus habilidades con nosotros.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap',
    headingStyle: { fontFamily: "'Poppins', sans-serif", fontWeight: 700 },
    bodyStyle: { fontFamily: "'Poppins', sans-serif", fontWeight: 400 },
    matchPersonality: ['amigable', 'cercana', 'inclusiva', 'cálida', 'accesible'],
    matchIndustries:  ['educacion', 'salud', 'bienestar', 'comunidad', 'ongs'],
    sophisticationRange: [20, 55] as [number, number],
  },
  {
    key: 'fraunces-dm',
    label: 'Fraunces + DM Sans',
    heading: 'Fraunces',
    body: 'DM Sans',
    emoji: '❋',
    description: 'Carácter literario con frescura moderna. Para marcas con personalidad y storytelling fuerte.',
    tag: 'Agencia · Contenido · Creativa',
    sampleHeading: 'Las historias que importan',
    sampleBody: 'Creamos narrativas que conectan marcas con audiencias que las aman de verdad.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&family=DM+Sans:wght@400;500&display=swap',
    headingStyle: { fontFamily: "'Fraunces', serif", fontWeight: 700 },
    bodyStyle: { fontFamily: "'DM Sans', sans-serif", fontWeight: 400 },
    matchPersonality: ['creativa', 'auténtica', 'storytelling', 'cultural', 'artística'],
    matchIndustries:  ['agencia', 'medios', 'editorial', 'cultura', 'diseno'],
    sophisticationRange: [55, 85] as [number, number],
  },
  {
    key: 'dm-serif',
    label: 'DM Serif Display + DM Sans',
    heading: 'DM Serif Display',
    body: 'DM Sans',
    emoji: '◆',
    description: 'Autoridad institucional con legibilidad digital. Para fintech, legal y consultoría.',
    tag: 'Fintech · Legal · Consultoría',
    sampleHeading: 'Tu patrimonio, protegido',
    sampleBody: 'Asesoría financiera personalizada respaldada por 20 años de experiencia.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500&display=swap',
    headingStyle: { fontFamily: "'DM Serif Display', serif", fontWeight: 400 },
    bodyStyle: { fontFamily: "'DM Sans', sans-serif", fontWeight: 400 },
    matchPersonality: ['confiable', 'profesional', 'institucional', 'seria', 'autoridad'],
    matchIndustries:  ['legal', 'finanzas', 'consultoria', 'seguros', 'banca'],
    sophisticationRange: [55, 80] as [number, number],
  },
  {
    key: 'crimson-nunito',
    label: 'Crimson Pro + Nunito',
    heading: 'Crimson Pro',
    body: 'Nunito',
    emoji: '❧',
    description: 'Clásico con alma moderna. Para wellness, coaching y marcas centradas en el ser humano.',
    tag: 'Wellness · Coaching · Human',
    sampleHeading: 'Cuida lo que realmente importa',
    sampleBody: 'Herramientas que se adaptan a ti, no al revés.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@600;700&family=Nunito:wght@400;600&display=swap',
    headingStyle: { fontFamily: "'Crimson Pro', serif", fontWeight: 700 },
    bodyStyle: { fontFamily: "'Nunito', sans-serif", fontWeight: 400 },
    matchPersonality: ['empática', 'humana', 'cálida', 'bienestar', 'cercana'],
    matchIndustries:  ['bienestar', 'coaching', 'psicologia', 'nutricion', 'yoga'],
    sophisticationRange: [30, 65] as [number, number],
  },
  {
    key: 'outfit',
    label: 'Outfit — Geométrico Limpio',
    heading: 'Outfit',
    body: 'Outfit',
    emoji: '▷',
    description: 'Geométrico, legible y sin pretensiones. Ideal para product-led SaaS moderno.',
    tag: 'SaaS · Product · Dev Tools',
    sampleHeading: 'Envía menos. Haz más.',
    sampleBody: 'Automatiza los flujos que frenan a tu equipo sin una sola línea de código.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap',
    headingStyle: { fontFamily: "'Outfit', sans-serif", fontWeight: 700 },
    bodyStyle: { fontFamily: "'Outfit', sans-serif", fontWeight: 400 },
    matchPersonality: ['eficiente', 'directa', 'moderna', 'práctica', 'funcional'],
    matchIndustries:  ['saas', 'productivity', 'devtools', 'automatizacion', 'b2b'],
    sophisticationRange: [35, 65] as [number, number],
  },
  {
    key: 'syne-manrope',
    label: 'Syne + Manrope',
    heading: 'Syne',
    body: 'Manrope',
    emoji: '◬',
    description: 'Experimental y editorial. Para agencias de diseño, estudios creativos y marcas de autor.',
    tag: 'Agencia · Diseño · Branding',
    sampleHeading: 'Diseñamos lo que nadie más ve',
    sampleBody: 'Identidad visual que convierte estrategia en forma y forma en negocio.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Manrope:wght@400;500&display=swap',
    headingStyle: { fontFamily: "'Syne', sans-serif", fontWeight: 800 },
    bodyStyle: { fontFamily: "'Manrope', sans-serif", fontWeight: 400 },
    matchPersonality: ['creativa', 'experimental', 'vanguardista', 'audaz', 'artística'],
    matchIndustries:  ['diseno', 'agencia', 'publicidad', 'branding', 'arte'],
    sophisticationRange: [60, 90] as [number, number],
  },
  {
    key: 'cormorant-jost',
    label: 'Cormorant Garamond + Jost',
    heading: 'Cormorant Garamond',
    body: 'Jost',
    emoji: '◈',
    description: 'Lujo destilado. Para marcas premium, alta moda, joyería y experiencias de élite.',
    tag: 'Lujo · Alta Moda · Premium',
    sampleHeading: 'El lujo no se explica. Se siente.',
    sampleBody: 'Cada pieza es una declaración de intenciones sobre quién eres.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Jost:wght@400;500&display=swap',
    headingStyle: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 },
    bodyStyle: { fontFamily: "'Jost', sans-serif", fontWeight: 400 },
    matchPersonality: ['exclusiva', 'premium', 'lujosa', 'refinada', 'sofisticada'],
    matchIndustries:  ['lujo', 'joyeria', 'alta-moda', 'perfumeria', 'hoteles'],
    sophisticationRange: [80, 100] as [number, number],
  },
  {
    key: 'ibm-plex',
    label: 'IBM Plex Sans — Ingeniería',
    heading: 'IBM Plex Sans',
    body: 'IBM Plex Sans',
    emoji: '⌗',
    description: 'Precisión de ingeniero. Para devtools, infraestructura, data y enterprise software.',
    tag: 'DevTools · Data · Enterprise',
    sampleHeading: 'Infraestructura que no falla',
    sampleBody: 'Monitoreo en tiempo real, alertas inteligentes y SLA del 99.9%.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;700&display=swap',
    headingStyle: { fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 700 },
    bodyStyle: { fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 400 },
    matchPersonality: ['técnica', 'precisa', 'confiable', 'enterprise', 'rigurosa'],
    matchIndustries:  ['enterprise', 'datos', 'infraestructura', 'seguridad', 'cloud'],
    sophisticationRange: [50, 75] as [number, number],
  },
  {
    key: 'plus-jakarta',
    label: 'Plus Jakarta Sans',
    heading: 'Plus Jakarta Sans',
    body: 'Plus Jakarta Sans',
    emoji: '◉',
    description: 'Amigable con carácter. Para marketplaces, consumer apps y comunidades digitales.',
    tag: 'Marketplace · App · Comunidad',
    sampleHeading: 'Donde los creadores se encuentran',
    sampleBody: 'Conecta con tu audiencia, monetiza tu trabajo y crece en comunidad.',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700&display=swap',
    headingStyle: { fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 },
    bodyStyle: { fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400 },
    matchPersonality: ['dinámica', 'social', 'accesible', 'jovial', 'inclusiva'],
    matchIndustries:  ['marketplace', 'ecommerce', 'comunidad', 'redes', 'creadores'],
    sophisticationRange: [25, 60] as [number, number],
  },
] as const;

type ComboKey = (typeof FONT_COMBOS)[number]['key'];

const UI_FONTS = [
  { key: 'same',        label: 'Igual que el texto',  desc: 'Coherente con tu marca' },
  { key: 'inter',       label: 'Inter',               desc: 'Muy legible en pantalla' },
  { key: 'geist',       label: 'Geist',               desc: 'Limpia y minimalista' },
  { key: 'system',      label: 'Fuente del sistema',  desc: 'La del dispositivo del usuario' },
  { key: 'dm-sans',     label: 'DM Sans',             desc: 'Neutral y moderna' },
  { key: 'manrope',     label: 'Manrope',             desc: 'Amigable y legible' },
] as const;

type UiFont = (typeof UI_FONTS)[number]['key'];

// ─── Scoring helper ────────────────────────────────────────────────────────

function scoreCombo(
  combo: (typeof FONT_COMBOS)[number],
  personality: string[],
  industry: string,
  sophistication: number,
): number {
  let score = 0;
  const industryLower = industry.toLowerCase();

  combo.matchIndustries.forEach((ind) => {
    if (industryLower.includes(ind) || ind.includes(industryLower)) score += 3;
  });

  personality.forEach((p) => {
    const pLower = p.toLowerCase();
    combo.matchPersonality.forEach((mp) => {
      if (pLower.includes(mp) || mp.includes(pLower)) score += 2;
    });
  });

  // Sophistication range match
  const [min, max] = combo.sophisticationRange;
  if (sophistication >= min && sophistication <= max) score += 2;

  return score;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function TypographyStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted, steps } = useWizardStore();

  const [selected,           setSelected]           = useState<ComboKey | null>(null);
  const [uiFont,             setUiFont]             = useState<UiFont>('same');
  const [buttonStyle,        setButtonStyle]        = useState<'rounded' | 'square' | 'pill'>('rounded');
  const [spacingBehavior,    setSpacingBehavior]    = useState<'compact' | 'balanced' | 'spacious'>('balanced');
  const [sophistication,     setSophistication]     = useState(50);
  const [showPreview,        setShowPreview]        = useState(false);
  const [saving,             setSaving]             = useState(false);
  const [error,              setError]              = useState('');
  const [saveError,          setSaveError]          = useState('');
  const [fontsLoaded,        setFontsLoaded]        = useState(false);

  // Read context from previous steps
  const briefData  = steps.brief?.data  as { name?: string; industry?: string; personalityChain?: string[]; personality?: string[]; propuestaDeValor?: string } | undefined;
  const colorsData = steps.colors?.data as { primaryHex?: string } | undefined;

  const brandName         = briefData?.name             ?? 'Tu Marca';
  const industry          = briefData?.industry         ?? '';
  const personality       = briefData?.personalityChain ?? briefData?.personality ?? [];
  const primaryColor      = colorsData?.primaryHex      ?? '#5B5BD6';
  const propuestaDeValor  = briefData?.propuestaDeValor;

  // Load Google Fonts once
  useEffect(() => {
    if (fontsLoaded) return;
    const urls = FONT_COMBOS.map((c) => c.googleUrl);
    const unique = [...new Set(urls)];
    unique.forEach((url) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = url;
      document.head.appendChild(link);
    });
    setFontsLoaded(true);
  }, [fontsLoaded]);

  // Restore saved selection
  useEffect(() => {
    loadStepData(brandId, 'typography').then((data) => {
      if (!data) return;
      const d = data as Partial<TypographyStepData>;
      if (d.combination)        setSelected(d.combination as ComboKey);
      if (d.uiFont)             setUiFont(d.uiFont as UiFont);
      if (d.buttonStyle)        setButtonStyle(d.buttonStyle);
      if (d.spacingBehavior)    setSpacingBehavior(d.spacingBehavior);
      if (d.sophisticationLevel !== undefined) setSophistication(d.sophisticationLevel);
    });
  }, [brandId]);

  // Sort combos by relevance score
  const sortedCombos = [...FONT_COMBOS]
    .map((c) => ({ combo: c, score: scoreCombo(c, personality, industry, sophistication) }))
    .sort((a, b) => b.score - a.score);

  const topScore     = sortedCombos[0]?.score ?? 0;
  const hasContext   = personality.length > 0 || industry.length > 0;
  const selectedCombo = FONT_COMBOS.find((c) => c.key === selected) ?? null;

  async function handleContinue(): Promise<boolean> {
    if (!selected) {
      setError('Elige una combinación tipográfica');
      return false;
    }
    setError('');
    setSaving(true);

    const combo = FONT_COMBOS.find((c) => c.key === selected)!;

    try {
      const data: TypographyStepData = {
        combination:        selected,
        headingFont:        combo.heading,
        bodyFont:           combo.body,
        uiFont:             uiFont === 'same' ? combo.body : uiFont,
        buttonStyle,
        spacingBehavior,
        sophisticationLevel: sophistication,
      };
      await saveStepData(brandId, 'typography', data);
      await advanceBrandStep(brandId, 'voice');
      setStepData('typography', data);
      markCompleted('typography');
      router.push(`/brand/${brandId}/wizard/voice`);
      return true;
    } catch {
      setSaving(false);
      setSaveError('No se pudo guardar. Comprueba tu conexión e inténtalo de nuevo.');
      return false;
    }
  }

  return (
    <>
      {/* Inject Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Playfair+Display:wght@700&family=Lato:wght@400;600&family=Space+Grotesk:wght@400;600;700&family=Poppins:wght@400;600;700&family=Fraunces:opsz,wght@9..144,700&family=DM+Sans:wght@400;500&family=DM+Serif+Display&display=swap');
      `}</style>

      <StepShell
        brandId={brandId}
        step="typography"
        stepNumber={5}
        title="Tipografía"
        description={
          hasContext
            ? `Para una marca ${personality.slice(0, 2).join(' y ') || industry || 'como la tuya'}, estas combinaciones funcionan mejor:`
            : 'La tipografía da voz a tu marca. Elige la combinación que mejor refleje tu personalidad.'
        }
        saving={saving}
        errorMsg={saveError}
        onContinue={handleContinue}
      >

        {/* ── Sophistication slider — at the top (FBC-502) ──────────────── */}
        <SophisticationSlider value={sophistication} onChange={setSophistication} />

        {/* ── Personality context badges ─────────────────────────────────── */}
        {personality.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {personality.slice(0, 5).map((p, i) => (
              <span
                key={i}
                className="rounded-full bg-fbc-violet/10 px-2.5 py-0.5 text-[11px] font-medium text-fbc-violet"
              >
                {p}
              </span>
            ))}
          </div>
        )}

        {/* ── Font combo cards ──────────────────────────────────────────── */}
        <div className="grid gap-3">
          {sortedCombos.map(({ combo, score }) => {
            const isSelected  = selected === combo.key;
            const isTopRec    = hasContext && score === topScore && topScore > 0;

            return (
              <button
                key={combo.key}
                type="button"
                onClick={() => {
                  setSelected(combo.key);
                  setError('');
                  // FBC-504: update store on selection for live preview
                  setStepData('typography', {
                    combination:  combo.key,
                    headingFont:  combo.heading,
                    bodyFont:     combo.body,
                    sophisticationLevel: sophistication,
                  });
                }}
                className={`w-full rounded-xl border-2 p-5 text-left transition ${
                  isSelected
                    ? 'border-fbc-violet bg-fbc-violet/5 shadow-md'
                    : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  {/* Left: label + preview */}
                  <div className="flex-1 min-w-0">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="text-lg">{combo.emoji}</span>
                      <span className="text-sm font-semibold text-fbc-dark">{combo.label}</span>

                      {isTopRec && (
                        <span className="rounded-full bg-fbc-violet px-2 py-0.5 text-[10px] font-semibold text-white">
                          Recomendado para {brandName}
                        </span>
                      )}

                      <span className="ml-auto shrink-0 rounded-full bg-gray-100 px-2.5 py-0.5 text-[10px] font-medium text-fbc-gray">
                        {combo.tag}
                      </span>
                    </div>

                    {/* Typography preview */}
                    <div className="rounded-lg bg-gray-50 px-4 py-3">
                      <p className="text-xl leading-tight text-fbc-dark" style={combo.headingStyle}>
                        {combo.sampleHeading}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-fbc-gray" style={combo.bodyStyle}>
                        {propuestaDeValor ? propuestaDeValor.slice(0, 120) : combo.sampleBody}
                      </p>
                    </div>

                    {/* Font names + description */}
                    <div className="mt-3 flex items-start justify-between gap-3">
                      <p className="text-xs text-fbc-gray">{combo.description}</p>
                      <div className="shrink-0 text-right">
                        <p className="font-mono text-[10px] text-fbc-gray">
                          H: <span className="font-semibold text-fbc-dark">{combo.heading}</span>
                        </p>
                        <p className="font-mono text-[10px] text-fbc-gray">
                          B: <span className="font-semibold text-fbc-dark">{combo.body}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right: selected indicator */}
                  <div
                    className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                      isSelected
                        ? 'border-fbc-violet bg-fbc-violet text-white'
                        : 'border-gray-300'
                    }`}
                  >
                    {isSelected && (
                      <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* ── Tipografías para tu web ────────────────────────────────────── */}
        <div className="rounded-xl border border-gray-100 bg-white p-4">
          <p className="mb-1 text-sm font-medium text-fbc-dark">Tipografías para tu web</p>
          <p className="mb-3 text-xs text-fbc-gray">Letra que se usará en botones, formularios y textos pequeños de tu sitio.</p>
          <div className="grid grid-cols-3 gap-2">
            {UI_FONTS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setUiFont(f.key)}
                className={`flex flex-col items-start rounded-lg border px-3 py-2 text-left transition ${
                  uiFont === f.key
                    ? 'border-fbc-violet bg-fbc-violet/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <span className="text-xs font-semibold text-fbc-dark">{f.label}</span>
                <span className="text-[10px] text-fbc-gray">{f.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ── Button Style + Spacing ────────────────────────────────────── */}
        <div className="grid grid-cols-2 gap-4">
          {/* Button style */}
          <div className="rounded-xl border border-gray-100 bg-white p-4">
            <p className="mb-3 text-sm font-medium text-fbc-dark">Botones</p>
            <div className="flex gap-2">
              {(['rounded', 'square', 'pill'] as const).map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => setButtonStyle(style)}
                  className={`flex-1 py-2 text-xs font-medium transition ${
                    style === 'rounded' ? 'rounded-lg' : style === 'square' ? 'rounded-none' : 'rounded-full'
                  } border ${
                    buttonStyle === style
                      ? 'border-fbc-violet bg-fbc-violet text-white'
                      : 'border-gray-200 text-fbc-gray hover:border-gray-300'
                  }`}
                  style={buttonStyle === style ? { backgroundColor: primaryColor } : {}}
                >
                  {style === 'rounded' ? 'Rounded' : style === 'square' ? 'Square' : 'Pill'}
                </button>
              ))}
            </div>
          </div>

          {/* Spacing behavior — controls line-height (FBC-505) */}
          <div className="rounded-xl border border-gray-100 bg-white p-4">
            <p className="mb-1 text-sm font-medium text-fbc-dark">Interlineado del texto</p>
            <p className="mb-3 text-xs text-fbc-gray">Espacio entre líneas de texto.</p>
            <div className="flex gap-2">
              {(['compact', 'balanced', 'spacious'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSpacingBehavior(s)}
                  className={`flex-1 rounded-lg border py-2 text-xs font-medium transition ${
                    spacingBehavior === s
                      ? 'border-fbc-violet bg-fbc-violet/10 text-fbc-violet'
                      : 'border-gray-200 text-fbc-gray hover:border-gray-300'
                  }`}
                >
                  {s === 'compact' ? 'Ajustado' : s === 'balanced' ? 'Normal' : 'Aireado'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Brand card preview toggle ─────────────────────────────────── */}
        <div>
          <button
            type="button"
            onClick={() => setShowPreview(!showPreview)}
            className="text-xs font-medium text-fbc-violet hover:underline"
          >
            {showPreview ? '▾ Ocultar vista previa de marca' : '▸ Ver vista previa de marca'}
          </button>

          {showPreview && selectedCombo && (
            <div className="mt-4">
              <BrandCardPreview
                brandName={brandName}
                primaryColor={primaryColor}
                headingFont={selectedCombo.heading}
                bodyFont={selectedCombo.body}
                headingStyle={selectedCombo.headingStyle}
                bodyStyle={selectedCombo.bodyStyle}
                buttonStyle={buttonStyle}
                spacingBehavior={spacingBehavior}
              />
            </div>
          )}

          {showPreview && !selectedCombo && (
            <p className="mt-3 text-xs text-fbc-gray">
              Selecciona una combinación tipográfica para ver la vista previa.
            </p>
          )}
        </div>

        {/* ── Validation error ──────────────────────────────────────────── */}
        {error && <p className="text-xs text-red-500">{error}</p>}

        {/* ── Info note ─────────────────────────────────────────────────── */}
        <p className="text-[11px] text-fbc-gray">
          * Todas las tipografías son Google Fonts — código abierto y listas para usar en web, apps y documentos.
        </p>

      </StepShell>
    </>
  );
}
