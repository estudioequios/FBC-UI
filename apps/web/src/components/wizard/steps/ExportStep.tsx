'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useWizardStore } from '@/store/wizard';
import { useSubscription } from '@/hooks/useSubscription';

// ── Types ────────────────────────────────────────────────────────────────────

interface ExportFormat {
  key:   string;
  label: string;
  icon:  string;
  desc:  string;
  pro:   boolean;
}

const FORMATS: ExportFormat[] = [
  {
    key:   'pdf',
    label: 'PDF Brand Book',
    icon:  '📄',
    desc:  'Documento PDF con watermark «Fast-Brand Creator».',
    pro:   false,
  },
  {
    key:   'pdf-pro',
    label: 'PDF sin marca de agua',
    icon:  '⭐',
    desc:  'PDF premium sin watermark. Perfecto para enviar a clientes.',
    pro:   true,
  },
  {
    key:   'docx',
    label: 'Word / DOCX',
    icon:  '📝',
    desc:  'Editable en Microsoft Word y Google Docs.',
    pro:   true,
  },
  {
    key:   'zip',
    label: 'ZIP de assets',
    icon:  '📦',
    desc:  'Logo SVG (3 variantes) + paleta JSON + tipografía.',
    pro:   true,
  },
];

// ── Component ─────────────────────────────────────────────────────────────────

