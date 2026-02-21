'use client';

export function TaglineStep() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-fbc-dark">Tagline</h2>
        <p className="mt-1 text-fbc-gray">
          Tu tagline captura la esencia de tu marca en una frase.
        </p>
      </div>
      {/* TODO: 3 AI-generated tagline options + edit inline + regenerate (rate limited) */}
    </div>
  );
}
