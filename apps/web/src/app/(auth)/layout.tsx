import Link from 'next/link';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-fbc-light">
      {/* Minimal top bar */}
      <header className="flex items-center justify-between px-8 py-5">
        <Link href="/" className="text-xl font-bold tracking-tight text-fbc-dark">
          Fast-Brand <span className="text-fbc-coral">Creator</span>
        </Link>
      </header>

      {/* Centered content */}
      <main className="flex min-h-[calc(100vh-80px)] items-center justify-center px-4 pb-16">
        {children}
      </main>
    </div>
  );
}
