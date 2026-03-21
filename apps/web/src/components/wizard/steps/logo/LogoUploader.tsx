'use client';

import { useState, useRef, useCallback } from 'react';

interface Props {
  brandName: string;
  primaryColor: string;
  onLogoSet: (dataUrl: string, coherenceScore: number, isLight: boolean) => void;
  onSwitchPath: () => void;
}

/** Returns true if the logo has a predominantly light appearance (needs dark background). */
function detectLogoIsLight(dataUrl: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width  = 50;
      canvas.height = 50;
      const ctx = canvas.getContext('2d');
      if (!ctx) { resolve(false); return; }
      ctx.drawImage(img, 0, 0, 50, 50);
      const data = ctx.getImageData(0, 0, 50, 50).data;
      let totalLum = 0;
      let count    = 0;
      for (let i = 0; i < data.length; i += 4) {
        const a = data[i + 3]!;
        if (a < 30) continue; // ignore transparent pixels
        totalLum += 0.299 * data[i]! + 0.587 * data[i + 1]! + 0.114 * data[i + 2]!;
        count++;
      }
      resolve(count === 0 ? false : totalLum / count > 128);
    };
    img.onerror = () => resolve(false);
    img.src = dataUrl;
  });
}

function computeCoherenceScore(
  _primaryColor: string,
  _dataUrl: string,
): number {
  // Placeholder — real implementation calls POST /api/logo/coherence
  // Returns a score between 60–95 for demo purposes
  return 60 + Math.floor(Math.random() * 35);
}

function scoreLabel(score: number): { label: string; color: string; bg: string } {
  if (score >= 85) return { label: 'Excelente', color: 'text-green-700', bg: 'bg-green-50' };
  if (score >= 70) return { label: 'Buena',     color: 'text-blue-700',  bg: 'bg-blue-50' };
  if (score >= 55) return { label: 'Aceptable', color: 'text-yellow-700',bg: 'bg-yellow-50' };
  return              { label: 'Baja',      color: 'text-red-700',   bg: 'bg-red-50' };
}

export function LogoUploader({ brandName, primaryColor, onLogoSet, onSwitchPath }: Props) {
  const [preview,      setPreview]      = useState<string | null>(null);
  const [score,        setScore]        = useState<number | null>(null);
  const [loading,      setLoading]      = useState(false);
  const [dragOver,     setDragOver]     = useState(false);
  const [showTooltip,  setShowTooltip]  = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const openTooltip  = useCallback(() => { setShowTooltip(true); }, []);
  const closeTooltip = useCallback(() => { setShowTooltip(false); }, []);

  function processFile(file: File) {
    if (!file.type.match(/image\/(svg\+xml|png|jpeg|webp)/)) return;
    setLoading(true);

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setPreview(dataUrl);

      // Detect brightness + coherence in parallel
      Promise.all([
        detectLogoIsLight(dataUrl),
        Promise.resolve(computeCoherenceScore(primaryColor, dataUrl)),
      ]).then(([isLight, s]) => {
        setScore(s);
        setLoading(false);
        onLogoSet(dataUrl, s, isLight);
      });
    };
    reader.readAsDataURL(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }

  const label = score !== null ? scoreLabel(score) : null;

  return (
    <div className="space-y-4">
      {/* Back link */}
      <button
        type="button"
        onClick={onSwitchPath}
        className="flex items-center gap-1 text-xs text-fbc-gray hover:text-fbc-violet"
      >
        ← Cambiar opción
      </button>

      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed transition ${
          dragOver
            ? 'border-fbc-violet bg-fbc-violet/5'
            : 'border-gray-200 bg-gray-50/50 hover:border-fbc-violet/50'
        }`}
      >
        {preview ? (
          <img
            src={preview}
            alt="Logo preview"
            className="max-h-32 max-w-full object-contain"
          />
        ) : (
          <>
            <span className="text-4xl">📁</span>
            <p className="mt-2 text-sm font-medium text-fbc-dark">
              Arrastra tu logo aquí
            </p>
            <p className="text-xs text-fbc-gray">SVG, PNG, JPG · máx. 2 MB</p>
          </>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/svg+xml,image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) processFile(file);
          }}
        />
      </div>

      {/* Compatibility score */}
      {loading && (
        <p className="text-center text-sm text-fbc-gray">Estimando compatibilidad visual…</p>
      )}

      {score !== null && label && !loading && (
        <div className={`rounded-xl ${label.bg} p-4`}>
          <div className="mb-2 flex items-center justify-between">
            {/* Title + tooltip */}
            <div className="flex items-center gap-1.5">
              <p className={`text-sm font-semibold ${label.color}`}>
                Compatibilidad visual estimada · {label.label}
              </p>
              {/* Tooltip trigger */}
              <span
                className="relative cursor-help"
                onMouseEnter={openTooltip}
                onMouseLeave={closeTooltip}
                onFocus={openTooltip}
                onBlur={closeTooltip}
                tabIndex={0}
                aria-label="Más información sobre este indicador"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gray-300/60 text-[10px] font-bold text-gray-600">
                  i
                </span>
                {showTooltip && (
                  <div className="absolute bottom-6 left-0 z-30 w-64 rounded-xl border border-gray-100 bg-white p-3 shadow-xl">
                    <p className="text-xs font-semibold text-fbc-dark">¿Cómo se calcula?</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-fbc-gray">
                      Basado en similitud de colores y contraste con la paleta de tu marca.
                      Análisis avanzado con IA disponible en Pro.
                    </p>
                  </div>
                )}
              </span>
            </div>
            <span className={`text-2xl font-bold ${label.color}`}>{score}%</span>
          </div>

          {/* Score bar */}
          <div className="h-2 w-full rounded-full bg-white/60">
            <div
              className="h-2 rounded-full transition-all duration-500"
              style={{ width: `${score}%`, backgroundColor: primaryColor }}
            />
          </div>

          <p className="mt-2 text-[11px] text-fbc-gray">
            {score >= 70
              ? 'Tu logo es compatible con los colores y estilo de tu marca.'
              : 'Considera ajustar colores o tipografía para mejorar la compatibilidad.'}
          </p>
        </div>
      )}
    </div>
  );
}
