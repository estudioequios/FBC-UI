import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Acceso — Fast-Brand Creator',
  description: 'Inicia sesión o crea tu cuenta en Fast-Brand Creator y empieza a construir tu identidad de marca con IA hoy.',
  robots: { index: false, follow: false },
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      {/* Minimal top bar */}
      <header className="flex items-center justify-between px-8 py-5">
        <Link href="/">
          <Image src="/equios-logo.png" alt="Equios" width={120} height={28} className="h-7 w-auto" />
        </Link>
      </header>

      {/* Centered content */}
      <main className="flex min-h-[calc(100vh-80px)] items-center justify-center px-4 pb-16">
        {children}
      </main>
    </div>
  );
}
