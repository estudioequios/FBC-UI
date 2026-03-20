import type { Metadata } from 'next';
import Link from 'next/link';

// ─── SEO ─────────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'Precios — Fast-Brand Creator',
  description:
    'Empieza gratis y actualiza cuando lo necesites. Planes simples: Gratis para siempre, Pro a $19/mes, Pro Anual a $149/año. Sin sorpresas.',
  openGraph: {
    title: 'Precios — Fast-Brand Creator',
    description:
      'Planes simples y transparentes para founders. Gratis para siempre, Pro mensual y Pro anual.',
    url: 'https://fastbrandcreator.com/pricing',
    siteName: 'Fast-Brand Creator',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Precios — Fast-Brand Creator',
    description:
      'Empieza gratis. Actualiza cuando tu marca lo necesite.',
  },
};

// ── Plan data ────────────────────────────────────────────────────────────────

const PLANS = [
  {
    key: 'free',
    name: 'Gratis',
    price: '$0',
    period: 'para siempre',
    desc: 'Empieza a crear tu identidad de marca hoy. Sin tarjeta de crédito.',
    highlight: false,
    cta: 'Crear mi marca gratis',
    ctaHref: '/register',
    features: [
      { text: '1 marca activa', included: true },
      { text: 'Wizard completo (10 pasos)', included: true },
      { text: 'Paleta de colores generada con IA', included: true },
      { text: 'Logomark SVG de iniciales', included: true },
      { text: 'Tono de voz + taglines básicos', included: true },
      { text: 'Brand Book online (URL pública)', included: true },
      { text: 'PDF con marca de agua', included: true },
      { text: 'PDF sin marca de agua', included: false },
      { text: 'Exportar DOCX editable', included: false },
      { text: 'ZIP de assets completo', included: false },
      { text: 'Logos ilimitados', included: false },
      { text: 'Soporte prioritario', included: false },
    ],
  },
  {
    key: 'pro-monthly',
    name: 'Pro',
    price: '$19',
    period: '/mes',
    desc: 'Para founders que quieren una identidad de marca profesional y sin límites.',
    highlight: true,
    badge: 'Más popular',
    cta: 'Empezar Pro →',
    ctaHref: '/api/billing/checkout?plan=pro-monthly',
    features: [
      { text: 'Marcas ilimitadas', included: true },
      { text: 'Wizard completo (10 pasos)', included: true },
      { text: 'Paleta de colores generada con IA', included: true },
      { text: 'Logomark SVG de iniciales', included: true },
      { text: 'Tono de voz + taglines con Claude AI', included: true },
      { text: 'Brand Book online (URL pública)', included: true },
      { text: 'PDF sin marca de agua', included: true },
      { text: 'Exportar DOCX editable', included: true },
      { text: 'ZIP de assets completo', included: true },
      { text: 'Logos ilimitados', included: true },
      { text: 'Regeneraciones IA ilimitadas', included: true },
      { text: 'Soporte prioritario < 24h', included: true },
    ],
  },
  {
    key: 'pro-annual',
    name: 'Pro Anual',
    price: '$149',
    period: '/año',
    priceNote: 'Ahorra $79 vs mensual',
    desc: 'El plan Pro al mejor precio. Paga una vez, usa todo el año.',
    highlight: false,
    badge: 'Mejor precio',
    cta: 'Empezar Pro Anual →',
    ctaHref: '/api/billing/checkout?plan=pro-annual',
    features: [
      { text: 'Todo lo de Pro mensual', included: true },
      { text: 'Ahorro del 35% vs mensual', included: true },
      { text: 'Acceso anticipado a funciones beta', included: true },
      { text: 'Onboarding personalizado por email', included: true },
    ],
  },
];

