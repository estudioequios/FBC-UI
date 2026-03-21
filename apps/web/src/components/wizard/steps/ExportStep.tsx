'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/auth';
import { useWizardStore } from '@/store/wizard';
import { useSubscription } from '@/hooks/useSubscription';

// ── Brand Book sections ──────────────────────────────────────────────────────

const BOOK_SECTIONS = [
  {
    num:   '01',
    title: 'Fundamentos',
    desc:  'Propósito, visión, propuesta de valor, diferenciador y arquetipo de marca.',
    icon:  '🎯',
  },
  {
    num:   '02',
    title: 'Personalidad y Voz',
    desc:  'Atributos de personalidad, tono de voz, dos y don\'ts de comunicación.',
    icon:  '💬',
  },
  {
    num:   '03',
    title: 'Identidad Visual',
    desc:  'Logo en 6 variantes, zonas de seguridad y usos correctos e incorrectos.',
    icon:  '◈',
  },
  {
    num:   '04',
    title: 'Sistema de Color',
    desc:  'Paleta primaria y secundaria, proporciones de uso y valores WCAG.',
    icon:  '●',
  },
  {
    num:   '05',
    title: 'Sistema Tipográfico',
    desc:  'Heading y body fonts, jerarquía, tamaños mínimos y pares recomendados.',
    icon:  'Aa',
  },
  {
    num:   '06',
    title: 'Aplicaciones',
    desc:  'Web, redes sociales, presentaciones y email: cómo aplicar la marca.',
    icon:  '📱',
  },
  {
    num:   '07',
    title: 'Reglas finales',
    desc:  'Checklist de coherencia, clasificación crítica/recomendación/ajustable.',
    icon:  '✓',
  },
] as const;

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
    desc:  'Abre la vista de impresión — selecciona "Guardar como PDF" en tu navegador.',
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
    desc:  'Brand Book completo editable en Microsoft Word y Google Docs (.doc).',
    pro:   true,
  },
  {
    key:   'zip',
    label: 'Assets de marca',
    icon:  '📦',
    desc:  'Paleta, tipografía, logo y voz en un JSON estructurado listo para tu equipo.',
    pro:   true,
  },
];

// ── Component ─────────────────────────────────────────────────────────────────

