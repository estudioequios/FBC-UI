import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { HeroSection } from '@/components/landing/HeroSection';

// ─── SEO ─────────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'Fast-Brand Creator — Tu Brand Book en 30 minutos',
  description:
    'Crea tu identidad de marca completa con IA en menos de 30 minutos. Paleta de colores, tipografía, logo, voz de marca y Brand Book exportable. Gratis.',
  openGraph: {
    title: 'Fast-Brand Creator — Tu Brand Book en 30 minutos',
    description:
      'Crea tu identidad de marca completa con IA en menos de 30 minutos. Sin diseñadores, sin agencias.',
    url: 'https://fastbrandcreator.com',
    siteName: 'Fast-Brand Creator',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fast-Brand Creator — Tu Brand Book en 30 minutos',
    description:
      'Crea tu identidad de marca completa con IA en menos de 30 minutos. Sin diseñadores, sin agencias.',
  },
};

// ─────────────────────────────────────────────────────────────────────────────

const features = [
  {
    icon: '⚡',
    title: '30 minutos, no 30 días',
    description:
      'Un wizard guiado de 10 pasos. Responde preguntas sobre tu startup y recibe un Brand Book profesional al instante.',
  },
  {
    icon: '🎨',
    title: 'Identidad visual completa',
    description:
      'Paleta de colores WCAG AA, tipografía, logomark SVG y guías de uso. Todo lo que necesitas para ser consistente.',
  },
  {
    icon: '🤖',
    title: 'IA que entiende tu marca',
    description:
      'Claude genera taglines, voz de marca y guidelines de uso basados en el ADN real de tu startup, no templates genéricos.',
  },
  {
    icon: '📄',
    title: 'Exporta en PDF y DOCX',
    description:
      'Descarga tu Brand Book listo para compartir con tu equipo, inversores o agencias. Actualizable cuando evoluciones.',
  },
];

