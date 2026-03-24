'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';
import { LogoVariantsGrid } from './logo/LogoVariantsGrid';
import { MomentoWow }       from './logo/MomentoWow';

// ── Helpers ────────────────────────────────────────────────────────────────────

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0]!.slice(0, 2).toUpperCase();
  return (words[0]![0]! + words[words.length - 1]![0]!).toUpperCase();
}

async function extractDominantColor(dataUrl: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) { resolve(null); return; }
      ctx.drawImage(img, 0, 0);
      const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const counts: Record<string, number> = {};
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i]!, g = data[i + 1]!, b = data[i + 2]!, a = data[i + 3]!;
        if (a < 30) continue;
        if (r > 240 && g > 240 && b > 240) continue;
        if (r < 15  && g < 15  && b < 15)  continue;
        const key = `${Math.round(r / 10) * 10},${Math.round(g / 10) * 10},${Math.round(b / 10) * 10}`;
        counts[key] = (counts[key] ?? 0) + 1;
      }
      const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
      if (!top) { resolve(null); return; }
      const [r, g, b] = top[0].split(',').map(Number) as [number, number, number];
      resolve('#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join(''));
    };
    img.onerror = () => resolve(null);
    img.src = dataUrl;
  });
}

async function detectIsLight(dataUrl: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = Math.min(img.width, 100);
      canvas.height = Math.min(img.height, 100);
      const ctx = canvas.getContext('2d');
      if (!ctx) { resolve(false); return; }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
      let total = 0, count = 0;
      for (let i = 0; i < data.length; i += 4) {
        if ((data[i + 3] ?? 0) < 30) continue;
        total += (0.299 * (data[i] ?? 0) + 0.587 * (data[i + 1] ?? 0) + 0.114 * (data[i + 2] ?? 0)) / 255;
        count++;
      }
      resolve(count > 0 && total / count > 0.7);
    };
    img.onerror = () => resolve(false);
    img.src = dataUrl;
  });
}

// ── Component ──────────────────────────────────────────────────────────────────

