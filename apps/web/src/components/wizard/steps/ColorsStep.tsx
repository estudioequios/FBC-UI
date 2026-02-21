'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/store/wizard';
import { StepShell } from '@/components/wizard/StepShell';
import { saveStepData, advanceBrandStep, loadStepData } from '@/lib/wizard';
import { generatePalette, hslToHex, hexToHsl } from '@fbc/brand-schema';

// ── Curated starting colors ───────────────────────────────────────────────────

const SUGGESTED_COLORS = [
  { hex: '#FF3C5F', label: 'Coral Energético' },
  { hex: '#6C63FF', label: 'Violeta Digital' },
  { hex: '#00C896', label: 'Verde Crecimiento' },
  { hex: '#FF6B35', label: 'Naranja Disruptivo' },
  { hex: '#0066CC', label: 'Azul Confianza' },
  { hex: '#FFB800', label: 'Amarillo Optimismo' },
  { hex: '#1A1A2E', label: 'Dark Premium' },
  { hex: '#E63946', label: 'Rojo Audaz' },
  { hex: '#2EC4B6', label: 'Teal Innovador' },
  { hex: '#8338EC', label: 'Morado Creativo' },
  { hex: '#06D6A0', label: 'Menta Fresca' },
  { hex: '#EF233C', label: 'Rojo Intenso' },
];

// ─── Component ────────────────────────────────────────────────────────────────

export function ColorsStep({ brandId }: { brandId: string }) {
  const router = useRouter();
  const { setStepData, markCompleted } = useWizardStore();
  const [primaryHex, setPrimaryHex] = useState('#FF3C5F');
  const [saving, setSaving] = useState(false);

  // Derived palette from primary color
  const palette = generatePalette(primaryHex);
  const swatches = [
    { token: palette.primary,           role: 'Primario' },
    { token: palette.secondary,         role: 'Secundario' },
    { token: palette.accent,            role: 'Acento' },
    { token: palette.neutral.dark,      role: 'Dark' },
    { token: palette.neutral.mid,       role: 'Mid' },
    { token: palette.neutral.light,     role: 'Light' },
  ];

  useEffect(() => {
    loadStepData(brandId, 'colors').then((data) => {
      if (data?.primaryHex) setPrimaryHex(data.primaryHex);
    });
  }, [brandId]);

  const handleColorInput = useCallback((hex: string) => {
    // Validate it's a real hex before updating
    if (/^#[0-9A-Fa-f]{6}$/.test(hex)) setPrimaryHex(hex);
  }, []);

  async function handleContinue(): Promise<boolean> {
    setSaving(true);
    try {
      const paletteData: Record<string, { hex: string; role: string }> = {};
      swatches.forEach(({ token, role }) => { paletteData[role] = { hex: token.hex, role }; });

      await saveStepData(brandId, 'colors', {
        primaryHex,
        paletteGenerated: true,
      });
      await advanceBrandStep(brandId, 'typography');
      setStepData('colors', { primaryHex, paletteGenerated: true });
      markCompleted('colors');
      router.push(`/brand/${brandId}/wizard/typography`);
      return true;
    } catch {
      setSaving(false);
      return false;
    }
  }

  // Contrast rating
  function contrastLabel(ratio: number): { label: string; cls: string } {
    if (ratio >= 7)   return { label: 'AAA', cls: 'text-green-600 bg-green-50' };
    if (ratio >= 4.5) return { label: 'AA',  cls: 'text-green-600 bg-green-50' };
    if (ratio >= 3)   return { label: 'AA·', cls: 'text-yellow-600 bg-yellow-50' };
    return              { label: 'No', cls: 'text-red-500 bg-red-50' };
  }

  return (
    <StepShell brandId={brandId} step="colors" stepNumber={3}
      title="Paleta de colores"
      description="Elige tu color primario y generaremos una paleta completa y equilibrada."
      saving={saving} onContinue={handleContinue}
    >
      {/* Suggested colors */}
      <div>
        <p className="mb-3 text-sm font-medium text-fbc-dark">Colores sugeridos</p>
        <div className="grid grid-cols-6 gap-2 sm:grid-cols-12">
          {SUGGESTED_COLORS.map((c) => (
            <button
              key={c.hex}
              type="button"
              title={`${c.label} ${c.hex}`}
              onClick={() => setPrimaryHex(c.hex)}
              className={`h-10 w-full rounded-lg transition hover:scale-110 ${
                primaryHex === c.hex ? 'ring-2 ring-fbc-dark ring-offset-2' : ''
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>

      {/* Custom color picker */}
      <div className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4">
        <div className="relative">
          <input
            type="color"
            value={primaryHex}
            onChange={(e) => handleColorInput(e.target.value)}
            className="h-14 w-14 cursor-pointer rounded-lg border-0 p-0.5"
            title="Selecciona un color personalizado"
          />
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-fbc-gray">Color personalizado</p>
          <p className="font-mono text-lg font-bold text-fbc-dark">{primaryHex.toUpperCase()}</p>
          <p className="text-xs text-fbc-gray">
            HSL: {Object.values(hexToHsl(primaryHex)).join('°, ')}
          </p>
        </div>
      </div>

      {/* Generated palette */}
      <div>
        <p className="mb-3 text-sm font-medium text-fbc-dark">Paleta generada</p>
        <div className="grid gap-2 sm:grid-cols-3">
          {swatches.map(({ token, role }) => {
            const contrast = contrastLabel(token.wcagRatio);
            return (
              <div key={role} className="overflow-hidden rounded-xl border border-gray-100">
                <div className="h-16" style={{ backgroundColor: token.hex }} />
                <div className="flex items-center justify-between bg-white px-3 py-2">
                  <div>
                    <p className="text-[11px] font-semibold text-fbc-dark">{role}</p>
                    <p className="font-mono text-[11px] text-fbc-gray">{token.hex}</p>
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${contrast.cls}`}>
                    {contrast.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-2 text-[11px] text-fbc-gray">
          * WCAG = contraste con blanco (#FFF). AA ≥ 4.5, AAA ≥ 7.
        </p>
      </div>
    </StepShell>
  );
}