const steps = [
  { number: '01', title: 'Brief de marca', description: 'Nombre, industria, misión y público objetivo.' },
  { number: '02', title: 'Estilo visual', description: 'Selecciona el mood que representa tu startup.' },
  { number: '03', title: 'Paleta de colores', description: 'Color primario → paleta completa automáticamente.' },
  { number: '04', title: 'Tipografía', description: 'Heading y body font optimizados para tu estilo.' },
  { number: '05', title: 'Logomark', description: 'Genera un símbolo SVG o sube tu logo existente.' },
  { number: '06', title: 'Voz de marca', description: 'Tono, personalidad y cómo comunicar tu propuesta.' },
  { number: '07', title: 'Taglines', description: 'IA genera 5 opciones. Tú eliges la que conecta.' },
  { number: '08', title: 'Guidelines', description: 'Reglas de uso: qué hacer y qué nunca hacer.' },
  { number: '09', title: 'Preview', description: 'Revisa tu Brand Book completo antes de exportar.' },
  { number: '10', title: 'Exportar', description: 'Descarga PDF, DOCX y ZIP de assets listos para usar.' },
];

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'para siempre',
    description: 'Para validar tu idea de marca',
    features: [
      '1 Brand Book activo',
      'Exportación PDF con marca de agua',
      '3 generaciones de taglines',
      'Logomark automático',
      'Paleta de colores completa',
    ],
    cta: 'Empezar gratis',
    href: '/register',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/mes',
    description: 'Para startups que van en serio',
    features: [
      'Brands ilimitados',
      'PDF y DOCX sin marca de agua',
      'Taglines ilimitados',
      'Subida de logo propio',
      'Guías de uso avanzadas',
      'Soporte prioritario',
    ],
    cta: 'Empezar Pro',
    href: '/register?plan=pro',
    highlight: true,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-equios-midnight/40 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/">
            <Image src="/equios-logo.png" alt="Equios" width={120} height={28} className="h-7 w-auto" />
          </Link>
          <div className="flex items-center gap-6">
            <Link href="#features" className="hidden text-sm text-white/80 transition-colors hover:text-white sm:block">
              Features
            </Link>
            <Link href="#pricing" className="hidden text-sm text-white/80 transition-colors hover:text-white sm:block">
              Precios
            </Link>
            <Link href="/login" className="text-sm text-white/80 transition-colors hover:text-white">
              Iniciar sesión
            </Link>
            <Link
              href="/register"
              className="rounded-full bg-equios-terracotta px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#945B46]"
            >
              Empezar gratis
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <HeroSection />

      {/* Features */}
      <section id="features" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-equios-midnight">
              Todo lo que tu startup necesita para comunicar bien
            </h2>
            <p className="mt-4 text-lg text-equios-dusk">
              Un Brand Book profesional que antes costaba meses y miles de dólares.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl p-8"
                style={{
                  backgroundColor: '#F2F2F2',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
                }}
              >
                <div className="text-4xl">{f.icon}</div>
                <h3 className="mt-4 text-xl font-bold text-equios-midnight">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-equios-charcoal">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-equios-midnight">10 pasos. 30 minutos. Marca lista.</h2>
            <p className="mt-4 text-lg text-equios-dusk">
              Cada paso está diseñado para ser rápido y guiado. La IA hace el trabajo pesado.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="rounded-2xl border border-transparent p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-equios-terracotta/20 hover:shadow-md hover:shadow-equios-terracotta/10">
                <span className="text-4xl font-black text-equios-terracotta/40">{step.number}</span>
                <h3 className="mt-2 font-bold text-equios-midnight">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-equios-charcoal">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-equios-midnight">Precios transparentes</h2>
            <p className="mt-4 text-lg text-equios-dusk">Empieza gratis. Upgrade cuando necesites más.</p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 ${
                  plan.highlight
                    ? 'bg-equios-midnight text-white shadow-xl'
                    : 'bg-white shadow-sm'
                }`}
              >
                {plan.highlight && (
                  <span className="inline-block rounded-full bg-equios-dusk px-3 py-1 text-xs font-semibold text-white">
                    Más popular
                  </span>
                )}
                <h3 className={`mt-3 text-xl font-bold ${plan.highlight ? 'text-white' : 'text-equios-midnight'}`}>
                  {plan.name}
                </h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className={`text-4xl font-black ${plan.highlight ? 'text-white' : 'text-equios-midnight'}`}>
                    {plan.price}
                  </span>
                  <span className={plan.highlight ? 'text-white/60' : 'text-fbc-gray'}>{plan.period}</span>
                </div>
                <p className={`mt-1 text-sm ${plan.highlight ? 'text-white/70' : 'text-fbc-gray'}`}>
                  {plan.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-sm">
                      <svg
                        className="h-4 w-4 flex-shrink-0 text-equios-dusk"
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={plan.highlight ? 'text-white/90' : 'text-equios-midnight'}>{feat}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.href}
                  className={`mt-8 block w-full rounded-full px-6 py-3 text-center font-semibold transition ${
                    plan.highlight
                      ? 'bg-equios-terracotta text-white hover:bg-[#945B46]'
                      : 'border border-gray-200 text-equios-midnight hover:bg-gray-50'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-24 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-4xl font-bold text-equios-midnight">
            Tu startup merece una marca que inspire confianza.
          </h2>
          <p className="mt-4 text-xl text-equios-dusk">
            Únete a los founders que dejaron de improvisar con Canva y empezaron a construir en serio.
          </p>
          <Link
            href="/register"
            className="mt-10 inline-block rounded-full bg-equios-terracotta px-10 py-4 text-lg font-semibold text-white transition hover:bg-[#945B46]"
          >
            Crear mi Brand Book — Es gratis
          </Link>
          <p className="mt-4 text-sm text-equios-dusk">Sin tarjeta de crédito · Cancela cuando quieras</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-equios-midnight px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm font-semibold text-equios-cloud">
            Fast-Brand Creator <span className="font-normal text-equios-dusk">by Equios</span>
          </p>
          <div className="flex gap-6 text-sm text-equios-dusk">
            <Link href="/privacy" className="transition-colors hover:text-equios-cloud">Privacidad</Link>
            <Link href="/terms" className="transition-colors hover:text-equios-cloud">Términos</Link>
            <Link href="mailto:hola@equios.com" className="transition-colors hover:text-equios-cloud">Contacto</Link>
          </div>
          <p className="text-sm text-equios-dusk">&copy; 2026 Equios. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
