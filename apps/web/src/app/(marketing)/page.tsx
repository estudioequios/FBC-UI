import type { Metadata } from 'next';
import Link from 'next/link';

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
      <nav className="fixed top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold tracking-tight text-fbc-dark">
            Fast-Brand <span className="text-fbc-violet">Creator</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="#features" className="hidden text-sm text-fbc-gray transition-colors hover:text-fbc-dark sm:block">
              Features
            </Link>
            <Link href="#pricing" className="hidden text-sm text-fbc-gray transition-colors hover:text-fbc-dark sm:block">
              Precios
            </Link>
            <Link href="/login" className="text-sm text-fbc-gray transition-colors hover:text-fbc-dark">
              Iniciar sesión
            </Link>
            <Link
              href="/register"
              className="rounded-full bg-fbc-violet px-5 py-2 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Empezar gratis
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex min-h-screen flex-col items-center justify-center px-6 pt-20 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-fbc-violet/30 bg-fbc-violet/5 px-4 py-1.5 text-sm font-medium text-fbc-violet">
          <span className="h-2 w-2 animate-pulse rounded-full bg-fbc-violet" />
          Lanzamiento — acceso gratuito disponible
        </div>
        <h1 className="mt-8 max-w-4xl text-5xl font-bold tracking-tight text-fbc-dark md:text-7xl">
          Tu Brand Book listo en{' '}
          <span className="text-fbc-violet">30 minutos.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-fbc-gray">
          Fast-Brand Creator guía a tu startup por 10 pasos con IA para generar
          identidad visual, voz de marca y guías de uso. Sin diseñadores, sin agencias.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/register"
            className="rounded-full bg-fbc-violet px-8 py-4 text-lg font-semibold text-white transition hover:opacity-90"
          >
            Crear mi marca — Es gratis
          </Link>
          <Link
            href="#how"
            className="rounded-full border border-gray-200 px-8 py-4 text-lg font-semibold text-fbc-dark transition hover:border-gray-300 hover:bg-gray-50"
          >
            Ver cómo funciona
          </Link>
        </div>
        <p className="mt-6 text-sm text-fbc-gray">
          Sin tarjeta de crédito · Brand Book descargable · Listo en minutos
        </p>

        {/* Mock brand book preview */}
        <div className="mt-16 w-full max-w-3xl overflow-hidden rounded-2xl border border-gray-100 bg-fbc-light shadow-2xl shadow-gray-100">
          <div className="flex items-center gap-2 border-b border-gray-100 bg-white px-6 py-3">
            <span className="h-3 w-3 rounded-full bg-red-300" />
            <span className="h-3 w-3 rounded-full bg-yellow-300" />
            <span className="h-3 w-3 rounded-full bg-green-300" />
            <span className="ml-2 text-xs text-fbc-gray">Brand Book — Acme Corp</span>
          </div>
          <div className="grid grid-cols-3">
            <div className="col-span-1 border-r border-gray-100 bg-white p-6">
              <div className="space-y-3">
                {['Brief', 'Estilo', 'Colores', 'Tipografía', 'Logo', 'Voz', 'Taglines', 'Guidelines', 'Preview', 'Exportar'].map((step, i) => (
                  <div
                    key={step}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${
                      i < 4 ? 'bg-fbc-violet/10 font-medium text-fbc-violet' : 'text-fbc-gray'
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-full ${i < 4 ? 'bg-fbc-violet' : 'bg-gray-200'}`} />
                    {step}
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-2 p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-fbc-gray">Paleta de colores</p>
              <div className="mt-3 flex gap-2">
                {['#FF3C5F', '#FF6B85', '#FFAABB', '#FFE0E6', '#0D0D1A'].map((color) => (
                  <div key={color} className="flex flex-col items-center gap-1">
                    <div className="h-12 w-12 rounded-lg shadow-sm" style={{ backgroundColor: color }} />
                    <span className="text-xs text-fbc-gray">{color}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-fbc-gray">Tipografía</p>
              <div className="mt-2">
                <p className="text-2xl font-bold text-fbc-dark">Acme Corp</p>
                <p className="text-sm text-fbc-gray">Inter Bold 32px · Heading</p>
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-fbc-gray">Tagline</p>
              <p className="mt-1 text-base italic text-fbc-dark">&ldquo;Build faster, ship smarter.&rdquo;</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-fbc-light px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-fbc-dark">
              Todo lo que tu startup necesita para comunicar bien
            </h2>
            <p className="mt-4 text-lg text-fbc-gray">
              Un Brand Book profesional que antes costaba meses y miles de dólares.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl bg-white p-8 shadow-sm">
                <div className="text-4xl">{f.icon}</div>
                <h3 className="mt-4 text-xl font-bold text-fbc-dark">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-fbc-gray">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-fbc-dark">10 pasos. 30 minutos. Marca lista.</h2>
            <p className="mt-4 text-lg text-fbc-gray">
              Cada paso está diseñado para ser rápido y guiado. La IA hace el trabajo pesado.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="rounded-2xl border border-gray-100 p-6">
                <span className="text-4xl font-black text-fbc-violet/20">{step.number}</span>
                <h3 className="mt-2 font-bold text-fbc-dark">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-fbc-gray">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-fbc-light px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-fbc-dark">Precios transparentes</h2>
            <p className="mt-4 text-lg text-fbc-gray">Empieza gratis. Upgrade cuando necesites más.</p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 ${
                  plan.highlight
                    ? 'bg-fbc-dark text-white shadow-xl shadow-fbc-dark/20'
                    : 'bg-white shadow-sm'
                }`}
              >
                {plan.highlight && (
                  <span className="inline-block rounded-full bg-fbc-violet px-3 py-1 text-xs font-semibold text-white">
                    Más popular
                  </span>
                )}
                <h3 className={`mt-3 text-xl font-bold ${plan.highlight ? 'text-white' : 'text-fbc-dark'}`}>
                  {plan.name}
                </h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className={`text-4xl font-black ${plan.highlight ? 'text-white' : 'text-fbc-dark'}`}>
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
                        className="h-4 w-4 flex-shrink-0 text-fbc-violet"
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={plan.highlight ? 'text-white/90' : 'text-fbc-dark'}>{feat}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.href}
                  className={`mt-8 block w-full rounded-full px-6 py-3 text-center font-semibold transition ${
                    plan.highlight
                      ? 'bg-fbc-violet text-white hover:opacity-90'
                      : 'border border-gray-200 text-fbc-dark hover:bg-gray-50'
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
          <h2 className="text-4xl font-bold text-fbc-dark">
            Tu startup merece una marca que inspire confianza.
          </h2>
          <p className="mt-4 text-xl text-fbc-gray">
            Únete a los founders que dejaron de improvisar con Canva y empezaron a construir en serio.
          </p>
          <Link
            href="/register"
            className="mt-10 inline-block rounded-full bg-fbc-violet px-10 py-4 text-lg font-semibold text-white transition hover:opacity-90"
          >
            Crear mi Brand Book — Es gratis
          </Link>
          <p className="mt-4 text-sm text-fbc-gray">Sin tarjeta de crédito · Cancela cuando quieras</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm font-semibold text-fbc-dark">
            Fast-Brand Creator <span className="font-normal text-fbc-gray">by Equios</span>
          </p>
          <div className="flex gap-6 text-sm text-fbc-gray">
            <Link href="/privacy" className="transition-colors hover:text-fbc-dark">Privacidad</Link>
            <Link href="/terms" className="transition-colors hover:text-fbc-dark">Términos</Link>
            <Link href="mailto:hola@equios.com" className="transition-colors hover:text-fbc-dark">Contacto</Link>
          </div>
          <p className="text-sm text-fbc-gray">&copy; 2026 Equios. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
