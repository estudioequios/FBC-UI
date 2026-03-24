'use client';

import { useState } from 'react';

interface Props {
  logoDataUrl: string;
  isotopoUrl?: string;
  brandName: string;
  primaryColor: string;
  tagline?: string;
  propuestaDeValor?: string;
}

type Context = 'landing' | 'instagram' | 'card' | 'presentation';

const CONTEXTS: { key: Context; label: string; emoji: string }[] = [
  { key: 'landing',      label: 'Landing page',   emoji: '🖥️' },
  { key: 'instagram',    label: 'Instagram',       emoji: '📸' },
  { key: 'card',         label: 'Tarjeta',         emoji: '💳' },
  { key: 'presentation', label: 'Presentación',    emoji: '📊' },
];

export function MomentoWow({ logoDataUrl, isotopoUrl, brandName, primaryColor, tagline, propuestaDeValor }: Props) {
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
            propuestaDeValor={propuestaDeValor}
          />
        )}
        {active === 'instagram' && (
          <InstagramMockup
            logoDataUrl={isotopoUrl ?? logoDataUrl}
            brandName={brandName}
            primaryColor={primaryColor}
            tagline={tagline}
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
  logoDataUrl, brandName, primaryColor, tagline, propuestaDeValor,
}: Omit<Props, 'isotopoUrl'>) {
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
        <h2 className="mb-2 text-2xl font-bold text-gray-900">
          {tagline ?? `Bienvenido a ${brandName}`}
        </h2>
        <p className="mb-5 max-w-xs text-xs text-gray-500">
          {propuestaDeValor
            ? propuestaDeValor.slice(0, 110)
            : `Todo lo que ${brandName} necesita para crecer con identidad.`}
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

// FBC-103: no duplicate logo  FBC-105: show Instagram profile view, not post
function InstagramMockup({
  logoDataUrl, brandName, primaryColor, tagline,
}: { logoDataUrl: string; brandName: string; primaryColor: string; tagline?: string }) {
  const handle = brandName.toLowerCase().replace(/\s+/g, '');
  return (
    <div className="flex justify-center">
      <div className="w-60 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md">
        {/* Profile header */}
        <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-3">
          {/* Avatar with gradient ring */}
          <div
            className="rounded-full p-0.5"
            style={{ background: `linear-gradient(135deg, ${primaryColor}, ${primaryColor}88)` }}
          >
            <div className="overflow-hidden rounded-full border-2 border-white">
              <img src={logoDataUrl} alt="logo" className="h-12 w-12 object-contain" style={{ backgroundColor: primaryColor + '11' }} />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-gray-900 truncate">@{handle}</p>
            <p className="text-[10px] text-gray-400 truncate">{brandName}</p>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 divide-x divide-gray-100 border-b border-gray-100 py-2 text-center">
          {[{ n: '24', label: 'posts' }, { n: '1.2K', label: 'seguidores' }, { n: '318', label: 'siguiendo' }].map(({ n, label }) => (
            <div key={label}>
              <p className="text-xs font-bold text-gray-900">{n}</p>
              <p className="text-[9px] text-gray-400">{label}</p>
            </div>
          ))}
        </div>

        {/* Bio */}
        <div className="px-4 py-2.5">
          {tagline && <p className="text-[10px] font-semibold text-gray-900">{tagline}</p>}
          <p className="mt-0.5 text-[10px] text-gray-500 leading-relaxed">Identidad de marca · {brandName} oficial</p>
          <p className="mt-0.5 text-[10px]" style={{ color: primaryColor }}>🔗 {handle}.com</p>
        </div>

        {/* CTA */}
        <div className="px-4 pb-3">
          <div
            className="rounded-lg py-1.5 text-center text-[10px] font-semibold text-white"
            style={{ backgroundColor: primaryColor }}
          >
            Seguir
          </div>
        </div>

        {/* Highlights row */}
        <div className="flex gap-3 overflow-x-auto px-4 pb-3">
          {['Marca', 'Colores', 'Tipog.', 'Logo'].map((label) => (
            <div key={label} className="flex shrink-0 flex-col items-center gap-1">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-gray-200"
                style={{ backgroundColor: primaryColor + '18' }}
              >
                <div className="h-5 w-5 rounded-full" style={{ backgroundColor: primaryColor + '66' }} />
              </div>
              <p className="text-[8px] text-gray-500">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// FBC-104: business card, not credit card
function CardMockup({
  logoDataUrl, brandName, primaryColor,
}: { logoDataUrl: string; brandName: string; primaryColor: string }) {
  const handle = brandName.toLowerCase().replace(/\s+/g, '');
  return (
    <div className="flex justify-center">
      {/* Front */}
      <div
        className="relative w-72 overflow-hidden rounded-2xl shadow-xl"
        style={{
          background: `linear-gradient(135deg, ${primaryColor} 0%, ${primaryColor}cc 100%)`,
          aspectRatio: '1.75 / 1',
        }}
      >
        {/* Decorative ring */}
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10" />
        <div className="absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-white/5" />

        <div className="relative flex h-full flex-col justify-between p-5">
          {/* Logo + brand — white mono filter on colored background */}
          <div className="flex items-center gap-2">
            <img
              src={logoDataUrl}
              alt="logo"
              className="h-8 w-8 rounded-md bg-white/20 p-0.5 object-contain"
              style={{ filter: 'brightness(0) invert(1)' }}
            />
            <p className="text-sm font-bold tracking-wide text-white">{brandName}</p>
          </div>

          {/* Contact info */}
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-white">Nombre Apellido</p>
            <p className="text-[10px] text-white/70">Director / CEO</p>
            <div className="mt-1.5 space-y-0.5 text-[10px] text-white/60">
              <p>hola@{handle}.com</p>
              <p>+34 600 000 000</p>
              <p>www.{handle}.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PresentationMockup({
  logoDataUrl, brandName, primaryColor, tagline,
}: { logoDataUrl: string; brandName: string; primaryColor: string; tagline?: string }) {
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
        <img
          src={logoDataUrl}
          alt="logo"
          className="mb-4 h-14 w-14 rounded-xl object-contain"
          style={{ filter: 'brightness(0) invert(1)' }}
        />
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
        <img
          src={logoDataUrl}
          alt="logo"
          className="h-5 w-5 rounded opacity-60 object-contain"
          style={{ filter: 'brightness(0) invert(1)' }}
        />
        <span className="text-[9px] font-bold uppercase tracking-widest text-white/30">
          Confidencial
        </span>
      </div>
    </div>
  );
}
