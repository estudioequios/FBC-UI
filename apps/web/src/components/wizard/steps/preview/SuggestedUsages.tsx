'use client';

interface Usage {
  asset:    string;
  channels: string[];
  tip:      string;
}

const USAGES: Usage[] = [
  {
    asset:    'Logo principal',
    channels: ['Sitio web (header)', 'Email (firma)', 'Documentos PDF', 'Presentaciones'],
    tip:      'Usa siempre sobre fondo blanco o muy claro para máximo impacto.',
  },
  {
    asset:    'Logomark (solo ícono)',
    channels: ['Favicon', 'App icon', 'Avatar de redes', 'Watermark en fotos'],
    tip:      'Ideal cuando el espacio es reducido y el reconocimiento ya está establecido.',
  },
  {
    asset:    'Paleta de colores',
    channels: ['Sitio web', 'Redes sociales', 'Material de marketing', 'Packaging'],
    tip:      'Respeta las proporciones: 60% primario, 30% secundario, 10% acento.',
  },
  {
    asset:    'Tipografía',
    channels: ['Web y apps', 'Newsletters', 'Presentaciones', 'Publicaciones impresas'],
    tip:      'Mantén H1 en heading font y body en body font para jerarquía clara.',
  },
  {
    asset:    'Tagline',
    channels: ['Bio de redes', 'Portada de presentaciones', 'Email (firma)', 'Landing hero'],
    tip:      'El tagline es más eficaz cuando aparece solo, sin texto adicional en el mismo elemento.',
  },
];

export function SuggestedUsages() {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4">
      <p className="mb-3 text-sm font-semibold text-fbc-dark">Usos sugeridos por activo</p>
      <div className="space-y-3">
        {USAGES.map(({ asset, channels, tip }) => (
          <div key={asset} className="rounded-lg bg-gray-50 p-3">
            <p className="text-xs font-bold text-fbc-dark">{asset}</p>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {channels.map((c) => (
                <span
                  key={c}
                  className="rounded-full bg-white border border-gray-200 px-2 py-0.5 text-[10px] text-fbc-gray"
                >
                  {c}
                </span>
              ))}
            </div>
            <p className="mt-1.5 text-[10px] italic text-fbc-gray">💡 {tip}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