export function ExportStep({ brandId }: { brandId: string }) {
  const { steps }                          = useWizardStore();
  const { isPro, loading: planLoading }    = useSubscription();

  const [showUpsell, setShowUpsell] = useState(false);
  const [printing,   setPrinting]   = useState(false);
  const [toast,      setToast]      = useState('');

  const colors     = steps.colors?.data as { primaryHex?: string } | null;
  const brief      = steps.brief?.data  as { name?: string }       | null;
  const primaryHex = colors?.primaryHex ?? '#FF3C5F';
  const brandName  = brief?.name        ?? 'Tu Marca';

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  }

  function openPreviewAndPrint(url: string) {
    setPrinting(true);
    const win = window.open(url, '_blank');
    if (win) {
      win.addEventListener('load', () => {
        setTimeout(() => { win.print(); setPrinting(false); }, 1500);
      });
      win.addEventListener('error', () => setPrinting(false));
    } else {
      setPrinting(false);
    }
  }

  async function handleExport(fmt: ExportFormat) {
    // ── Free PDF ──────────────────────────────────────────────────────
    if (fmt.key === 'pdf') {
      openPreviewAndPrint(`/brand/${brandId}/preview`);
      return;
    }

    // ── Pro formats gated ─────────────────────────────────────────────
    if (!isPro) {
      setShowUpsell(true);
      return;
    }

    if (fmt.key === 'pdf-pro') {
      // Same flow but ?pro=1 hides the watermark via CSS in the preview page
      openPreviewAndPrint(`/brand/${brandId}/preview?pro=1`);
      return;
    }

    // DOCX / ZIP — call /api/exports to queue Inngest job
    if (fmt.key === 'docx' || fmt.key === 'zip') {
      const formatMap: Record<string, string> = {
        'docx': 'docx',
        'zip':  'assets_zip',
      };
      try {
        const res = await fetch('/api/exports', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ brandId, format: formatMap[fmt.key] }),
        });
        const data = (await res.json()) as { error?: string };
        if (!res.ok) {
          showToast(`Error: ${data.error ?? 'Error al crear el export'}`);
        } else {
          showToast(`${fmt.label} en cola. Recibirás un email cuando esté listo.`);
        }
      } catch {
        showToast('Error de red al crear el export');
      }
    }
  }

  return (
    <div className="space-y-8">

      {/* ── Header ───────────────────────────────────────────────────── */}
      <div>
        <div className="mb-1 flex items-center gap-2">
          <span
            className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white"
            style={{ backgroundColor: primaryHex }}
          >
            10
          </span>
          <p className="text-xs font-medium uppercase tracking-wider text-fbc-gray">
            Paso 10 de 10
          </p>
        </div>
        <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-gray-100">
          <div className="h-full w-full rounded-full" style={{ backgroundColor: primaryHex }} />
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-bold text-fbc-dark">Exportar Brand Book</h2>
          {!planLoading && isPro && (
            <span className="rounded-full bg-fbc-coral/10 px-2.5 py-0.5 text-xs font-bold text-fbc-coral">
              PRO ✓
            </span>
          )}
        </div>
        <p className="mt-1 text-fbc-gray">
          Descarga tu identidad de marca en el formato que necesites.
        </p>
      </div>

      {/* ── Format cards ─────────────────────────────────────────────── */}
      <div className="grid gap-3">
        {FORMATS.map((fmt) => {
          const isLocked  = fmt.pro && !isPro && !planLoading;
          const isPending = printing && !fmt.pro;

          return (
            <div
              key={fmt.key}
              className={`flex items-center gap-4 rounded-xl border p-4 transition ${
                isLocked
                  ? 'border-gray-100 bg-gray-50'
                  : 'border-gray-100 bg-white hover:border-fbc-coral/30 hover:shadow-sm'
              }`}
            >
              <span className="text-2xl">{fmt.icon}</span>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className={`font-semibold ${isLocked ? 'text-fbc-gray' : 'text-fbc-dark'}`}>
                    {fmt.label}
                  </p>
                  {fmt.pro && isLocked && (
                    <span className="rounded-full bg-fbc-coral/10 px-2 py-0.5 text-[10px] font-bold text-fbc-coral">
                      PRO
                    </span>
                  )}
                  {fmt.pro && isPro && (
                    <span className="rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-bold text-green-600">
                      ✓ INCLUIDO
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-fbc-gray">{fmt.desc}</p>
              </div>

              <button
                type="button"
                onClick={() => handleExport(fmt)}
                disabled={isPending || planLoading}
                className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition disabled:opacity-60 ${
                  isLocked
                    ? 'border border-fbc-coral text-fbc-coral hover:bg-fbc-coral/5'
                    : 'text-white hover:opacity-90'
                }`}
                style={isLocked ? {} : { backgroundColor: primaryHex }}
              >
                {planLoading
                  ? '…'
                  : isLocked
                  ? 'Desbloquear'
                  : isPending
                  ? 'Abriendo…'
                  : 'Descargar'}
              </button>
            </div>
          );
        })}
      </div>

      {/* ── Toast ────────────────────────────────────────────────────── */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-fbc-dark px-5 py-3 text-sm text-white shadow-xl">
          {toast}
        </div>
      )}

      {/* ── Share link ──────────────────────────────────────────────── */}
      <div className="rounded-xl border border-gray-100 bg-white p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-fbc-dark">Ver Brand Book online</p>
            <p className="mt-0.5 text-xs text-fbc-gray">
              URL permanente para compartir con tu equipo.
            </p>
          </div>
          <Link
            href={`/brand/${brandId}/preview`}
            target="_blank"
            className="shrink-0 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-fbc-dark transition hover:border-fbc-coral hover:text-fbc-coral"
          >
            ↗ Abrir
          </Link>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-2">
          <span className="truncate font-mono text-xs text-fbc-gray">
            {typeof window !== 'undefined'
              ? window.location.origin
              : 'https://app.fast-brand-creator.com'}
            /brand/{brandId}/preview
          </span>
          <button
            type="button"
            onClick={() => {
              if (typeof window !== 'undefined') {
                navigator.clipboard
                  .writeText(`${window.location.origin}/brand/${brandId}/preview`)
                  .then(() => showToast('✓ URL copiada al portapapeles'));
              }
            }}
            className="shrink-0 text-xs text-fbc-coral hover:underline"
          >
            Copiar
          </button>
        </div>
      </div>

      {/* ── Back to dashboard ────────────────────────────────────────── */}
      <div className="flex justify-center">
        <Link
          href="/dashboard"
          className="text-sm text-fbc-gray underline underline-offset-2 hover:text-fbc-coral"
        >
          ← Volver a Mis Marcas
        </Link>
      </div>

      {/* ══ Upsell Modal ══════════════════════════════════════════════ */}
      {showUpsell && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setShowUpsell(false)}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setShowUpsell(false)}
              className="absolute right-4 top-4 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30"
            >
              ✕
            </button>

            {/* Hero */}
            <div className="px-8 py-8 text-white" style={{ backgroundColor: primaryHex }}>
              <p className="text-sm font-medium opacity-80">Desbloquea el potencial completo</p>
              <h3 className="mt-1 text-2xl font-bold">
                {brandName} con Fast-Brand Pro
              </h3>
              <div className="mt-3 flex items-end gap-1">
                <span className="text-5xl font-bold">$19</span>
                <span className="mb-1.5 text-sm opacity-80">/mes</span>
              </div>
            </div>

            {/* Features */}
            <ul className="space-y-3 px-8 py-6">
              {[
                'PDF sin marca de agua de Fast-Brand Creator',
                'Exportar en DOCX editable (Word / Google Docs)',
                'ZIP con todos los assets (SVG ×3, paleta, fonts)',
                'Logos ilimitados y actualizaciones de marca',
                'Taglines IA ilimitados con Claude',
                'Soporte prioritario por email (< 24h)',
              ].map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-fbc-dark">
                  <span className="mt-0.5 shrink-0 font-bold" style={{ color: primaryHex }}>
                    ✓
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="space-y-3 px-8 pb-8">
              <Link
                href="/api/billing/checkout?plan=pro-monthly"
                className="block w-full rounded-xl py-3.5 text-center text-sm font-bold text-white transition hover:opacity-90"
                style={{ backgroundColor: primaryHex }}
              >
                Empezar Pro por $19/mes →
              </Link>
              <Link
                href="/api/billing/checkout?plan=pro-annual"
                className="block w-full rounded-xl border border-gray-200 py-3 text-center text-sm font-medium text-fbc-gray transition hover:border-fbc-coral hover:text-fbc-coral"
              >
                Plan Anual — $149/año (ahorra $79)
              </Link>
              <button
                onClick={() => setShowUpsell(false)}
                className="w-full text-center text-sm text-fbc-gray hover:text-fbc-dark"
              >
                Continuar con plan gratis
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
