'use client';

import { Suspense, useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabase, getUser } from '@/lib/auth';
import { useSubscription } from '@/hooks/useSubscription';
import { INDUSTRY_CATEGORIES } from '@fbc/types';

// ─── Types ────────────────────────────────────────────────────────────────────

interface Brand {
  id: string;
  name: string;
  industry: string | null;
  status: 'draft' | 'processing' | 'ready';
  current_step: string;
  created_at: string;
  updated_at: string;
}

const STEP_LABELS: Record<string, string> = {
  logo:               '1 · Logo',
  brief:              '2 · Brief',
  style:              '3 · Estilo',
  colors:             '4 · Colores',
  typography:         '5 · Tipografía',
  voice:              '6 · Voz',
  tagline:            '7 · Tagline',
  'graphic-resources':'8 · Recursos',
  guidelines:         '9 · Guidelines',
  preview:            '10 · Preview',
  export:             '11 · Exportar',
};

const STEP_ORDER = [
  'logo', 'brief', 'style', 'colors', 'typography',
  'voice', 'tagline', 'graphic-resources', 'guidelines', 'preview', 'export',
];

function stepProgress(currentStep: string): number {
  const idx = STEP_ORDER.indexOf(currentStep);
  // Use idx+1 so "on step N" means N steps completed → export (idx 9) = 10/10 = 100 %
  return idx < 0 ? 0 : idx + 1;
}

// ─── Upgrade Banner ───────────────────────────────────────────────────────────

function UpgradeBanner({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div className="mb-6 flex items-start gap-4 rounded-2xl bg-gradient-to-r from-equios-midnight to-equios-dusk p-5 text-white shadow-lg">
      <span className="mt-0.5 shrink-0 text-2xl">🎉</span>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-lg leading-tight">¡Bienvenido a Fast-Brand Pro!</p>
        <p className="mt-0.5 text-sm text-white/90">
          Ahora tienes acceso a PDF sin marca de agua, exportación DOCX, ZIP de assets e IA ilimitada.
          ¡Empieza exportando tu Brand Book!
        </p>
      </div>
      <button
        onClick={onDismiss}
        className="shrink-0 rounded-full bg-white/20 p-1 hover:bg-white/30 transition"
        aria-label="Cerrar"
      >
        <svg className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor">
          <path d="M4.28 3.22a.75.75 0 0 0-1.06 1.06L6.94 8l-3.72 3.72a.75.75 0 1 0 1.06 1.06L8 9.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L9.06 8l3.72-3.72a.75.75 0 0 0-1.06-1.06L8 6.94 4.28 3.22Z"/>
        </svg>
      </button>
    </div>
  );
}

// ─── Free plan CTA ────────────────────────────────────────────────────────────

