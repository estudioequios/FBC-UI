'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';
import { generatePalette, hexToHsl } from '@fbc/brand-schema';
import type { ColorHarmony } from '@fbc/brand-schema';
import type { ColorProportions } from '@fbc/types';
import { ImageColorExtractor } from './colors/ImageColorExtractor';
import { PaletteHarmonySelector } from './colors/PaletteHarmonySelector';
import { ColorProportionsEditor } from './colors/ColorProportionsEditor';

// ── Color groups ──────────────────────────────────────────────────────────────

interface ColorEntry { hex: string; label: string; }
interface ColorGroup  { id: string; label: string; colors: ColorEntry[]; }

const COLOR_GROUPS: ColorGroup[] = [
  {
    id: 'energeticos', label: 'Energeticos',
    colors: [
      { hex: '#FF3C5F', label: 'Coral' },      { hex: '#FF6B35', label: 'Naranja' },
      { hex: '#E63946', label: 'Rojo Audaz' },  { hex: '#EF233C', label: 'Rojo Intenso' },
      { hex: '#FF4D6D', label: 'Rosa Fuego' },  { hex: '#FB5607', label: 'Naranja Vivo' },
    ],
  },
  {
    id: 'profesionales', label: 'Profesionales',
    colors: [
      { hex: '#0066CC', label: 'Azul Confianza' }, { hex: '#1D3557', label: 'Azul Marino' },
      { hex: '#5B5BD6', label: 'Violeta Digital' }, { hex: '#4361EE', label: 'Azul Royal' },
      { hex: '#3A0CA3', label: 'Indigo Profundo' }, { hex: '#023E8A', label: 'Azul Noche' },
    ],
  },
  {
    id: 'creativos', label: 'Creativos',
    colors: [
      { hex: '#8338EC', label: 'Morado' },       { hex: '#6C63FF', label: 'Violeta Pop' },
      { hex: '#C77DFF', label: 'Lavanda' },       { hex: '#F72585', label: 'Magenta' },
      { hex: '#7209B7', label: 'V. Oscuro' },     { hex: '#B5179E', label: 'Fucsia' },
    ],
  },
  {
    id: 'naturales', label: 'Naturales',
    colors: [
      { hex: '#00C896', label: 'Verde' },         { hex: '#2EC4B6', label: 'Teal' },
      { hex: '#06D6A0', label: 'Menta' },         { hex: '#40916C', label: 'Bosque' },
      { hex: '#52B788', label: 'Sage' },           { hex: '#009B72', label: 'Verde Premium' },
    ],
  },
  {
    id: 'oscuros', label: 'Oscuros',
    colors: [
      { hex: '#1A1A2E', label: 'Dark Premium' },  { hex: '#16213E', label: 'Medianoche' },
      { hex: '#0F3460', label: 'Abismo' },         { hex: '#212529', label: 'Carbon' },
      { hex: '#1B1F3A', label: 'Indigo Dark' },    { hex: '#2D1B69', label: 'Violeta Dark' },
    ],
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export function ColorsStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted } = useWizardStore();

  const [primaryHex,      setPrimaryHex]      = useState('#5B5BD6');
  const [harmony,         setHarmony]         = useState<ColorHarmony>('default');
  const [activeGroup,     setActiveGroup]     = useState('profesionales');
  const [hoveredHex,      setHoveredHex]      = useState<string | null>(null);
  const [customHexInput,  setCustomHexInput]  = useState('#5B5BD6');
  const [swatchOverrides, setSwatchOverrides] = useState<Record<string, string>>({});
  const [colorProportions, setColorProportions] = useState<ColorProportions | undefined>(undefined);
  const [showProportions, setShowProportions] = useState(false);
  const [saving,          setSaving]          = useState(false);
  const [saveError,       setSaveError]       = useState('');

  // Live palette uses hovered color (preview) or committed color
  const displayHex = hoveredHex ?? primaryHex;
  const palette = generatePalette(displayHex, harmony);
  const swatches = [
    { token: palette.primary,       role: 'Primario',    swatchKey: 'primary' },
    { token: palette.secondary,     role: 'Secundario',  swatchKey: 'secondary' },
    { token: palette.accent,        role: 'Acento',      swatchKey: 'accent' },
    { token: palette.neutral.dark,  role: 'Dark',        swatchKey: 'neutral-dark' },
    { token: palette.neutral.mid,   role: 'Mid',         swatchKey: 'neutral-mid' },
    { token: palette.neutral.light, role: 'Light',       swatchKey: 'background' },
  ].map((s) => ({
    ...s,
    hex: swatchOverrides[s.swatchKey] ?? s.token.hex,
  }));

  const paletteColorMap: Record<string, string> = {
    primary:    swatchOverrides['primary']     ?? palette.primary.hex,
    secondary:  swatchOverrides['secondary']   ?? palette.secondary.hex,
    accent:     swatchOverrides['accent']      ?? palette.accent.hex,
    neutral:    swatchOverrides['neutral-mid'] ?? palette.neutral.mid.hex,
    background: swatchOverrides['background']  ?? palette.background.hex,
  };

  useEffect(() => {
    loadStepData(brandId, 'colors').then((data) => {
      if (!data) return;
      const d = data as Record<string, unknown>;
      if (d.primaryHex && typeof d.primaryHex === 'string') {
        setPrimaryHex(d.primaryHex);
        setCustomHexInput(d.primaryHex);
      }
      if (d.harmony) setHarmony(d.harmony as ColorHarmony);
      if (d.swatchOverrides) setSwatchOverrides(d.swatchOverrides as Record<string, string>);
      if (d.colorProportions) setColorProportions(d.colorProportions as ColorProportions);
    });
  }, [brandId]);

  const handleColorInput = useCallback((hex: string) => {
    if (/^#[0-9A-Fa-f]{6}$/.test(hex)) {
      setPrimaryHex(hex);
      setCustomHexInput(hex);
    }
  }, []);

  function selectColor(hex: string) {
    setPrimaryHex(hex);
    setCustomHexInput(hex);
  }

  function handleRegenerate() {
    // Cycle through harmonies
    const modes: ColorHarmony[] = ['default', 'analogous', 'complementary', 'triadic', 'split-complementary'];
    const idx = modes.indexOf(harmony);
    setHarmony(modes[(idx + 1) % modes.length]!);
  }

  async function handleContinue(): Promise<boolean> {
    setSaving(true);
    try {
      const data = {
        primaryHex,
        paletteGenerated: true,
        harmony,
        swatchOverrides: Object.keys(swatchOverrides).length > 0 ? swatchOverrides : undefined,
        colorProportions,
      };
      await saveStepData(brandId, 'colors', data);
      await advanceBrandStep(brandId, 'typography');
      setStepData('colors', data);
      markCompleted('colors');
      router.push(`/brand/${brandId}/wizard/typography`);
      return true;
    } catch {
      setSaving(false);
      setSaveError('No se pudo guardar. Comprueba tu conexión e inténtalo de nuevo.');
      return false;
    }
  }

  function contrastLabel(ratio: number): { label: string; cls: string } {
    if (ratio >= 7)   return { label: 'AAA', cls: 'text-green-600 bg-green-50' };
    if (ratio >= 4.5) return { label: 'AA',  cls: 'text-green-600 bg-green-50' };
    if (ratio >= 3)   return { label: 'AA·', cls: 'text-yellow-600 bg-yellow-50' };
    return              { label: 'No',  cls: 'text-red-500 bg-red-50' };
  }

  const currentGroup = COLOR_GROUPS.find((g) => g.id === activeGroup) ?? COLOR_GROUPS[1]!;

  return (
    <StepShell brandId={brandId} step="colors" stepNumber={4}
      title="Paleta de colores"
      description="Primero elige tu color primario, luego define cómo se construye tu paleta completa."
      saving={saving} errorMsg={saveError} onContinue={handleContinue}
    >

      {/* ═══════════════════════════════════════════════════════════════════
          SECCIÓN A — Selecciona tu color primario
      ══════════════════════════════════════════════════════════════════════ */}
      <section>
        <div className="mb-3 flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-fbc-violet text-[11px] font-bold text-white">
            A
          </span>
          <h3 className="text-sm font-semibold text-fbc-dark">Selecciona tu color primario</h3>
          {primaryHex && (
            <span
              className="flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
              style={{ backgroundColor: primaryHex + '22', color: primaryHex }}
            >
              <span
                className="inline-block h-2.5 w-2.5 rounded-full border border-white/50"
                style={{ backgroundColor: primaryHex }}
              />
              Color primario · {primaryHex.toUpperCase()}
            </span>
          )}
        </div>

        {/* Image color extractor */}
        <ImageColorExtractor
          onColorsExtracted={(colors) => {
            if (colors.length > 0) selectColor(colors[0]!);
          }}
          onSelectColor={selectColor}
        />

        {/* Group tabs */}
        <div className="mt-4 flex flex-wrap gap-2">
          {COLOR_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setActiveGroup(g.id)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                activeGroup === g.id
                  ? 'bg-fbc-violet text-white shadow-sm'
                  : 'border border-gray-200 text-fbc-gray hover:border-fbc-violet hover:text-fbc-violet'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        {/* Color chip grid */}
        <div className="mt-3 grid grid-cols-6 gap-2">
          {currentGroup.colors.map((c) => (
            <button
              key={c.hex}
              type="button"
              title={`${c.label} — ${c.hex}`}
              onMouseEnter={() => setHoveredHex(c.hex)}
              onMouseLeave={() => setHoveredHex(null)}
              onTouchStart={() => selectColor(c.hex)}
              onClick={() => selectColor(c.hex)}
              className={`relative flex h-14 w-full flex-col items-center justify-end rounded-xl pb-1 transition hover:scale-105 ${
                primaryHex === c.hex ? 'ring-2 ring-fbc-violet ring-offset-2' : ''
              }`}
              style={{ backgroundColor: c.hex }}
            >
              <span className="text-[9px] font-bold uppercase tracking-wide text-white drop-shadow-sm">
                {c.label}
              </span>
              {primaryHex === c.hex && (
                <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-white/90 text-[9px] text-fbc-violet">
                  ✓
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Custom color picker — "Afina tu color primario" */}
        <div className="mt-4 flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4">
          <label className="relative shrink-0 cursor-pointer">
            <div
              className="h-12 w-12 rounded-lg border-2 border-white shadow-md ring-1 ring-gray-200 transition-colors duration-200"
              style={{ backgroundColor: customHexInput }}
            />
            <input
              type="color"
              value={customHexInput}
              onChange={(e) => {
                setCustomHexInput(e.target.value);
                handleColorInput(e.target.value);
              }}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              title="Abrir selector de color"
            />
          </label>

          <div className="flex-1">
            <p className="mb-0.5 text-xs font-semibold text-fbc-dark">Afina tu color primario</p>
            <p className="mb-1.5 text-[10px] text-fbc-gray">Escribe un código HEX o haz clic en la muestra para abrir el selector</p>
            <input
              type="text"
              value={customHexInput}
              maxLength={7}
              placeholder="#000000"
              onChange={(e) => {
                const v = e.target.value.startsWith('#') ? e.target.value : '#' + e.target.value;
                setCustomHexInput(v);
                if (/^#[0-9A-Fa-f]{6}$/.test(v)) setPrimaryHex(v);
              }}
              className="w-full rounded-lg border border-gray-200 px-3 py-1.5 font-mono text-sm font-semibold text-fbc-dark outline-none transition focus:border-fbc-violet focus:ring-2 focus:ring-fbc-violet/20"
            />
          </div>

          <div className="shrink-0 text-right">
            <p className="text-[10px] uppercase tracking-wider text-fbc-gray">HSL</p>
            <p className="font-mono text-xs font-medium text-fbc-dark">
              {Object.values(hexToHsl(displayHex)).join(', ')}
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECCIÓN B — Define tu paleta final
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="border-t border-gray-100 pt-6">
        <div className="mb-3 flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-fbc-violet text-[11px] font-bold text-white">
            B
          </span>
          <h3 className="text-sm font-semibold text-fbc-dark">Define tu paleta final</h3>
        </div>
        <p className="mb-4 text-xs text-fbc-gray">
          Elige cómo se relacionan los colores de tu paleta. Esto define secondary, acento y fondos.
        </p>

        {/* Harmony selector */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <PaletteHarmonySelector value={harmony} onChange={setHarmony} />
          <button
            type="button"
            onClick={handleRegenerate}
            className="rounded-full border border-fbc-violet px-3 py-1.5 text-xs font-semibold text-fbc-violet transition hover:bg-fbc-violet hover:text-white"
          >
            Siguiente combinación
          </button>
        </div>

        {/* Palette preview — always labeled clearly as "Paleta de marca completa" */}
        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold text-fbc-dark">
              Tu paleta de marca completa
            </p>
            <span className="font-mono text-xs font-semibold text-fbc-gray">
              Base: {displayHex.toUpperCase()}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {swatches.map(({ token, role, swatchKey, hex }) => {
              const contrast = contrastLabel(token.wcagRatio);
              const isOverridden = !!swatchOverrides[swatchKey];
              return (
                <div key={role} className="group overflow-hidden rounded-xl border border-gray-100 transition-all duration-200">
                  <label className="relative block h-12 cursor-pointer transition-colors duration-200" style={{ backgroundColor: hex }}>
                    <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                      <span className="rounded-full bg-black/30 px-1.5 py-0.5 text-[9px] font-bold text-white">✏</span>
                    </span>
                    <input
                      type="color"
                      value={hex}
                      onChange={(e) => setSwatchOverrides((prev) => ({ ...prev, [swatchKey]: e.target.value }))}
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                      title={`Editar ${role}`}
                    />
                  </label>
                  <div className="flex items-center justify-between bg-white px-2 py-1.5">
                    <div>
                      <p className="text-[10px] font-semibold text-fbc-dark">
                        {role}{isOverridden && <span className="ml-1 text-fbc-violet">*</span>}
                      </p>
                      <p className="font-mono text-[9px] text-fbc-gray">{hex}</p>
                    </div>
                    <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-bold ${contrast.cls}`}>
                      {contrast.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-1.5 flex items-center justify-between">
            <p className="text-[10px] text-fbc-gray">Contraste WCAG con blanco. AA ≥ 4.5 · AAA ≥ 7 · Haz clic en cualquier color para editarlo</p>
            {Object.keys(swatchOverrides).length > 0 && (
              <button
                type="button"
                onClick={() => setSwatchOverrides({})}
                className="ml-2 shrink-0 text-[10px] text-fbc-gray underline hover:text-red-500"
              >
                Restablecer
              </button>
            )}
          </div>
        </div>

        {/* Advanced proportions */}
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowProportions(!showProportions)}
            className="text-xs font-medium text-fbc-violet hover:underline"
          >
            {showProportions ? '▾ Ocultar proporciones avanzadas' : '▸ Ajustar proporciones de uso'}
          </button>
          {showProportions && (
            <div className="mt-3">
              <ColorProportionsEditor
                value={colorProportions}
                onChange={setColorProportions}
                palette={paletteColorMap}
              />
            </div>
          )}
        </div>
      </section>

    </StepShell>
  );
}