const FAQS = [
  {
    q: '¿Puedo cambiar de plan en cualquier momento?',
    a: 'Sí. Puedes upgrader o downgrader tu plan en cualquier momento desde tu panel de facturación. Los cambios se aplican al siguiente ciclo.',
  },
  {
    q: '¿Qué pasa con mis marcas si cancelo Pro?',
    a: 'Tus Brand Books y datos se conservan. Pasas automáticamente al plan Gratis y sigues teniendo acceso a tu primera marca activa.',
  },
  {
    q: '¿El PDF gratuito tiene marca de agua?',
    a: 'Sí, el plan Gratis incluye "Generado con Fast-Brand Creator" en el footer del PDF. Pro elimina esta marca de agua completamente.',
  },
  {
    q: '¿Cómo funciona la IA para los taglines?',
    a: 'Usamos Claude Sonnet 4.6 de Anthropic para generar taglines personalizados basados en tu brief, estilo y voz de marca. El plan Gratis incluye 3 regeneraciones por marca; Pro es ilimitado.',
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function PricingPage() {
  return (
    <main className="bg-fbc-light">
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="px-4 pb-16 pt-24 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-fbc-violet/30 bg-fbc-violet/5 px-4 py-1.5 text-sm font-medium text-fbc-violet">
          Planes simples y transparentes
        </span>
        <h1 className="mx-auto mt-6 max-w-2xl text-4xl font-bold leading-tight text-fbc-dark sm:text-5xl">
          Tu Brand Book profesional.{' '}
          <span className="text-fbc-violet">Sin sorpresas.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-fbc-gray">
          Empieza gratis y actualiza cuando tu marca lo necesite.
        </p>
      </section>

      {/* ── Plans ─────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-4 pb-24">
        <div className="grid gap-6 sm:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.key}
              className={`relative flex flex-col overflow-hidden rounded-3xl border transition ${
                plan.highlight
                  ? 'border-fbc-violet shadow-xl shadow-fbc-violet/10'
                  : 'border-gray-200 bg-white'
              }`}
            >
              {/* Popular badge */}
              {plan.badge && (
                <div
                  className={`absolute right-4 top-4 rounded-full px-3 py-1 text-[11px] font-bold ${
                    plan.highlight
                      ? 'bg-fbc-violet text-white'
                      : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  {plan.badge}
                </div>
              )}

              {/* Header */}
              <div
                className={`px-7 pb-6 pt-7 ${
                  plan.highlight ? 'bg-fbc-violet text-white' : 'bg-white'
                }`}
              >
                <p className={`text-sm font-semibold ${plan.highlight ? 'opacity-80' : 'text-fbc-gray'}`}>
                  {plan.name}
                </p>
                <div className="mt-3 flex items-end gap-1">
                  <span className={`text-5xl font-bold ${plan.highlight ? 'text-white' : 'text-fbc-dark'}`}>
                    {plan.price}
                  </span>
                  <span className={`mb-1 text-sm ${plan.highlight ? 'opacity-70' : 'text-fbc-gray'}`}>
                    {plan.period}
                  </span>
                </div>
                {plan.priceNote && (
                  <p className={`mt-1 text-xs ${plan.highlight ? 'opacity-70' : 'text-green-600 font-medium'}`}>
                    {plan.priceNote}
                  </p>
                )}
                <p className={`mt-3 text-sm leading-relaxed ${plan.highlight ? 'opacity-80' : 'text-fbc-gray'}`}>
                  {plan.desc}
                </p>
              </div>

              {/* CTA */}
              <div className={`px-7 py-5 ${plan.highlight ? 'bg-fbc-violet' : 'bg-white'}`}>
                <Link
                  href={plan.ctaHref}
                  className={`block w-full rounded-xl py-3 text-center text-sm font-bold transition ${
                    plan.highlight
                      ? 'bg-white text-fbc-violet hover:bg-gray-50'
                      : 'bg-fbc-violet text-white hover:opacity-90'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>

              {/* Features */}
              <div className="flex-1 bg-white px-7 pb-7 pt-1">
                <ul className="space-y-3 pt-4">
                  {plan.features.map((feat) => (
                    <li key={feat.text} className="flex items-start gap-2.5 text-sm">
                      <span
                        className={`mt-0.5 shrink-0 font-bold ${
                          feat.included ? 'text-fbc-violet' : 'text-gray-300'
                        }`}
                      >
                        {feat.included ? '✓' : '✕'}
                      </span>
                      <span className={feat.included ? 'text-fbc-dark' : 'text-gray-400'}>
                        {feat.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────── */}
      <section className="border-t border-gray-200 bg-white px-4 py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-fbc-dark">
            Preguntas frecuentes
          </h2>
          <dl className="space-y-6">
            {FAQS.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-gray-100 p-6">
                <dt className="font-semibold text-fbc-dark">{faq.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-fbc-gray">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Bottom CTA ────────────────────────────────────────────────── */}
      <section className="bg-fbc-dark px-4 py-20 text-center">
        <h2 className="text-3xl font-bold text-white">
          Tu marca, lista en{' '}
          <span className="text-fbc-violet">30 minutos</span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-fbc-gray">
          Únete a los founders que ya tienen una identidad de marca profesional sin necesitar diseñadores ni agencias.
        </p>
        <Link
          href="/register"
          className="mt-8 inline-block rounded-full bg-fbc-violet px-8 py-4 font-bold text-white transition hover:opacity-90"
        >
          Crear mi marca gratis — 0 tarjeta →
        </Link>
      </section>
    </main>
  );
}