function FreeUpgradeCta() {
  return (
    <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-equios-terracotta/20 bg-equios-terracotta/5 p-5">
      <div>
        <p className="font-semibold text-fbc-dark">Estás en el plan Gratis</p>
        <p className="mt-0.5 text-sm text-fbc-gray">
          Exporta sin marca de agua, descarga DOCX y ZIP con el Plan Pro.
        </p>
      </div>
      <Link
        href="/pricing"
        className="shrink-0 rounded-full bg-equios-terracotta px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#945B46]"
      >
        Ver Pro →
      </Link>
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

// Next.js 14 requires useSearchParams() to be inside a Suspense boundary.
// DashboardPageInner holds all the real logic; DashboardPage is the thin wrapper.
export default function DashboardPage() {
  return (
    <Suspense fallback={null}>
      <DashboardPageInner />
    </Suspense>
  );
}

function DashboardPageInner() {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const { isPro, loading: planLoading } = useSubscription();

  const [brands,    setBrands]    = useState<Brand[]>([]);
  const [loading,   setLoading]   = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showBanner, setShowBanner] = useState(false);

  // Show upgrade banner when coming back from Stripe
  useEffect(() => {
    if (searchParams.get('upgraded') === '1') {
      setShowBanner(true);
      // Clean URL without reloading
      const url = new URL(window.location.href);
      url.searchParams.delete('upgraded');
      window.history.replaceState({}, '', url.toString());
    }
  }, [searchParams]);

  const fetchBrands = useCallback(async () => {
    setLoading(true);
    const user = await getUser();
    if (!user) { setLoading(false); router.push('/login'); return; }

    const { data, error } = await supabase
      .from('brands')
      .select('id, name, industry, status, current_step, created_at, updated_at')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false });

    if (!error) setBrands(data ?? []);
    setLoading(false);
  }, [router]);

  useEffect(() => { fetchBrands(); }, [fetchBrands]);

  return (
    <>
      {/* Upgrade banner (after Stripe redirect) */}
      {showBanner && <UpgradeBanner onDismiss={() => setShowBanner(false)} />}

      {/* Free plan upsell (once plan is loaded and user is not Pro) */}
      {!planLoading && !isPro && !showBanner && <FreeUpgradeCta />}

      {/* Header row */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-fbc-dark">Mis Marcas</h1>
            {!planLoading && isPro && (
              <span className="rounded-full bg-equios-dusk/10 px-2.5 py-0.5 text-xs font-bold text-equios-dusk">
                PRO ✓
              </span>
            )}
          </div>
          <p className="mt-0.5 text-sm text-fbc-gray">
            {brands.length === 0 && !loading
              ? 'Crea tu primera marca para empezar.'
              : `${brands.length} marca${brands.length !== 1 ? 's' : ''}`}
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="rounded-full bg-equios-terracotta px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#945B46]"
        >
          + Nueva Marca
        </button>
      </div>

      {/* Loading skeleton */}
      {loading && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-44 animate-pulse rounded-2xl bg-gray-100" />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && brands.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-white py-20 text-center">
          <div className="mb-4 text-5xl">🚀</div>
          <h2 className="text-lg font-semibold text-fbc-dark">Crea tu primera marca</h2>
          <p className="mt-1 max-w-xs text-sm text-fbc-gray">
            En 11 pasos guiados con IA tendrás tu Brand Book completo y descargable.
          </p>
          <button
            onClick={() => setShowModal(true)}
            className="mt-6 rounded-full bg-equios-terracotta px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#945B46]"
          >
            Empezar ahora
          </button>
        </div>
      )}

      {/* Brand grid */}
      {!loading && brands.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map((brand) => (
            <BrandCard key={brand.id} brand={brand} />
          ))}

          {/* New brand tile */}
          <button
            onClick={() => setShowModal(true)}
            className="flex min-h-44 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-white text-fbc-gray transition hover:border-equios-dusk hover:text-equios-dusk"
          >
            <span className="text-3xl">+</span>
            <span className="mt-1 text-sm font-medium">Nueva Marca</span>
          </button>
        </div>
      )}

      {/* Creation modal */}
      {showModal && (
        <NewBrandModal
          onClose={() => setShowModal(false)}
          onCreated={(id) => router.push(`/brand/${id}/wizard/logo`)}
        />
      )}
    </>
  );
}

// ─── Brand Card ───────────────────────────────────────────────────────────────

