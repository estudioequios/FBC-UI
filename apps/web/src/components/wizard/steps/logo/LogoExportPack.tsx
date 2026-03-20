'use client';

interface Props {
  brandName:    string;
  svgColor:     string;   // SVG HTML string for color variant
  svgDark:      string;   // SVG HTML string for dark variant
  svgMono:      string;   // SVG HTML string for monochrome variant
  primaryColor: string;
}

function downloadSvg(svgString: string, filename: string) {
  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function LogoExportPack({ brandName, svgColor, svgDark, svgMono }: Props) {
  const slug = brandName.toLowerCase().replace(/\s+/g, '-');

  const FILES = [
    { label: 'logo-color.svg',  desc: 'Principal a color',  svg: svgColor, icon: '🎨' },
    { label: 'logo-dark.svg',   desc: 'Versión dark',       svg: svgDark,  icon: '🌙' },
    { label: 'logo-mono.svg',   desc: 'Monocromático',      svg: svgMono,  icon: '⬜' },
  ];

  function downloadAll() {
    FILES.forEach(({ label, svg }) =>
      downloadSvg(svg, `${slug}-${label}`),
    );
  }

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-medium text-fbc-dark">Pack de exportación</p>
        <button
          type="button"
          onClick={downloadAll}
          className="rounded-full bg-fbc-violet px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-fbc-violet/90"
        >
          ↓ Descargar todo
        </button>
      </div>

      <div className="space-y-2">
        {FILES.map(({ label, desc, svg, icon }) => (
          <div
            key={label}
            className="flex items-center justify-between rounded-lg border border-gray-100 px-3 py-2"
          >
            <div className="flex items-center gap-2">
              <span className="text-base">{icon}</span>
              <div>
                <p className="font-mono text-xs font-semibold text-fbc-dark">
                  {slug}-{label}
                </p>
                <p className="text-[10px] text-fbc-gray">{desc}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => downloadSvg(svg, `${slug}-${label}`)}
              className="rounded border border-gray-200 px-2 py-1 text-[10px] font-medium text-fbc-gray hover:border-fbc-violet hover:text-fbc-violet transition"
            >
              ↓ SVG
            </button>
          </div>
        ))}
      </div>

      <p className="mt-3 text-[10px] text-fbc-gray">
        SVG vectorial — escala a cualquier resolución sin pérdida de calidad.
      </p>
    </div>
  );
}
