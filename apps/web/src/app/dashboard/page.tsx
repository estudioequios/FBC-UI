export default function DashboardPage() {
  return (
    <main className="min-h-screen px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-fbc-dark">Mis Marcas</h1>
          <a
            href="/brand/new"
            className="rounded-full bg-fbc-coral px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            + Nueva Marca
          </a>
        </div>
        {/* TODO: Brand cards grid with status and currentStep */}
      </div>
    </main>
  );
}
