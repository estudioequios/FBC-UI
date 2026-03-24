'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { useShallow } from 'zustand/react/shallow';

const STEPS = [
  { key: 'logo',              label: 'Identidad visual',      num: 1,  time: '~5 min' },
  { key: 'brief',             label: 'Brief de marca',        num: 2,  time: '~3 min' },
  { key: 'style',             label: 'Estilo visual',         num: 3,  time: '~2 min' },
  { key: 'colors',            label: 'Paleta de colores',     num: 4,  time: '~2 min' },
  { key: 'typography',        label: 'Tipografía',            num: 5,  time: '~2 min' },
  { key: 'voice',             label: 'Voz de marca',          num: 6,  time: '~5 min' },
  { key: 'tagline',           label: 'Tagline',               num: 7,  time: '~4 min' },
  { key: 'graphic-resources', label: 'Recursos gráficos',     num: 8,  time: '~2 min' },
  { key: 'guidelines',        label: 'Guidelines',            num: 9,  time: '~2 min' },
  { key: 'preview',           label: 'Vista previa',          num: 10, time: '~2 min' },
  { key: 'export',            label: 'Exportar',              num: 11, time: '~1 min' },
] as const;

interface Props {
  brandId: string;
  brandName?: string;
}

export function WizardProgressSidebar({ brandId, brandName: brandNameProp }: Props) {
  const pathname = usePathname();
  const { steps, brandName: storeBrandName } = useWizardStore(
    useShallow((s) => ({ steps: s.steps, brandName: s.brandName })),
  );

  // Prefer the prop (if passed directly), fall back to store (hydrated by WizardHydrator)
  const brandName = brandNameProp || storeBrandName || 'Sin nombre';

  // Derive active step from URL: /brand/[id]/wizard/[step]
  const segments = pathname.split('/');
  const activeStep = segments[segments.length - 1] ?? 'brief';

  return (
    <aside className="flex h-full w-64 flex-col border-r border-gray-100 bg-white">
      {/* Logo + back */}
      <div className="border-b border-gray-100 px-5 py-4">
        <Link href="/">
          <Image src="/equios-logo.png" alt="Equios" width={120} height={28} className="h-5 w-auto" />
        </Link>
      </div>

      {/* Brand name */}
      <div className="border-b border-gray-100 px-5 py-3">
        <p className="text-[11px] uppercase tracking-wider text-fbc-gray">Marca</p>
        <p className="mt-0.5 truncate text-sm font-semibold text-fbc-dark">
          {brandName}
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
                      ? 'bg-equios-midnight/8 font-semibold text-equios-midnight'
                      : isCompleted
                      ? 'text-fbc-dark hover:bg-gray-50 hover:text-equios-dusk'
                      : 'text-fbc-gray hover:bg-gray-50 hover:text-equios-dusk'
                  }`}
                >
                  {/* Step indicator */}
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition ${
                      isActive
                        ? 'bg-equios-midnight text-white'
                        : isCompleted
                        ? 'bg-green-100 text-green-600'
                        : 'bg-gray-100 text-fbc-gray'
                    }`}
                  >
                    {isCompleted && !isActive ? '✓' : s.num}
                  </span>
                  <span className="flex-1 truncate">{s.label}</span>
                  {!isCompleted && (
                    <span className="shrink-0 text-[10px] text-gray-300">
                      {s.time}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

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
