export default function WizardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar with progress */}
      <aside className="hidden w-64 border-r bg-fbc-light lg:block">
        {/* TODO: WizardProgress component */}
      </aside>

      {/* Main content */}
      <main className="flex-1 px-6 py-8">{children}</main>

      {/* Preview panel (desktop only) */}
      <aside className="hidden w-80 border-l bg-fbc-light xl:block">
        {/* TODO: BrandPreviewPanel component */}
      </aside>
    </div>
  );
}
