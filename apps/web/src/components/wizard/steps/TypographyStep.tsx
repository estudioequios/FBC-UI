'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';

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
  },
] as const;

type ComboKey = (typeof FONT_COMBOS)[number]['key'];

// ─── Component ────────────────────────────────────────────────────────────────

export function TypographyStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted } = useWizardStore();
  const [selected, setSelected] = useState<ComboKey | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [fontsLoaded, setFontsLoaded] = useState(false);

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
      if (data?.combination) setSelected(data.combination as ComboKey);
    });
  }, [brandId]);

  async function handleContinue(): Promise<boolean> {
    if (!selected) {
      setError('Elige una combinación tipográfica');
      return false;
    }
    setError('');
    setSaving(true);

    const combo = FONT_COMBOS.find((c) => c.key === selected)!;

    try {
      await saveStepData(brandId, 'typography', {
        combination: selected,
        headingFont: combo.heading,
        bodyFont: combo.body,
      });
      await advanceBrandStep(brandId, 'logo');
      setStepData('typography', {
        combination: selected,
        headingFont: combo.heading,
        bodyFont: combo.body,
      });
      markCompleted('typography');
      router.push(`/brand/${brandId}/wizard/logo`);
      return true;
    } catch {
      setSaving(false);
      return false;
    }
  }

  return (
    <>
      {/* Inject Google Fonts via <style> for SSR-safe rendering */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Playfair+Display:wght@700&family=Lato:wght@400;600&family=Space+Grotesk:wght@400;600;700&family=Poppins:wght@400;600;700&family=Fraunces:opsz,wght@9..144,700&family=DM+Sans:wght@400;500&family=DM+Serif+Display&display=swap');
      `}</style>

      <StepShell
        brandId={brandId}
        step="typography"
        stepNumber={4}
        title="Tipografía"
        description="La tipografía da voz a tu marca. Elige la combinación que mejor refleje tu personalidad."
        saving={saving}
        onContinue={handleContinue}
      >
        {/* Font combo cards */}
        <div className="grid gap-3">
          {FONT_COMBOS.map((combo) => {
            const isSelected = selected === combo.key;
            return (
              <button
                key={combo.key}
                type="button"
                onClick={() => { setSelected(combo.key); setError(''); }}
                className={`w-full rounded-xl border-2 p-5 text-left transition ${
                  isSelected
                    ? 'border-fbc-coral bg-fbc-coral/5 shadow-md'
                    : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  {/* Left: label + preview */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-lg">{combo.emoji}</span>
                      <span className="text-sm font-semibold text-fbc-dark">{combo.label}</span>
                      <span className="ml-auto shrink-0 rounded-full bg-gray-100 px-2.5 py-0.5 text-[10px] font-medium text-fbc-gray">
                        {combo.tag}
                      </span>
                    </div>

                    {/* Typography preview */}
                    <div className="rounded-lg bg-gray-50 px-4 py-3">
                      <p
                        className="text-xl leading-tight text-fbc-dark"
                        style={combo.headingStyle}
                      >
                        {combo.sampleHeading}
                      </p>
                      <p
                        className="mt-1.5 text-sm leading-relaxed text-fbc-gray"
                        style={combo.bodyStyle}
                      >
                        {combo.sampleBody}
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
                        ? 'border-fbc-coral bg-fbc-coral text-white'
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

        {/* Validation error */}
        {error && <p className="text-xs text-red-500">{error}</p>}

        {/* Info note */}
        <p className="text-[11px] text-fbc-gray">
          * Todas las tipografías son Google Fonts — código abierto y listas para usar en web, apps y documentos.
        </p>
      </StepShell>
    </>
  );
}
