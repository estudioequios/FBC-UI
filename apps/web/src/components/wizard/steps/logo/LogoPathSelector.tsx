'use client';

interface Props {
  onSelect: (path: 'own' | 'generate') => void;
}

export function LogoPathSelector({ onSelect }: Props) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-fbc-gray">
        ¿Cómo quieres trabajar tu identidad visual?
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Path: own logo */}
        <button
          type="button"
          onClick={() => onSelect('own')}
          className="group flex flex-col items-start rounded-2xl border-2 border-gray-100 bg-white p-6 text-left transition hover:border-fbc-violet hover:shadow-md"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-fbc-violet/10 text-2xl">
            📤
          </div>
          <h3 className="mb-1 text-base font-bold text-fbc-dark group-hover:text-fbc-violet">
            Tengo un logo
          </h3>
          <p className="text-sm text-fbc-gray">
            Sube tu logo SVG o PNG y analizaremos su coherencia con tu marca.
          </p>
          <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-fbc-violet">
            Subir logo
            <span>→</span>
          </div>
        </button>

        {/* Path: generate */}
        <button
          type="button"
          onClick={() => onSelect('generate')}
          className="group flex flex-col items-start rounded-2xl border-2 border-gray-100 bg-white p-6 text-left transition hover:border-fbc-violet hover:shadow-md"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-fbc-violet/10 text-2xl">
            ✨
          </div>
          <h3 className="mb-1 text-base font-bold text-fbc-dark group-hover:text-fbc-violet">
            No tengo logo
          </h3>
          <p className="text-sm text-fbc-gray">
            Genera un logomark de iniciales con forma y significado narrativo para tu marca.
          </p>
          <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-fbc-violet">
            Crear logo
            <span>→</span>
          </div>
        </button>
      </div>

      <p className="text-[11px] text-fbc-gray">
        También puedes usar herramientas externas como{' '}
        <a
          href="https://www.figma.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-fbc-violet hover:underline"
        >
          Figma
        </a>{' '}
        o{' '}
        <a
          href="https://looka.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-fbc-violet hover:underline"
        >
          Looka
        </a>{' '}
        y luego subirlo aquí.
      </p>
    </div>
  );
}
