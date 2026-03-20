'use client';

import { useState } from 'react';

interface Props {
  logoSvg: string;        // SVG HTML string
  logoDataUrl: string;    // data:image/svg+xml... for <img>
  brandName: string;
  primaryColor: string;
  tagline?: string;
}

type Context = 'landing' | 'instagram' | 'card' | 'presentation';

const CONTEXTS: { key: Context; label: string; emoji: string }[] = [
  { key: 'landing',      label: 'Landing page',   emoji: '🖥️' },
  { key: 'instagram',    label: 'Instagram',       emoji: '📸' },
  { key: 'card',         label: 'Tarjeta',         emoji: '💳' },
  { key: 'presentation', label: 'Presentación',    emoji: '📊' },
];

export function MomentoWow({ logoDataUrl, brandName, primaryColor, tagline }: Props) {
  const [active, setActive] = useState<Context>('landing');

  return (
    <div className="rounded-2xl border border-gray-100 bg-white overflow-hidden">
      {/* Header */}
      <div className="border-b border-gray-100 px-4 py-3">
        <p className="text-sm font-semibold text-fbc-dark">Tu logo en contexto real</p>
      </div>

      {/* Context tabs */}
      <div className="flex border-b border-gray-100">
        {CONTEXTS.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setActive(c.key)}
            className={`flex-1 py-2.5 text-[11px] font-medium transition ${
              active === c.key
                ? 'border-b-2 border-fbc-violet text-fbc-violet'
                : 'text-fbc-gray hover:text-fbc-dark'
            }`}
          >
            <span className="mr-1">{c.emoji}</span>
            {c.label}
          </button>
        ))}
      </div>

      {/* Mockup area */}
      <div className="p-4">
        {active === 'landing' && (
          <LandingMockup
            logoDataUrl={logoDataUrl}
            brandName={brandName}
            primaryColor={primaryColor}
            tagline={tagline}
          />
        )}
        {active === 'instagram' && (
          <InstagramMockup
            logoDataUrl={logoDataUrl}
            brandName={brandName}
            primaryColor={primaryColor}
          />
        )}
        {active === 'card' && (
          <CardMockup
            logoDataUrl={logoDataUrl}
            brandName={brandName}
            primaryColor={primaryColor}
          />
        )}
        {active === 'presentation' && (
          <PresentationMockup
            logoDataUrl={logoDataUrl}
            brandName={brandName}
            primaryColor={primaryColor}
            tagline={tagline}
          />
        )}
      </div>
    </div>
  );
}

// ── Inline mockup components ──────────────────────────────────────────────

function LandingMockup({
  logoDataUrl, brandName, primaryColor, tagline,
}: Omit<Props, 'logoSvg'>) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
      {/* Nav */}
      <div className="flex items-center justify-between bg-white px-4 py-2 shadow-sm">
        <div className="flex items-center gap-2">
          <img src={logoDataUrl} alt="logo" className="h-7 w-7 rounded object-contain" />
          <span className="text-sm font-bold text-gray-900">{brandName}</span>
        </div>
        <div className="flex gap-3">
          {['Producto', 'Precios', 'Docs'].map((l) => (
            <span key={l} className="text-xs text-gray-400">{l}</span>
          ))}
          <div
            className="rounded px-2 py-1 text-[10px] font-semibold text-white"
            style={{ backgroundColor: primaryColor }}
          >
            Empezar
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="flex flex-col items-center px-6 py-8 text-center">
        <div
          className="mb-3 rounded-full px-3 py-1 text-[10px] font-semibold text-white"
          style={{ backgroundColor: primaryColor }}
        >
          Nuevo · Mira lo último
        </div>
        <h2 className="mb-2 text-2xl font-bold text-gray-900">
          {tagline ?? `Bienvenido a ${brandName}`}
        </h2>
        <p className="mb-5 max-w-xs text-xs text-gray-500">
          La plataforma que tu equipo necesita para crecer más rápido con menos esfuerzo.
        </p>
        <div className="flex gap-2">
          <div
            className="rounded-lg px-4 py-2 text-xs font-semibold text-white"
            style={{ backgroundColor: primaryColor }}
          >
            Prueba gratis
          </div>
          <div className="rounded-lg border border-gray-200 px-4 py-2 text-xs text-gray-500">
            Ver demo
          </div>
        </div>
      </div>
    </div>
  );
}

