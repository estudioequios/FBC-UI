'use client';

export function LogoStep() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-fbc-dark">Logo</h2>
        <p className="mt-1 text-fbc-gray">
          Genera un logomark o sube tu propio logo.
        </p>
      </div>
      {/* TODO: Free: initials generator (shape + font weight). Pro: file upload SVG/PNG */}
    </div>
  );
}
