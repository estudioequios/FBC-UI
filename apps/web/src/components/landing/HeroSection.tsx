'use client';

import { useRef, useEffect } from 'react';
import Link from 'next/link';

interface Props {
  /** When true, hides the brand book mock (used in pricing page) */
  minimal?: boolean;
}

export function HeroSection({ minimal = false }: Props) {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let currentX = 50, currentY = 50;
    let targetX  = 50, targetY  = 50;
    let rafId: number;

    function lerp(a: number, b: number, t: number) {
      return a + (b - a) * t;
    }

    function animate() {
      currentX = lerp(currentX, targetX, 0.05);
      currentY = lerp(currentY, targetY, 0.05);
      heroRef.current?.style.setProperty('--mx', currentX + '%');
      heroRef.current?.style.setProperty('--my', currentY + '%');
      rafId = requestAnimationFrame(animate);
    }

    function onMouseMove(e: MouseEvent) {
      targetX = (e.clientX / window.innerWidth)  * 100;
      targetY = (e.clientY / window.innerHeight) * 100;
    }

    document.addEventListener('mousemove', onMouseMove);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="flex min-h-screen flex-col items-center justify-center px-6 pt-20 text-center"
      style={{
        background: 'radial-gradient(ellipse at var(--mx, 50%) var(--my, 50%), #6380A6 0%, #3D5478 40%, #242B40 100%)',
      }}
    >
      {/* Badge */}
      <div
        className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-white"
        style={{ background: 'rgba(255,255,255,0.15)' }}
      >
        <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
        Lanzamiento — acceso gratuito disponible
      </div>

      {/* Heading */}
      <h1 className="mt-8 max-w-4xl text-5xl font-bold tracking-tight text-white md:text-7xl">
        Tu Brand Book listo en{' '}
        <span className="text-white opacity-90">30 minutos.</span>
      </h1>

      {/* Subtitle */}
      <p className="mt-6 max-w-2xl text-xl leading-relaxed" style={{ color: '#F2F2F2' }}>
        Fast-Brand Creator guía a tu startup por 10 pasos con IA para generar
        identidad visual, voz de marca y guías de uso. Sin diseñadores, sin agencias.
      </p>

      {/* CTAs */}
      {!minimal && (
        <>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <Link
              href="/register"
              className="rounded-full px-8 py-4 text-lg font-semibold text-white transition hover:bg-[#945B46]"
              style={{ backgroundColor: '#A6654E' }}
            >
              Crear mi marca — Es gratis
            </Link>
            <Link
              href="#how"
              className="rounded-full border border-white px-8 py-4 text-lg font-semibold text-white transition"
              style={{ }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
            >
              Ver cómo funciona
            </Link>
          </div>
          <p className="mt-6 text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Sin tarjeta de crédito · Brand Book descargable · Listo en minutos
          </p>

          {/* Mock brand book preview */}
          <div
            className="mt-16 w-full max-w-3xl overflow-hidden rounded-2xl shadow-2xl"
            style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}
          >
            <div
              className="flex items-center gap-2 px-6 py-3"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)' }}
            >
              <span className="h-3 w-3 rounded-full bg-red-300" />
              <span className="h-3 w-3 rounded-full bg-yellow-300" />
              <span className="h-3 w-3 rounded-full bg-green-300" />
              <span className="ml-2 text-xs text-white/50">Brand Book — Acme Corp</span>
            </div>
            <div className="grid grid-cols-3">
              <div className="col-span-1 p-6" style={{ borderRight: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="space-y-3">
                  {['Brief', 'Estilo', 'Colores', 'Tipografía', 'Logo', 'Voz', 'Taglines', 'Guidelines', 'Preview', 'Exportar'].map((step, i) => (
                    <div
                      key={step}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm"
                      style={{
                        background: i < 4 ? 'rgba(99,128,166,0.3)' : 'transparent',
                        color: i < 4 ? '#fff' : 'rgba(255,255,255,0.4)',
                        fontWeight: i < 4 ? 600 : 400,
                      }}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ background: i < 4 ? '#fff' : 'rgba(255,255,255,0.2)' }}
                      />
                      {step}
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-span-2 p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/50">Paleta de colores</p>
                <div className="mt-3 flex gap-2">
                  {['#FF3C5F', '#FF6B85', '#FFAABB', '#FFE0E6', '#0D0D1A'].map((color) => (
                    <div key={color} className="flex flex-col items-center gap-1">
                      <div className="h-12 w-12 rounded-lg shadow-sm" style={{ backgroundColor: color }} />
                      <span className="text-xs text-white/40">{color}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-white/50">Tipografía</p>
                <div className="mt-2">
                  <p className="text-2xl font-bold text-white">Acme Corp</p>
                  <p className="text-sm text-white/40">Inter Bold 32px · Heading</p>
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-white/50">Tagline</p>
                <p className="mt-1 text-base italic text-white/80">&ldquo;Build faster, ship smarter.&rdquo;</p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Minimal mode CTAs (pricing page) */}
      {minimal && (
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/register"
            className="rounded-full px-8 py-4 text-lg font-semibold text-white transition hover:bg-[#945B46]"
            style={{ backgroundColor: '#A6654E' }}
          >
            Crear mi marca — Es gratis
          </Link>
          <Link
            href="/login"
            className="rounded-full border border-white px-8 py-4 text-lg font-semibold text-white transition"
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >
            Ya tengo cuenta
          </Link>
        </div>
      )}
    </section>
  );
}