function InstagramMockup({
  logoDataUrl, brandName, primaryColor,
}: Omit<Props, 'logoSvg' | 'tagline'>) {
  return (
    <div className="flex justify-center">
      <div className="w-52 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md">
        {/* Post image */}
        <div
          className="relative flex h-52 items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${primaryColor}22 0%, ${primaryColor}44 100%)`,
          }}
        >
          <img src={logoDataUrl} alt="logo" className="h-20 w-20 rounded-xl shadow-lg object-contain bg-white/10" />
          <div
            className="absolute bottom-2 right-2 rounded-full p-1.5"
            style={{ backgroundColor: primaryColor }}
          >
            <div className="h-4 w-4 rounded-full bg-white/40" />
          </div>
        </div>

        {/* Post meta */}
        <div className="px-3 py-2">
          <div className="flex items-center gap-2">
            <img src={logoDataUrl} alt="logo" className="h-6 w-6 rounded-full border border-gray-200 object-contain" />
            <span className="text-xs font-bold text-gray-900">
              {brandName.toLowerCase().replace(/\s+/g, '_')}
            </span>
          </div>
          <p className="mt-1 text-[10px] text-gray-500">
            <span className="font-bold text-gray-900">{brandName.toLowerCase().replace(/\s+/g, '_')} </span>
            Nuestra nueva identidad visual ya está aquí. ✨
          </p>
          <p className="mt-1 text-[10px] text-gray-400">Ver los 24 comentarios</p>
        </div>
      </div>
    </div>
  );
}

function CardMockup({
  logoDataUrl, brandName, primaryColor,
}: Omit<Props, 'logoSvg' | 'tagline'>) {
  return (
    <div className="flex justify-center">
      <div
        className="relative w-72 overflow-hidden rounded-2xl shadow-xl"
        style={{
          background: `linear-gradient(135deg, ${primaryColor} 0%, ${primaryColor}cc 100%)`,
          aspectRatio: '1.586 / 1',
        }}
      >
        {/* Decorative circles */}
        <div
          className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-20"
          style={{ backgroundColor: 'white' }}
        />
        <div
          className="absolute -bottom-8 -left-8 h-24 w-24 rounded-full opacity-10"
          style={{ backgroundColor: 'white' }}
        />

        <div className="relative flex h-full flex-col justify-between p-5">
          {/* Top */}
          <div className="flex items-center gap-3">
            <img src={logoDataUrl} alt="logo" className="h-10 w-10 rounded-lg bg-white/20 p-1 object-contain" />
            <div>
              <p className="text-sm font-bold text-white">{brandName}</p>
              <p className="text-[10px] text-white/70">Brand Identity</p>
            </div>
          </div>

          {/* Bottom */}
          <div>
            <p className="font-mono text-base tracking-widest text-white">
              •••• •••• •••• 4242
            </p>
            <div className="mt-1 flex justify-between">
              <p className="text-[10px] text-white/70">NOMBRE APELLIDO</p>
              <p className="text-[10px] text-white/70">12/27</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PresentationMockup({
  logoDataUrl, brandName, primaryColor, tagline,
}: Omit<Props, 'logoSvg'>) {
  return (
    <div
      className="relative overflow-hidden rounded-xl shadow-md"
      style={{
        background: `linear-gradient(135deg, #0f0f1a 0%, ${primaryColor}33 100%)`,
        aspectRatio: '16 / 9',
      }}
    >
      {/* Slide content */}
      <div className="flex h-full flex-col items-center justify-center px-8 text-center">
        <img src={logoDataUrl} alt="logo" className="mb-4 h-14 w-14 rounded-xl object-contain" />
        <h2 className="mb-2 text-2xl font-bold text-white">{brandName}</h2>
        <p className="text-sm text-white/60">
          {tagline ?? 'Construyendo el futuro, hoy.'}
        </p>
        <div
          className="mt-4 h-0.5 w-16 rounded"
          style={{ backgroundColor: primaryColor }}
        />
      </div>

      {/* Slide number */}
      <div className="absolute bottom-2 right-3 text-[10px] text-white/30">01 / 12</div>

      {/* Top bar */}
      <div className="absolute left-0 top-0 flex w-full items-center justify-between px-4 py-2">
        <img src={logoDataUrl} alt="logo" className="h-5 w-5 rounded opacity-60 object-contain" />
        <span className="text-[9px] font-bold uppercase tracking-widest text-white/30">
          Confidencial
        </span>
      </div>
    </div>
  );
}