export function LogoStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted, steps } = useWizardStore();

  const [logoUrl,               setLogoUrl]               = useState<string | null>(null);
  const [isotopoUrl,            setIsotopoUrl]            = useState<string | null>(null);
  const [resourceUrls,          setResourceUrls]          = useState<string[]>([]);
  const [extractedPrimaryColor, setExtractedPrimaryColor] = useState<string | null>(null);
  const [isLightLogo,           setIsLightLogo]           = useState<boolean | null>(null);
  const [saving,                setSaving]                = useState(false);
  const [saveError,             setSaveError]             = useState('');

  // Pull data from previous steps
  const briefData  = steps.brief?.data  as { name?: string; propuestaDeValor?: string } | undefined;
  const colorsData = steps.colors?.data as { primaryHex?: string } | undefined;
  const taglineData = steps.tagline?.data as { selectedTagline?: string } | undefined;

  const brandName        = briefData?.name             ?? 'Brand';
  const propuestaDeValor = briefData?.propuestaDeValor;
  const tagline          = taglineData?.selectedTagline;
  const primaryHex       = colorsData?.primaryHex ?? '#5B5BD6';

  // Effective primary color: extracted from logo, or fallback from colors step
  const activePrimaryColor = extractedPrimaryColor ?? primaryHex;

  // Restore saved data
  useEffect(() => {
    loadStepData(brandId, 'logo').then((data) => {
      if (!data) return;
      if (data.logoUrl)               setLogoUrl(data.logoUrl as string);
      if (data.isotopoUrl)            setIsotopoUrl(data.isotopoUrl as string);
      if (Array.isArray(data.resourceUrls)) setResourceUrls(data.resourceUrls as string[]);
      if (data.extractedPrimaryColor) setExtractedPrimaryColor(data.extractedPrimaryColor as string);
      if (data.isLightLogo !== undefined) setIsLightLogo(data.isLightLogo as boolean);
    });
  }, [brandId]);

  async function handleLogoUpload(file: File) {
    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUrl = e.target?.result as string;
      setLogoUrl(dataUrl);
      const [color, light] = await Promise.all([
        extractDominantColor(dataUrl),
        detectIsLight(dataUrl),
      ]);
      if (color) setExtractedPrimaryColor(color);
      setIsLightLogo(light);
    };
    reader.readAsDataURL(file);
  }

  async function handleIsotopoUpload(file: File) {
    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUrl = e.target?.result as string;
      setIsotopoUrl(dataUrl);
      if (!extractedPrimaryColor) {
        const color = await extractDominantColor(dataUrl);
        if (color) setExtractedPrimaryColor(color);
      }
    };
    reader.readAsDataURL(file);
  }

  function handleResourcesUpload(files: FileList) {
    const readers = Array.from(files).map(
      (file) =>
        new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target?.result as string);
          reader.readAsDataURL(file);
        }),
    );
    Promise.all(readers).then((urls) => setResourceUrls((prev) => [...prev, ...urls]));
  }

  function removeResource(index: number) {
    setResourceUrls((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleContinue(): Promise<boolean> {
    if (!logoUrl) return false;

    setSaving(true);
    try {
      await saveStepData(brandId, 'logo', {
        type: 'uploaded',
        logoUrl,
        isotopoUrl: isotopoUrl ?? undefined,
        resourceUrls: resourceUrls.length > 0 ? resourceUrls : undefined,
        extractedPrimaryColor: extractedPrimaryColor ?? undefined,
        isLightLogo: isLightLogo ?? undefined,
      });
      await advanceBrandStep(brandId, 'brief');
      setStepData('logo', {
        type: 'uploaded',
        logoUrl,
        isotopoUrl: isotopoUrl ?? undefined,
        extractedPrimaryColor: extractedPrimaryColor ?? undefined,
        isLightLogo: isLightLogo ?? undefined,
      });
      markCompleted('logo');
      router.push(`/brand/${brandId}/wizard/brief`);
      return true;
    } catch {
      setSaving(false);
      setSaveError('No se pudo guardar. Comprueba tu conexión e inténtalo de nuevo.');
      return false;
    }
  }

  return (
    <StepShell
      brandId={brandId}
      step="logo"
      stepNumber={1}
      title="Identidad Visual Primaria"
      description="Sube tu logo y recursos gráficos. Desde aquí construimos toda tu identidad."
      saving={saving}
      errorMsg={saveError}
      onContinue={handleContinue}
    >
      <p className="text-sm text-fbc-gray italic">
        "Aquí comienza tu camino. Desde tu logo construimos todo."
      </p>

      {/* ── Zona A — Logo completo (OBLIGATORIO) ──────────────────────── */}
      <UploadZone
        title="Logo completo"
        description="Tu marca escrita: incluye isotipo + nombre de marca"
        badge={logoUrl ? 'Cargado' : 'Obligatorio'}
        badgeVariant={logoUrl ? 'success' : 'required'}
        accept=".svg,.png,.jpg,.jpeg,.webp"
        multiple={false}
        previewUrl={logoUrl}
        onFileSelect={(files) => files[0] && handleLogoUpload(files[0])}
        onClear={() => { setLogoUrl(null); setExtractedPrimaryColor(null); setIsLightLogo(null); }}
        colorSwatch={extractedPrimaryColor}
      />

      {/* ── Zona B — Isotipo (OPCIONAL) ────────────────────────────────── */}
      <UploadZone
        title="Isotipo"
        description="Solo el ícono, sin texto ni nombre de marca"
        badge={isotopoUrl ? 'Cargado' : 'Opcional'}
        badgeVariant={isotopoUrl ? 'success' : 'optional'}
        accept=".svg,.png,.jpg,.jpeg,.webp"
        multiple={false}
        previewUrl={isotopoUrl}
        onFileSelect={(files) => files[0] && handleIsotopoUpload(files[0])}
        onClear={() => setIsotopoUrl(null)}
      />

      {/* ── Zona C — Recursos gráficos (OPCIONAL, múltiples) ───────────── */}
      <UploadZone
        title="Recursos gráficos"
        description="Formas consistentes que acompañan tus gráficas siempre"
        badge={resourceUrls.length > 0 ? `${resourceUrls.length} archivo(s)` : 'Opcional'}
        badgeVariant={resourceUrls.length > 0 ? 'success' : 'optional'}
        accept=".svg,.png,.jpg,.jpeg,.webp"
        multiple={true}
        previewUrls={resourceUrls}
        onFileSelect={(files) => handleResourcesUpload(files as unknown as FileList)}
        onRemoveResource={removeResource}
      />

      {/* ── Variantes y mockups — solo cuando logoUrl existe ─────────── */}
      {logoUrl && (
        <>
          <LogoVariantsGrid
            logoUrl={logoUrl}
            isotopoUrl={isotopoUrl ?? undefined}
            primaryColor={activePrimaryColor}
            brandName={brandName}
            isLightLogo={isLightLogo ?? undefined}
          />
          <MomentoWow
            logoDataUrl={logoUrl}
            isotopoUrl={isotopoUrl ?? undefined}
            brandName={brandName}
            primaryColor={activePrimaryColor}
            tagline={tagline}
            propuestaDeValor={propuestaDeValor}
          />
        </>
      )}
    </StepShell>
  );
}

// ── UploadZone ─────────────────────────────────────────────────────────────────

interface UploadZoneProps {
  title: string;
  description: string;
  badge: string;
  badgeVariant: 'success' | 'required' | 'optional';
  accept: string;
  multiple: boolean;
  previewUrl?: string | null;
  previewUrls?: string[];
  colorSwatch?: string | null;
  onFileSelect: (files: File[]) => void;
  onClear?: () => void;
  onRemoveResource?: (index: number) => void;
}

function UploadZone({
  title, description, badge, badgeVariant, accept, multiple,
  previewUrl, previewUrls, colorSwatch, onFileSelect, onClear, onRemoveResource,
}: UploadZoneProps) {
  const [dragging, setDragging] = useState(false);

  const badgeClasses = {
    success:  'bg-green-100 text-green-700',
    required: 'bg-red-100 text-red-600',
    optional: 'bg-gray-100 text-gray-500',
  }[badgeVariant];

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length) onFileSelect(files);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length) onFileSelect(files);
    e.target.value = '';
  }

  const hasContent = previewUrl || (previewUrls && previewUrls.length > 0);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      {/* Header */}
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h3 className="text-sm font-semibold text-fbc-dark">{title}</h3>
          <p className="text-xs text-fbc-gray">{description}</p>
        </div>
        <span className={`ml-3 shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${badgeClasses}`}>
          {badge}
        </span>
      </div>

      {/* Drop zone */}
      <label
        className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-4 py-4 text-center transition ${
          dragging
            ? 'border-fbc-violet bg-fbc-violet/5'
            : hasContent
            ? 'border-green-300 bg-green-50'
            : 'border-gray-200 bg-gray-50 hover:border-fbc-violet hover:bg-fbc-violet/5'
        }`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <input type="file" accept={accept} multiple={multiple} className="sr-only" onChange={handleChange} />

        {/* Single file preview */}
        {previewUrl ? (
          <div className="flex flex-col items-center gap-2 w-full">
            <img src={previewUrl} alt={title} className="h-20 max-w-full rounded-lg object-contain" />
            {colorSwatch && (
              <div className="flex items-center gap-1.5 text-[10px] text-fbc-gray">
                <span
                  className="inline-block h-3 w-3 rounded-full border border-gray-200"
                  style={{ backgroundColor: colorSwatch }}
                />
                Color detectado: <span className="font-mono font-medium text-fbc-dark">{colorSwatch}</span>
              </div>
            )}
            <p className="text-[10px] text-fbc-gray">Haz clic o arrastra para reemplazar</p>
          </div>
        ) : previewUrls && previewUrls.length > 0 ? (
          <div className="flex flex-col items-center gap-2 w-full">
            <div className="flex flex-wrap justify-center gap-2">
              {previewUrls.map((url, i) => (
                <div key={i} className="relative group">
                  <img src={url} alt={`recurso ${i + 1}`} className="h-14 w-14 rounded-lg object-contain border border-gray-200" />
                  <button
                    type="button"
                    onClick={(e) => { e.preventDefault(); onRemoveResource?.(i); }}
                    className="absolute -right-1 -top-1 hidden h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[8px] text-white group-hover:flex"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-fbc-gray">Haz clic o arrastra para agregar más</p>
          </div>
        ) : (
          <>
            <span className="mb-1 text-2xl">☁️</span>
            <p className="text-xs font-medium text-fbc-dark">
              Arrastra tu archivo o <span className="text-fbc-violet">haz clic</span>
            </p>
            <p className="text-[10px] text-fbc-gray">SVG, PNG, JPG · recomendado fondo transparente</p>
          </>
        )}
      </label>

      {/* Clear button */}
      {previewUrl && onClear && (
        <button
          type="button"
          onClick={onClear}
          className="mt-2 text-[10px] text-red-400 hover:text-red-600 transition"
        >
          Eliminar
        </button>
      )}
    </div>
  );
}