function BrandCard({ brand }: { brand: Brand }) {
  const progress = stepProgress(brand.current_step);
  const pct = Math.round((progress / STEP_ORDER.length) * 100);

  const [logoData, setLogoData] = useState<{
    url: string | null;
    isLight: boolean;
    primaryColor: string;
  } | null>(null);

  // Treat brands already at the export step as 'ready' even if the DB hasn't
  // been updated yet (e.g. brands completed before this fix was deployed).
  const effectiveStatus: Brand['status'] =
    brand.current_step === 'export' ? 'ready' : brand.status;

  // Fetch logo and colors from Supabase
  useEffect(() => {
    const fetchLogoData = async () => {
      const { data, error } = await supabase
        .from('brand_steps')
        .select('step, step_data')
        .eq('brand_id', brand.id)
        .in('step', ['logo', 'colors']);

      if (error || !data) return;

      const logoStep = data.find(s => s.step === 'logo')?.step_data as any;
      const colorsStep = data.find(s => s.step === 'colors')?.step_data as any;

      setLogoData({
        url: logoStep?.isotopoUrl ?? logoStep?.logoUrl ?? null,
        isLight: logoStep?.isLightLogo ?? false,
        primaryColor: colorsStep?.primaryHex ?? colorsStep?.extractedPrimaryColor ?? '#F2F2F2',
      });
    };

    fetchLogoData();
  }, [brand.id]);

  const statusConfig = {
    draft:      { label: 'Borrador',    cls: 'bg-gray-100 text-fbc-gray' },
    processing: { label: 'Procesando',  cls: 'bg-yellow-50 text-yellow-700' },
    ready:      { label: 'Listo ✓',    cls: 'bg-green-50 text-green-700' },
  }[effectiveStatus] ?? { label: effectiveStatus, cls: 'bg-gray-100 text-fbc-gray' };

  const href =
    effectiveStatus === 'ready'
      ? `/brand/${brand.id}/preview`
      : `/brand/${brand.id}/wizard/${brand.current_step}`;

  return (
    <Link
      href={href}
      className="group relative flex flex-col rounded-2xl bg-white p-6 ring-1 ring-gray-100 transition hover:ring-equios-dusk/50 hover:shadow-md"
    >
      {/* Logo */}
      <div className="absolute top-3 right-3">
        {logoData?.url ? (
          <div
            className="h-10 w-10 rounded-lg overflow-hidden flex items-center justify-center"
            style={{
              backgroundColor: logoData.isLight
                ? logoData.primaryColor
                : '#FFFFFF',
              border: '1px solid rgba(0,0,0,0.06)',
            }}
          >
            <img
              src={logoData.url}
              alt={brand.name}
              className="h-8 w-8 object-contain"
            />
          </div>
        ) : (
          <div className="h-10 w-10 rounded-lg bg-equios-cloud border border-gray-100 flex items-center justify-center text-xs font-bold text-equios-midnight">
            {brand.name.slice(0, 2).toUpperCase()}
          </div>
        )}
      </div>

      {/* Top row */}
      <div className="flex items-start justify-between gap-2 pt-8">
        <div className="flex-1 min-w-0">
          <h2 className="truncate font-semibold text-fbc-dark group-hover:text-equios-dusk">
            {brand.name || 'Sin nombre'}
          </h2>
          {brand.industry && (
            <p className="mt-0.5 truncate text-xs text-fbc-gray">{brand.industry}</p>
          )}
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${statusConfig.cls}`}>
          {statusConfig.label}
        </span>
      </div>

      {/* Progress bar */}
      <div className="mt-6">
        <div className="mb-1.5 flex items-center justify-between text-xs text-fbc-gray">
          <span>{STEP_LABELS[brand.current_step] ?? brand.current_step}</span>
          <span>{pct}%</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-gray-100">
          <div
            className="h-1.5 rounded-full bg-equios-dusk transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-fbc-gray">
          {new Date(brand.updated_at).toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'short',
          })}
        </span>
        <span className="text-xs font-medium text-equios-dusk opacity-0 transition group-hover:opacity-100">
          {effectiveStatus === 'ready' ? 'Ver Brand Book →' : 'Continuar →'}
        </span>
      </div>
    </Link>
  );
}

// ─── New Brand Modal ──────────────────────────────────────────────────────────

function NewBrandModal({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: (id: string) => void;
}) {
  const [name,              setName]              = useState('');
  const [industry,          setIndustry]          = useState('');
  const [industrySearch,    setIndustrySearch]    = useState('');
  const [dropdownOpen,      setDropdownOpen]      = useState(false);
  const [isCustomIndustry,  setIsCustomIndustry]  = useState(false);
  const [customIndustryText,setCustomIndustryText]= useState('');
  const [loading,           setLoading]           = useState(false);
  const [error,             setError]             = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredCategories = INDUSTRY_CATEGORIES
    .map((cat) => ({
      ...cat,
      industries: cat.industries.filter((ind) =>
        ind.toLowerCase().includes(industrySearch.toLowerCase()),
      ),
    }))
    .filter((cat) => cat.industries.length > 0);

  const effectiveIndustry = isCustomIndustry ? customIndustryText.trim() : industry;

  function handleIndustrySelect(value: string) {
    if (value === '__custom__') {
      setIsCustomIndustry(true);
      setIndustry('');
      setDropdownOpen(false);
      setIndustrySearch('');
    } else {
      setIsCustomIndustry(false);
      setIndustry(value);
      setDropdownOpen(false);
      setIndustrySearch('');
    }
  }

  async function handleCreate() {
    if (!name.trim()) { setError('El nombre es obligatorio'); return; }
    setError('');
    setLoading(true);

    try {
      const user = await getUser();
      if (!user) throw new Error('No autenticado');

      const { data, error: dbError } = await supabase
        .from('brands')
        .insert({
          user_id:      user.id,
          name:         name.trim(),
          industry:     effectiveIndustry || null,
          status:       'draft',
          current_step: 'logo',
        })
        .select('id')
        .single();

      if (dbError) throw new Error(dbError.message);

      await supabase.from('brand_steps').upsert(
        {
          brand_id:  data.id,
          step:      'brief',
          step_data: { name: name.trim(), industry: effectiveIndustry || null },
        },
        { onConflict: 'brand_id,step' },
      );

      onCreated(data.id);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error al crear la marca');
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-fbc-dark/50 px-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <h2 className="text-xl font-bold text-fbc-dark">Nueva Marca</h2>
        <p className="mt-1 text-sm text-fbc-gray">
          Dale un nombre a tu marca. Podrás cambiarlo después.
        </p>

        <div className="mt-6 space-y-4">
          {/* Name */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-fbc-dark">
              Nombre de la marca *
            </label>
            <input
              type="text"
              placeholder="Acme Corp, MiStartup…"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
              autoFocus
              className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-equios-dusk focus:ring-2 focus:ring-equios-dusk/20"
            />
          </div>

          {/* Industry — custom dropdown */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-fbc-dark">
              Industria <span className="text-fbc-gray">(opcional)</span>
            </label>

            <div ref={dropdownRef} className="relative">
              {/* Trigger */}
              <button
                type="button"
                onClick={() => setDropdownOpen((o) => !o)}
                className={`flex w-full items-center justify-between rounded-lg border px-4 py-2.5 text-sm transition focus:outline-none focus:ring-2 border-gray-200 focus:border-equios-dusk focus:ring-equios-dusk/20 ${effectiveIndustry ? 'text-fbc-dark' : 'text-gray-400'}`}
              >
                <span>{effectiveIndustry || '— Selecciona una industria —'}</span>
                <span className="ml-2 text-gray-400">{dropdownOpen ? '▲' : '▼'}</span>
              </button>

              {/* Dropdown panel */}
              {dropdownOpen && (
                <div className="absolute z-50 mt-1 w-full rounded-xl border border-gray-200 bg-white shadow-xl">
                  <div className="border-b border-gray-100 p-2">
                    <input
                      type="text"
                      autoFocus
                      placeholder="Buscar industria…"
                      value={industrySearch}
                      onChange={(e) => setIndustrySearch(e.target.value)}
                      className="w-full rounded-lg border border-gray-200 px-3 py-1.5 text-sm outline-none transition focus:border-equios-dusk focus:ring-2 focus:ring-equios-dusk/20 placeholder:text-gray-300"
                    />
                  </div>
                  <ul className="max-h-52 overflow-y-auto py-1">
                    {filteredCategories.map((cat) => (
                      <li key={cat.label}>
                        <div className="px-3 pt-2 pb-0.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                          {cat.label}
                        </div>
                        {cat.industries.map((ind) => (
                          <button
                            key={ind}
                            type="button"
                            onMouseDown={(e) => { e.preventDefault(); handleIndustrySelect(ind); }}
                            className={`w-full px-4 py-1.5 text-left text-sm transition hover:bg-equios-dusk/5 hover:text-equios-dusk ${
                              industry === ind && !isCustomIndustry
                                ? 'bg-equios-dusk/10 font-semibold text-equios-dusk'
                                : 'text-fbc-dark'
                            }`}
                          >
                            {ind}
                          </button>
                        ))}
                      </li>
                    ))}
                    <li className="mt-1 border-t border-gray-100">
                      <button
                        type="button"
                        onMouseDown={(e) => { e.preventDefault(); handleIndustrySelect('__custom__'); }}
                        className={`w-full px-4 py-2 text-left text-sm transition hover:bg-equios-dusk/5 hover:text-equios-dusk ${
                          isCustomIndustry ? 'bg-equios-dusk/10 font-semibold text-equios-dusk' : 'text-fbc-gray'
                        }`}
                      >
                        ✏️ Otra industria...
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* Custom industry text input */}
            {isCustomIndustry && (
              <input
                type="text"
                value={customIndustryText}
                onChange={(e) => setCustomIndustryText(e.target.value)}
                placeholder="Escribe tu industria (ej. Moda sostenible, Agro-tech…)"
                maxLength={100}
                autoFocus
                className="mt-2 w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-equios-dusk focus:ring-2 focus:ring-equios-dusk/20"
              />
            )}
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-full border border-gray-200 py-2.5 text-sm font-medium text-fbc-gray transition hover:border-gray-300"
          >
            Cancelar
          </button>
          <button
            onClick={handleCreate}
            disabled={loading}
            className="flex-1 rounded-full bg-equios-terracotta py-2.5 text-sm font-semibold text-white transition hover:bg-[#945B46] disabled:opacity-60"
          >
            {loading ? 'Creando…' : 'Crear y continuar →'}
          </button>
        </div>
      </div>
    </div>
  );
}
