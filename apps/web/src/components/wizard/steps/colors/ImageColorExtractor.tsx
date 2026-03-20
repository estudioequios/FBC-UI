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

    // Resize to max 100x100 for performance
    const maxSize = 100;
    const ratio = Math.min(maxSize / img.width, maxSize / img.height);
    const w = Math.round(img.width * ratio);
    const h = Math.round(img.height * ratio);
    canvas.width = w;
    canvas.height = h;
    ctx.drawImage(img, 0, 0, w, h);

    const imageData = ctx.getImageData(0, 0, w, h);
    const data = imageData.data;

    // Simple color bucketing
    const buckets: Record<string, { r: number; g: number; b: number; count: number }> = {};

    for (let i = 0; i < data.length; i += 4) {
      const r = Math.round(data[i]! / 32) * 32;
      const g = Math.round(data[i + 1]! / 32) * 32;
      const b = Math.round(data[i + 2]! / 32) * 32;
      const key = `${r}-${g}-${b}`;

      if (!buckets[key]) {
        buckets[key] = { r: data[i]!, g: data[i + 1]!, b: data[i + 2]!, count: 0 };
      }
      buckets[key]!.count++;
    }

    // Sort by frequency, take top 6
    const sorted = Object.values(buckets)
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    return sorted.map(({ r, g, b }) => {
      const toHex = (n: number) => n.toString(16).padStart(2, '0');
      return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
    });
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
            <div className="flex flex-wrap gap-2">
              {extractedColors.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => onSelectColor(hex)}
                  className="group flex items-center gap-1.5 rounded-full border border-gray-200 px-2 py-1 transition hover:border-fbc-violet"
                >
                  <div
                    className="h-4 w-4 rounded-full border border-white shadow-sm"
                    style={{ backgroundColor: hex }}
                  />
                  <span className="font-mono text-[10px] text-fbc-gray group-hover:text-fbc-violet">
                    {hex}
                  </span>
                </button>
              ))}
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
