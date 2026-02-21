export default function LandingPage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center px-4 py-24 text-center">
        <h1 className="text-5xl font-bold tracking-tight text-fbc-dark md:text-7xl">
          Tu marca lista en 30 minutos.
        </h1>
        <p className="mt-6 max-w-2xl text-xl text-fbc-gray">
          El Brand Book que tu startup necesita para ser tomada en serio.
        </p>
        <a
          href="/register"
          className="mt-10 rounded-full bg-fbc-coral px-8 py-4 text-lg font-semibold text-white transition hover:opacity-90"
        >
          Crear mi marca — Es gratis
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 text-center text-sm text-fbc-gray">
        Fast-Brand Creator by Equios &middot; 2026
      </footer>
    </main>
  );
}
