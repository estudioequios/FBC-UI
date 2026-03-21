'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';
import type { LogoVariant } from '@fbc/types';
import { LogoPathSelector } from './logo/LogoPathSelector';
import { LogoUploader }     from './logo/LogoUploader';
import { LogoGenerator }    from './logo/LogoGenerator';
import { LogoVariantsGrid } from './logo/LogoVariantsGrid';
import { MomentoWow }       from './logo/MomentoWow';
import { LogoExportPack }   from './logo/LogoExportPack';

// ── Types ───────────────────────────────────────────────────────────────────

type Shape  = 'circle' | 'square' | 'hex' | 'diamond' | 'triangle';
type Weight = '400' | '600' | '700' | '900';
type Path   = 'select' | 'own' | 'generate';

// ── SVG helpers ──────────────────────────────────────────────────────────────

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0]!.slice(0, 2).toUpperCase();
  return (words[0]![0]! + words[words.length - 1]![0]!).toUpperCase();
}

function buildSvg(
  initials:  string,
  shape:     Shape,
  weight:    Weight,
  fillColor: string,
  textColor  = 'white',
): string {
  const size = 200;
  const cx   = size / 2;

  let shapeEl: string;
  if (shape === 'circle') {
    shapeEl = `<circle cx="${cx}" cy="${cx}" r="${cx - 10}" fill="${fillColor}"/>`;
  } else if (shape === 'square') {
    shapeEl = `<rect x="10" y="10" width="${size - 20}" height="${size - 20}" rx="20" fill="${fillColor}"/>`;
  } else if (shape === 'hex') {
    const r   = cx - 10;
    const pts = Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cx + r * Math.sin(a)).toFixed(1)}`;
    }).join(' ');
    shapeEl = `<polygon points="${pts}" fill="${fillColor}"/>`;
  } else if (shape === 'diamond') {
    shapeEl = `<polygon points="${cx},10 ${size - 10},${cx} ${cx},${size - 10} 10,${cx}" fill="${fillColor}"/>`;
  } else {
    // triangle
    shapeEl = `<polygon points="${cx},10 ${size - 10},${size - 10} 10,${size - 10}" fill="${fillColor}"/>`;
  }

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" style="width:100%;height:100%;display:block;">`,
    shapeEl,
    `<text x="${cx}" y="${cx}" text-anchor="middle" dominant-baseline="central"`,
    ` fill="${textColor}" font-family="Arial, sans-serif" font-size="72" font-weight="${weight}">`,
    initials,
    `</text></svg>`,
  ].join('');
}

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function LogoStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted, steps } = useWizardStore();

  const [path,            setPath]            = useState<Path>('select');
  const [shape,           setShape]           = useState<Shape>('circle');
  const [weight,          setWeight]          = useState<Weight>('700');
  const [uploadedDataUrl, setUploadedDataUrl] = useState<string | null>(null);
  const [coherenceScore,  setCoherenceScore]  = useState<number | null>(null);
  const [isLightLogo,     setIsLightLogo]     = useState<boolean | null>(null);
  const [saving,          setSaving]          = useState(false);
  const [saveError,       setSaveError]       = useState('');

  // Pull data from previous steps
  const briefData  = steps.brief?.data  as { name?: string; industry?: string; propuestaDeValor?: string } | undefined;
  const colorsData = steps.colors?.data as { primaryHex?: string } | undefined;
  const typoData   = steps.typography?.data as { headingFont?: string } | undefined;

  const brandName        = briefData?.name              ?? 'Brand';
  const propuestaDeValor = briefData?.propuestaDeValor;
  const primaryHex  = colorsData?.primaryHex ?? '#5B5BD6';
  const initials    = useMemo(() => getInitials(brandName), [brandName]);

  // Generated SVGs
  const svgColor    = buildSvg(initials, shape, weight, primaryHex,  'white');
  const svgDark     = buildSvg(initials, shape, weight, '#1A1A2E',   'white');
  const svgMono     = buildSvg(initials, shape, weight, '#212529',   'white');
  const svgWhite    = buildSvg(initials, shape, weight, '#FFFFFF',   '#1A1A2E');
  const svgIconApp  = buildSvg(initials, shape, weight, primaryHex,  'white');

  const activeLogoSvg     = uploadedDataUrl ? '' : svgColor;
  const activeLogoDataUrl = uploadedDataUrl ?? svgToDataUrl(svgColor);

  // Build variants record — si hay logo subido, todas las variantes lo usan
  const variants: Partial<Record<LogoVariant, string>> = uploadedDataUrl
    ? {
        principal:      uploadedDataUrl,
        logomark:       uploadedDataUrl,
        'icon-app':     uploadedDataUrl,
        monochrome:     uploadedDataUrl,
        'social-media': uploadedDataUrl,
      }
    : {
        principal:    svgColor,
        logomark:     svgColor,
        'icon-app':   svgIconApp,
        monochrome:   svgMono,
        'social-media': svgColor,
      };

  // Restore saved config
  useEffect(() => {
    loadStepData(brandId, 'logo').then((data) => {
      if (!data) return;
      if (data.shape)     setShape(data.shape as Shape);
      if (data.fontWeight) setWeight(data.fontWeight as Weight);
      if (data.type === 'uploaded' && data.logoUrl) {
        setUploadedDataUrl(data.logoUrl as string);
        setPath('own');
      } else if (data.type) {
        setPath('generate');
      }
    });
  }, [brandId]);

  function handleGeneratorChange(s: Shape, w: Weight) {
    setShape(s);
    setWeight(w);
  }

  function handleUploaded(dataUrl: string, score: number, isLight: boolean) {
    setUploadedDataUrl(dataUrl);
    setCoherenceScore(score);
    setIsLightLogo(isLight);
  }

  async function handleContinue(): Promise<boolean> {
    const isOwn       = path === 'own' && uploadedDataUrl;
    const isGenerated = path === 'generate';

    if (!isOwn && !isGenerated) return false;

    setSaving(true);
    try {
      const logoUrl = isOwn ? uploadedDataUrl! : svgToDataUrl(svgColor);

      await saveStepData(brandId, 'logo', {
        type:           isOwn ? 'uploaded' : 'generated',
        shape:          isOwn ? undefined : shape,
        fontWeight:     isOwn ? undefined : weight,
        logoUrl,
        isLightLogo:    isOwn ? (isLightLogo ?? undefined) : undefined,
        coherenceScore: isOwn ? coherenceScore ?? undefined : undefined,
        variants:       isOwn ? undefined : {
          principal:     svgToDataUrl(svgColor),
          logomark:      svgToDataUrl(svgColor),
          'icon-app':    svgToDataUrl(svgIconApp),
          monochrome:    svgToDataUrl(svgMono),
          'social-media':svgToDataUrl(svgColor),
        },
      });
      await advanceBrandStep(brandId, 'brief');
      setStepData('logo', { type: isOwn ? 'uploaded' : 'generated', logoUrl, isLightLogo: isLightLogo ?? undefined });
      markCompleted('logo');
      router.push(`/brand/${brandId}/wizard/brief`);
      return true;
    } catch {
      setSaving(false);
      setSaveError('No se pudo guardar. Comprueba tu conexión e inténtalo de nuevo.');
      return false;
    }
  }

  const logoIsReady = path === 'own' ? !!uploadedDataUrl : path === 'generate';

  return (
    <StepShell
      brandId={brandId}
      step="logo"
      stepNumber={1}
      title="Identidad Visual Primaria"
      description="Define el símbolo que representará tu marca en cada punto de contacto."
      saving={saving}
      errorMsg={saveError}
      onContinue={handleContinue}
    >

      {/* ── Path selector ─────────────────────────────────────────────── */}
      {path === 'select' && (
        <LogoPathSelector onSelect={setPath} />
      )}

      {/* ── Own logo: uploader ────────────────────────────────────────── */}
      {path === 'own' && (
        <LogoUploader
          brandName={brandName}
          primaryColor={primaryHex}
          onLogoSet={handleUploaded}
          onSwitchPath={() => setPath('select')}
        />
      )}

      {/* ── Generated logo: generator ────────────────────────────────── */}
      {path === 'generate' && (
        <LogoGenerator
          initials={initials}
          brandName={brandName}
          primaryColor={primaryHex}
          onSwitchPath={() => setPath('select')}
          onShapeChange={handleGeneratorChange}
        />
      )}

      {/* ── Live preview (shown when generating) ─────────────────────── */}
      {path === 'generate' && (
        <div>
          <p className="mb-3 text-sm font-medium text-fbc-dark">Vista previa</p>
          <div className="flex flex-wrap items-end gap-6">
            {[
              { svg: svgColor,  label: 'Color',   bg: 'bg-white' },
              { svg: svgDark,   label: 'Dark',    bg: 'bg-white' },
              { svg: svgWhite,  label: 'White',   bg: 'bg-gray-900' },
              { svg: svgMono,   label: 'Mono',    bg: 'bg-white' },
            ].map(({ svg, label, bg }) => (
              <div key={label} className="text-center">
                <div
                  className={`h-16 w-16 overflow-hidden rounded-xl shadow-md ${bg}`}
                  dangerouslySetInnerHTML={{ __html: svg }}
                />
                <p className="mt-1 text-[10px] text-fbc-gray">{label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── 6 variants grid ──────────────────────────────────────────── */}
      {logoIsReady && (
        <LogoVariantsGrid
          variants={variants}
          primaryColor={primaryHex}
          brandName={brandName}
          logoIsLight={isLightLogo ?? undefined}
        />
      )}

      {/* ── Momento WOW ──────────────────────────────────────────────── */}
      {logoIsReady && (
        <MomentoWow
          logoSvg={activeLogoSvg}
          logoDataUrl={activeLogoDataUrl}
          brandName={brandName}
          primaryColor={primaryHex}
          propuestaDeValor={propuestaDeValor}
        />
      )}

      {/* ── Export pack (generated only) ─────────────────────────────── */}
      {path === 'generate' && (
        <LogoExportPack
          brandName={brandName}
          svgColor={svgColor}
          svgDark={svgDark}
          svgMono={svgMono}
          primaryColor={primaryHex}
        />
      )}

    </StepShell>
  );
}