export function ExportStep({ brandId }: { brandId: string }) {
  const { steps }                          = useWizardStore();
  const { isPro, loading: planLoading }    = useSubscription();

  const [showUpsell,    setShowUpsell]    = useState(false);
  const [printing,      setPrinting]      = useState(false);
  const [toast,         setToast]         = useState('');
  const [expandedSec,   setExpandedSec]   = useState<string | null>(null);
  const [exportingToPE, setExportingToPE] = useState(false);
  const [peExportError, setPeExportError] = useState<string | null>(null);

  // Mark brand as 'ready' as soon as the export step is reached
  useEffect(() => {
    supabase
      .from('brands')
      .update({ status: 'ready', updated_at: new Date().toISOString() })
      .eq('id', brandId)
      .then(({ error }) => {
        if (error) console.warn('Could not mark brand as ready:', error.message);
      });
  }, [brandId]);

  const colors      = steps.colors?.data      as { primaryHex?: string }                          | null;
  const brief       = steps.brief?.data       as { name?: string; industry?: string; personality?: string[]; propuestaDeValor?: string } | null;
  const typography  = steps.typography?.data  as { headingFont?: string; bodyFont?: string }      | null;
  const logoData    = steps.logo?.data        as { logoUrl?: string; shape?: string }             | null;
  const voiceData   = steps.voice?.data       as { voiceProfile?: string }                        | null;
  const taglineData = steps.tagline?.data     as { selectedTagline?: string }                     | null;

  const primaryHex = colors?.primaryHex ?? '#FF3C5F';
  const brandName  = brief?.name        ?? 'Tu Marca';

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 4000);
  }

  // ── Client-side helpers ───────────────────────────────────────────────────

  /** Triggers a browser download from a Blob */
  function downloadBlob(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob);
    const a   = document.createElement('a');
    a.href     = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /** Slug helper for filenames */
  function slug(text: string) {
    return text.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  }

  /**
   * Genera y descarga un JSON con todos los assets de la marca.
   * Útil para integrar con otras herramientas o como referencia técnica.
   */
  function generateAssetsZip() {
    const name         = brandName;
    const taglineText  = taglineData?.selectedTagline ?? '';
    const headingFont  = typography?.headingFont      ?? 'Inter';
    const bodyFont     = typography?.bodyFont         ?? 'Inter';
    const voiceProfile = voiceData?.voiceProfile      ?? 'direct';
    const industry     = brief?.industry              ?? '';
    const personality  = brief?.personality           ?? [];
    const valueProp    = brief?.propuestaDeValor      ?? '';
    const logoUrl      = logoData?.logoUrl            ?? '';
    const logoShape    = logoData?.shape              ?? 'circle';

    const assets = {
      _info: {
        generatedBy: 'Fast-Brand Creator by Equios',
        exportedAt:  new Date().toISOString(),
        version:     '1.0',
      },
      brand: {
        name,
        tagline:    taglineText,
        industry,
        personality,
        valueProp,
      },
      colors: {
        primary:  primaryHex,
        note:     'Usa el color primario con generatePalette() de @fbc/brand-schema para obtener la paleta completa.',
      },
      typography: {
        headingFont,
        bodyFont,
        headingWeights: [700, 800],
        bodyWeights:    [400, 500],
        googleFontsUrl: `https://fonts.googleapis.com/css2?family=${encodeURIComponent(headingFont)}:wght@700;800&family=${encodeURIComponent(bodyFont)}:wght@400;500&display=swap`,
      },
      logo: {
        uploadedUrl: logoUrl || null,
        generatedShape: logoShape,
        note: logoUrl
          ? 'Logo subido por el usuario. Descárgalo desde la URL proporcionada.'
          : `Logo generado automáticamente (${logoShape}). Ver Brand Book para variantes SVG.`,
      },
      voice: {
        profile: voiceProfile,
      },
    };

    const json = JSON.stringify(assets, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    downloadBlob(blob, `${slug(name)}-brand-assets.json`);
    showToast('✓ Assets descargados como JSON');
  }

  /**
   * Genera y descarga un documento Word (.doc) con el Brand Book completo.
   * Usa HTML con MIME type de Word — compatible con Microsoft Word y Google Docs.
   */
  function generateDocx() {
    const name         = brandName;
    const taglineText  = taglineData?.selectedTagline ?? '';
    const headingFont  = typography?.headingFont      ?? 'Inter';
    const bodyFont     = typography?.bodyFont         ?? 'Inter';
    const voiceProfile = voiceData?.voiceProfile      ?? 'direct';
    const industry     = brief?.industry              ?? '';
    const personality  = (brief?.personality ?? []).join(', ');
    const valueProp    = brief?.propuestaDeValor      ?? '';

    const VOICE_LABELS: Record<string, string> = {
      direct:        'Directa y Concisa',
      inspirational: 'Inspiracional',
      technical:     'Técnica y Precisa',
      friendly:      'Cercana y Empática',
      playful:       'Juguetona y Vibrante',
      luxury:        'Lujosa y Exclusiva',
    };

    const html = `
<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="UTF-8">
  <title>Brand Book · ${name}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=${encodeURIComponent(headingFont)}:wght@700&family=${encodeURIComponent(bodyFont)}:wght@400;500&display=swap');
    body    { font-family: "${bodyFont}", Arial, sans-serif; color: #333; margin: 60px 80px; }
    h1      { font-family: "${headingFont}", Arial, sans-serif; color: ${primaryHex}; font-size: 42pt; margin-bottom: 4px; }
    h2      { font-family: "${headingFont}", Arial, sans-serif; color: ${primaryHex}; font-size: 22pt; margin-top: 40px; padding-bottom: 8px; border-bottom: 3px solid ${primaryHex}; }
    h3      { font-family: "${headingFont}", Arial, sans-serif; color: #333; font-size: 14pt; margin-top: 24px; }
    p       { font-size: 12pt; line-height: 1.7; margin: 8px 0; }
    .tagline      { font-size: 18pt; color: #666; font-style: italic; margin-top: 8px; }
    .label        { font-size: 9pt; font-weight: bold; text-transform: uppercase; letter-spacing: 2px; color: #999; margin-top: 20px; margin-bottom: 6px; }
    .chip         { background: ${primaryHex}22; color: ${primaryHex}; border-radius: 20px; padding: 4px 14px; margin: 3px; display: inline-block; font-size: 10pt; font-weight: 500; }
    .chip-outline { border: 1.5px solid ${primaryHex}; color: ${primaryHex}; border-radius: 20px; padding: 4px 14px; margin: 3px; display: inline-block; font-size: 10pt; }
    .color-row    { display: flex; gap: 16px; margin-top: 16px; flex-wrap: wrap; }
    .color-box    { width: 120px; }
    .color-swatch { width: 120px; height: 60px; border-radius: 8px; }
    .mono         { font-family: "Courier New", monospace; font-size: 10pt; color: #555; }
    .rule-ok  { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 16px; margin-bottom: 12px; }
    .rule-no  { background: #fef2f2; border: 1px solid #fecaca; border-radius: 8px; padding: 16px; margin-bottom: 12px; }
    .rule-ok p { color: #15803d; font-weight: bold; font-size: 10pt; text-transform: uppercase; margin-bottom: 8px; }
    .rule-no p { color: #b91c1c; font-weight: bold; font-size: 10pt; text-transform: uppercase; margin-bottom: 8px; }
    .rule-ok li, .rule-no li { font-size: 11pt; color: #374151; margin: 6px 0; }
    .footer { margin-top: 60px; border-top: 1px solid #e5e7eb; padding-top: 20px; color: #9ca3af; font-size: 9pt; text-align: center; }
    ul { padding-left: 20px; }
    @page { margin: 2cm; }
  </style>
</head>
<body>

<!-- COVER -->
<h1>${name}</h1>
${taglineText ? `<p class="tagline">${taglineText}</p>` : ''}
${industry    ? `<p style="margin-top:12px"><span class="mono">Industria:</span> ${industry}</p>` : ''}
<p style="margin-top:4px;font-size:10pt;color:#aaa">Brand Book generado con Fast-Brand Creator by Equios · ${new Date().getFullYear()}</p>
<hr style="border:none;border-top:1px solid #eee;margin:40px 0">

<!-- 01 FUNDAMENTOS -->
<h2>01 · Fundamentos de Marca</h2>
<p class="label">Nombre</p>
<p style="font-family:'${headingFont}',Arial,sans-serif;font-size:24pt;font-weight:700;color:${primaryHex}">${name}</p>
${taglineText ? `<p class="label">Tagline</p><p style="font-size:14pt;font-style:italic;color:#555">${taglineText}</p>` : ''}
${industry    ? `<p class="label">Industria</p><p>${industry}</p>` : ''}
${personality ? `<p class="label">Personalidad</p><p>${personality.split(', ').map((t: string) => `<span class="chip">${t}</span>`).join(' ')}</p>` : ''}
${valueProp   ? `<p class="label">Propuesta de valor</p><p>${valueProp}</p>` : ''}

<!-- 02 PERSONALIDAD Y VOZ -->
<h2>02 · Personalidad y Voz</h2>
<p class="label">Perfil de voz</p>
<p style="font-size:18pt;font-weight:700;color:#111">${VOICE_LABELS[voiceProfile] ?? voiceProfile}</p>
<h3>Cómo comunicar</h3>
<ul>
  <li>Usa lenguaje claro y directo, sin tecnicismos innecesarios</li>
  <li>Habla de los beneficios, no solo de las características</li>
  <li>Mantén un tono consistente en todos los canales</li>
</ul>
<h3>Qué evitar</h3>
<ul>
  <li>No uses términos vagos que no diferencien tu marca</li>
  <li>No cambies el tono de voz de forma radical entre canales</li>
  <li>No uses jerga que tu audiencia no reconozca</li>
</ul>

<!-- 03 IDENTIDAD VISUAL -->
<h2>03 · Identidad Visual</h2>
<p>El logomark generado usa la forma <strong>${logoData?.shape ?? 'circle'}</strong> con el color primario de la marca.</p>
<p>Ver el Brand Book online para las 3 variantes SVG descargables (color, dark, white).</p>
<p class="label">Regla de espacio libre</p>
<p>Mantén un espacio libre mínimo equivalente a la altura de una inicial alrededor del logo en todos los usos. Tamaño mínimo digital: 24px · Tamaño mínimo print: 8mm.</p>

<!-- 04 SISTEMA DE COLOR -->
<h2>04 · Sistema de Color</h2>
<p class="label">Color primario</p>
<div class="color-row">
  <div class="color-box">
    <div class="color-swatch" style="background:${primaryHex}"></div>
    <p class="mono" style="margin-top:4px">${primaryHex.toUpperCase()}</p>
    <p style="font-size:10pt;color:#777;margin:2px 0">Primario</p>
  </div>
</div>
<p style="margin-top:16px;font-size:11pt;color:#555">Ver el Brand Book online para la paleta completa con valores Hex, RGB y HSL de los 6 tokens de color.</p>

<!-- 05 SISTEMA TIPOGRÁFICO -->
<h2>05 · Sistema Tipográfico</h2>
<table style="width:100%;border-collapse:collapse">
  <tr>
    <td style="padding:16px;border:1px solid #e5e7eb;border-radius:8px;width:50%;vertical-align:top">
      <p class="label">Titular</p>
      <p style="font-family:'${headingFont}',Arial,sans-serif;font-size:28pt;font-weight:700;color:#111;margin:8px 0">${name}</p>
      <p class="mono">${headingFont} · Bold (700)</p>
      <p style="font-size:10pt;color:#777">H1 — 48px · H2 — 36px · H3 — 24px</p>
    </td>
    <td style="padding:16px;border:1px solid #e5e7eb;width:50%;vertical-align:top">
      <p class="label">Cuerpo</p>
      <p style="font-family:'${bodyFont}',Arial,sans-serif;font-size:12pt;line-height:1.7;color:#555;margin:8px 0">La tipografía define cómo tu marca habla sin palabras. Una buena elección genera confianza, legibilidad y coherencia.</p>
      <p class="mono">${bodyFont} · Regular (400) · 16px · 1.6 leading</p>
    </td>
  </tr>
</table>

<!-- 06 APLICACIONES -->
<h2>06 · Aplicaciones</h2>
<h3>Web &amp; Digital</h3>
<ul>
  <li>Color primario <span class="mono">${primaryHex}</span> solo para CTAs y acciones</li>
  <li>${headingFont} para H1–H3, mínimo 24px en desktop</li>
  <li>Fondo blanco o Light para secciones de contenido</li>
</ul>
<h3>Redes Sociales</h3>
<ul>
  <li>Avatar: logo sobre fondo de color primario</li>
  <li>Feed: mínimo 20% de margen interior en posts</li>
  <li>Stories: logo centrado, fondo de marca</li>
</ul>
<h3>Impreso &amp; Presentaciones</h3>
<ul>
  <li>Tamaño mínimo de logo: 20mm de ancho</li>
  <li>Color primario al 100%, sin tramado o degradé</li>
  <li>Fuente de cuerpo mínima: 9pt en impreso</li>
</ul>

<!-- 07 REGLAS FINALES -->
<h2>07 · Reglas finales</h2>
<div class="rule-ok">
  <p>✓ Colores — Sí</p>
  <ul>
    <li>Usar <span class="mono">${primaryHex}</span> solo para CTAs y elementos de acción</li>
    <li>Color Dark para textos principales (ratio WCAG AAA)</li>
    <li>Color Light para fondos de secciones y tarjetas</li>
  </ul>
</div>
<div class="rule-no">
  <p>✗ Colores — No</p>
  <ul>
    <li>No usar el primario en más del 30% de la superficie</li>
    <li>No combinar primario + acento en el mismo elemento</li>
    <li>No agregar colores externos a la paleta definida</li>
  </ul>
</div>
<div class="rule-ok">
  <p>✓ Tipografía — Sí</p>
  <ul>
    <li>${headingFont} para H1–H3, peso 700 o superior</li>
    <li>${bodyFont} para cuerpo, peso 400. Leading 1.5–1.75</li>
    <li>Máximo 3 tamaños de fuente por pantalla o página</li>
  </ul>
</div>
<div class="rule-no">
  <p>✗ Tipografía — No</p>
  <ul>
    <li>No mezclar más de 2 familias tipográficas</li>
    <li>No usar todo en mayúsculas en cuerpo de texto</li>
    <li>No sustituir las fuentes definidas sin aprobación</li>
  </ul>
</div>

<div class="footer">
  Brand Book de <strong>${name}</strong> · Generado con Fast-Brand Creator by Equios · ${new Date().getFullYear()}
</div>

</body>
</html>`;

    const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
    downloadBlob(blob, `${slug(name)}-brand-book.doc`);
    showToast('✓ Brand Book descargado — ábrelo con Word o Google Docs');
  }

  function openPreviewAndPrint(url: string) {
    // La página de preview es un Client Component que carga datos de Supabase
    // en useEffect. El evento 'load' se dispara ANTES de que los datos estén
    // listos, por eso usamos ?autoPrint=1 para que la propia página imprima
    // desde dentro una vez que los datos y las fuentes estén cargados.
    const separator = url.includes('?') ? '&' : '?';
    const win = window.open(`${url}${separator}autoPrint=1`, '_blank');
    if (!win) {
      // Popup bloqueado por el navegador
      showToast('Permite ventanas emergentes en tu navegador para exportar el PDF.');
    }
    // Reseteamos el estado inmediatamente — la impresión ocurre en la pestaña nueva
    setPrinting(false);
  }

  // ── Exportar a P&E (Equios Suite deep-link) ───────────────────────────────
  async function handleExportToPE() {
    setExportingToPE(true);
    setPeExportError(null);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error('Sesión expirada. Recargá la página.');

      const apiUrl = process.env.NEXT_PUBLIC_FBC_API_URL ?? 'http://localhost:3001';
      const res = await fetch(`${apiUrl}/brands/${brandId}/generate-export-link`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${session.access_token}` },
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        const code = (body as { error?: string }).error ?? 'ERROR';
        throw new Error(
          code === 'BRAND_NOT_FOUND'
            ? 'Brand no encontrada.'
            : 'No se pudo generar el link. Intentá de nuevo.',
        );
      }

      const { url } = await res.json() as { url: string };
      // Redirect browser to P&E callback — token expires in 15 min
      window.location.href = url;
    } catch (err) {
      setPeExportError(err instanceof Error ? err.message : 'Error inesperado');
      setExportingToPE(false);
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

    // DOCX / ZIP — generación client-side (no requiere Inngest)
    if (fmt.key === 'zip') {
      generateAssetsZip();
      return;
    }

    if (fmt.key === 'docx') {
      generateDocx();
      return;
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
            11
          </span>
          <p className="text-xs font-medium uppercase tracking-wider text-fbc-gray">
            Paso 11 de 11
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
            <span className="rounded-full bg-fbc-violet/10 px-2.5 py-0.5 text-xs font-bold text-fbc-violet">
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
                  : 'border-gray-100 bg-white hover:border-fbc-violet/30 hover:shadow-sm'
              }`}
            >
              <span className="text-2xl">{fmt.icon}</span>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className={`font-semibold ${isLocked ? 'text-fbc-gray' : 'text-fbc-dark'}`}>
                    {fmt.label}
                  </p>
                  {fmt.pro && isLocked && (
                    <span className="rounded-full bg-fbc-violet/10 px-2 py-0.5 text-[10px] font-bold text-fbc-violet">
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
                    ? 'border border-fbc-violet text-fbc-violet hover:bg-fbc-violet/5'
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
                  : fmt.key === 'pdf' || fmt.key === 'pdf-pro'
                  ? 'Abrir PDF'
                  : 'Descargar'}
              </button>
            </div>
          );
        })}
      </div>

      {/* ── Brand Book TOC ───────────────────────────────────────────── */}
      <div className="rounded-xl border border-gray-100 bg-white overflow-hidden">
        <div className="border-b border-gray-100 px-5 py-3">
          <p className="text-sm font-semibold text-fbc-dark">Contenido del Brand Book</p>
          <p className="text-xs text-fbc-gray">7 secciones · Preview antes de exportar</p>
        </div>
        <div className="divide-y divide-gray-50">
          {BOOK_SECTIONS.map((sec) => {
            const isOpen = expandedSec === sec.num;
            return (
              <div key={sec.num}>
                <button
                  type="button"
                  onClick={() => setExpandedSec(isOpen ? null : sec.num)}
                  className="flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-gray-50 transition"
                >
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: primaryHex }}
                  >
                    {sec.num}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-fbc-dark">{sec.title}</span>
                      <span className="text-base">{sec.icon}</span>
                    </div>
                  </div>
                  <span className="shrink-0 text-fbc-gray">{isOpen ? '▾' : '▸'}</span>
                </button>
                {isOpen && (
                  <div className="border-t border-gray-50 bg-gray-50/70 px-5 py-3">
                    <p className="text-xs text-fbc-gray">{sec.desc}</p>
                    <p className="mt-2 text-[10px] text-fbc-gray/60">
                      Esta sección se incluirá en el PDF exportado.
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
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
            className="shrink-0 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-fbc-dark transition hover:border-fbc-violet hover:text-fbc-violet"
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
            className="shrink-0 text-xs text-fbc-violet hover:underline"
          >
            Copiar
          </button>
        </div>
      </div>

      {/* ── Exportar a P&E (Equios Suite) ───────────────────────────── */}
      <div
        className="rounded-xl border-2 overflow-hidden"
        style={{ borderColor: `${primaryHex}40` }}
      >
        {/* Header strip */}
        <div
          className="px-5 py-3 flex items-center gap-3"
          style={{ background: `linear-gradient(135deg, ${primaryHex}15, ${primaryHex}08)` }}
        >
          <span className="text-2xl">⚡</span>
          <div>
            <p className="font-semibold text-fbc-dark text-sm">
              Llevar a P&amp;E by Equios
            </p>
            <p className="text-[11px] text-fbc-gray mt-0.5">
              Aplica tu brandbook en el sistema de ejecución de marketing
            </p>
          </div>
          <span
            className="ml-auto shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white"
            style={{ backgroundColor: primaryHex }}
          >
            SUITE
          </span>
        </div>

        {/* Body */}
        <div className="bg-white px-5 py-4">
          <ul className="space-y-1.5 mb-4">
            {[
              'Content Agent usa tu voz exacta al generar copy',
              'Colores y guidelines aplicados automáticamente',
              'Sin copy-paste de tokens — un solo click',
            ].map((feat) => (
              <li key={feat} className="flex items-center gap-2 text-xs text-fbc-gray">
                <span className="font-bold" style={{ color: primaryHex }}>✓</span>
                {feat}
              </li>
            ))}
          </ul>

          {peExportError && (
            <div className="mb-3 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-600">
              {peExportError}
            </div>
          )}

          <button
            type="button"
            onClick={handleExportToPE}
            disabled={exportingToPE}
            className="w-full rounded-xl py-3 text-sm font-bold text-white transition hover:opacity-90 disabled:opacity-60 flex items-center justify-center gap-2"
            style={{ backgroundColor: primaryHex }}
          >
            {exportingToPE ? (
              <>
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Conectando con P&amp;E...
              </>
            ) : (
              <>Exportar a P&amp;E by Equios →</>
            )}
          </button>
          <p className="mt-2 text-center text-[10px] text-fbc-gray/60">
            El link expira en 15 minutos · Necesitás una cuenta en P&amp;E
          </p>
        </div>
      </div>

      {/* ── Back to dashboard ────────────────────────────────────────── */}
      <div className="flex justify-center">
        <Link
          href="/dashboard"
          className="text-sm text-fbc-gray underline underline-offset-2 hover:text-fbc-violet"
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
                'Brand Book editable en Word / Google Docs (.doc)',
                'JSON de assets: paleta, tipografía, logo y voz',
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
                className="block w-full rounded-xl border border-gray-200 py-3 text-center text-sm font-medium text-fbc-gray transition hover:border-fbc-violet hover:text-fbc-violet"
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
