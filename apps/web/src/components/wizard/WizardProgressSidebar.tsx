'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';

const STEPS = [
  { key: 'brief',      label: 'Brief de marca',    num: 1 },
  { key: 'style',      label: 'Estilo visual',      num: 2 },
  { key: 'colors',     label: 'Paleta de colores',  num: 3 },
  { key: 'typography', label: 'Tipografía',          num: 4 },
  { key: 'logo',       label: 'Logomark',            num: 5 },
  { key: 'voice',      label: 'Voz de marca',        num: 6 },
  { key: 'tagline',    label: 'Taglines',             num: 7 },
  { key: 'guidelines', label: 'Guidelines',           num: 8 },
] as const;

interface Props {
  brandId: string;
  brandName?: string;
}

export function WizardProgressSidebar({ brandId, brandName }: Props) {
  const pathname = usePathname();
  const { steps } = useWizardStore();

  // Derive active step from URL: /brand/[id]/wizard/[step]
  const segments = pathname.split('/');
  const activeStep = segments[segments.length - 1] ?? 'brief';

  return (
    <aside className="flex h-full w-64 flex-col border-r border-gray-100 bg-white">
      {/* Logo + back */}
      <div className="border-b border-gray-100 px-5 py-4">
        <Link href="/" className="text-lg font-bold tracking-tight text-fbc-dark">
          Fast-Brand <span className="text-fbc-coral">Creator</span>
        </Link>
      </div>

      {/* Brand name */}
      <div className="border-b border-gray-100 px-5 py-3">
        <p className="text-[11px] uppercase tracking-wider text-fbc-gray">Marca</p>
        <p className="mt-0.5 truncate text-sm font-semibold text-fbc-dark">
          {brandName || 'Sin nombre'}
        </p>
      </div>

      {/* Step list */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-0.5">
          {STEPS.map((s) => {
            const isActive = activeStep === s.key;
            const isCompleted = steps[s.key]?.completed ?? false;

            return (
              <li key={s.key}>
                <Link
                  href={`/brand/${brandId}/wizard/${s.key}`}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                    isActive
                      ? 'bg-fbc-coral/8 font-semibold text-fbc-coral'
                      : isCompleted
                      ? 'text-fbc-dark hover:bg-gray-50'
                      : 'text-fbc-gray hover:bg-gray-50 hover:text-fbc-dark'
                  }`}
                >
                  {/* Step indicator */}
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition ${
                      isActive
                        ? 'bg-fbc-coral text-white'
                        : isCompleted
                        ? 'bg-green-100 text-green-600'
                        : 'bg-gray-100 text-fbc-gray'
                    }`}
                  >
                    {isCompleted && !isActive ? '✓' : s.num}
                  </span>
                  <span className="truncate">{s.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Divider */}
        <div className="my-3 border-t border-gray-100" />

        {/* Preview + Export (lighter) */}
        {(['preview', 'export'] as const).map((key) => (
          <Link
            key={key}
            href={`/brand/${brandId}/wizard/${key}`}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
              activeStep === key
                ? 'bg-fbc-coral/8 font-semibold text-fbc-coral'
                : 'text-fbc-gray hover:bg-gray-50 hover:text-fbc-dark'
            }`}
          >
            <span className="text-base">{key === 'preview' ? '👁' : '📄'}</span>
            <span>{key === 'preview' ? 'Vista previa' : 'Exportar'}</span>
          </Link>
        ))}
      </nav>

      {/* Footer: back to dashboard */}
      <div className="border-t border-gray-100 px-5 py-3">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 text-xs text-fbc-gray hover:text-fbc-dark"
        >
          ← Mis Marcas
        </Link>
      </div>
    </aside>
  );
}
