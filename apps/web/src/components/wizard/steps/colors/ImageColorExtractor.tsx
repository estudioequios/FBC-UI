'use client';

import { useState, useRef } from 'react';

interface Props {
  onColorsExtracted: (colors: string[]) => void;
  onSelectColor: (hex: string) => void;
}

/**
 * Client-side image color extraction using canvas.
 * Extracts dominant colors by sampling pixels and clustering.
 */
export function ImageColorExtractor({ onColorsExtracted, onSelectColor }: Props) {
  const [extractedColors, setExtractedColors] = useState<string[]>([]);
  const [imagePreview, setImagePreview]       = useState<string | null>(null);
  const [loading, setLoading]                 = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  function extractColors(img: HTMLImageElement): string[] {
    const canvas = canvasRef.current;
    if (!canvas) return [];
    const ctx = canvas.getContext('2d');
    if (!ctx) return [];

    // Resize to 150×150 for richer sampling
    const maxSize = 150;
    const ratio = Math.min(maxSize / img.width, maxSize / img.height);
    const w = Math.round(img.width * ratio);
    const h = Math.round(img.height * ratio);
    canvas.width = w;
    canvas.height = h;
    ctx.drawImage(img, 0, 0, w, h);

    const data = ctx.getImageData(0, 0, w, h).data;

    // Finer quantization (step 16) for more granular color detection
    const buckets: Record<string, { r: number; g: number; b: number; count: number }> = {};
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3]! < 30) continue; // skip transparent
      const r = Math.round(data[i]!     / 16) * 16;
      const g = Math.round(data[i + 1]! / 16) * 16;
      const b = Math.round(data[i + 2]! / 16) * 16;
      // Skip near-white and near-black
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      if (lum > 230 || lum < 20) continue;
      const key = `${r}-${g}-${b}`;
      if (!buckets[key]) buckets[key] = { r, g, b, count: 0 };
      buckets[key]!.count++;
    }

    // Sort by frequency descending
    const sorted = Object.values(buckets).sort((a, b) => b.count - a.count);

    // Deduplicate: skip colors too similar to already-selected ones
    function colorDist(a: { r: number; g: number; b: number }, b: { r: number; g: number; b: number }) {
      return Math.sqrt((a.r - b.r) ** 2 + (a.g - b.g) ** 2 + (a.b - b.b) ** 2);
    }

    const selected: { r: number; g: number; b: number }[] = [];
    for (const c of sorted) {
      if (selected.every((s) => colorDist(s, c) > 40)) {
        selected.push(c);
        if (selected.length >= 16) break;
      }
    }

    const toHex = (n: number) => n.toString(16).padStart(2, '0');
    return selected.map(({ r, g, b }) => `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase());
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setImagePreview(dataUrl);

      const img = new Image();
      img.onload = () => {
        const colors = extractColors(img);
        setExtractedColors(colors);
        onColorsExtracted(colors);
        setLoading(false);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50/50 p-4">
      <p className="mb-2 text-sm font-medium text-fbc-dark">
        Extraer colores de una imagen
      </p>

      <div className="flex items-start gap-4">
        {/* Upload area */}
        <label className="flex h-20 w-20 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-white transition hover:border-fbc-violet">
          {imagePreview ? (
            <img src={imagePreview} alt="Preview" className="h-full w-full object-cover" />
          ) : (
            <span className="text-2xl text-fbc-gray">📷</span>
          )}
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {/* Extracted colors */}
        <div className="flex-1">
          {loading && <p className="text-xs text-fbc-gray">Extrayendo colores…</p>}

          {extractedColors.length > 0 && (
            <div>
              <p className="mb-1.5 text-[10px] text-fbc-gray">{extractedColors.length} colores dominantes · haz clic para seleccionar</p>
              <div className="grid grid-cols-8 gap-1.5">
                {extractedColors.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => onSelectColor(hex)}
                    title={hex}
                    className="group relative h-8 w-full rounded-lg border border-white shadow-sm transition hover:scale-110 hover:ring-2 hover:ring-fbc-violet hover:ring-offset-1"
                    style={{ backgroundColor: hex }}
                  >
                    <span className="absolute inset-0 flex items-end justify-center pb-0.5 opacity-0 group-hover:opacity-100">
                      <span className="rounded bg-black/40 px-0.5 text-[7px] font-bold text-white">{hex.slice(1)}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {!loading && extractedColors.length === 0 && (
            <p className="text-xs text-fbc-gray">
              Sube una imagen (.png, .jpg, .webp) para extraer sus colores dominantes.
            </p>
          )}
        </div>
      </div>

      {/* Hidden canvas for color extraction */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
