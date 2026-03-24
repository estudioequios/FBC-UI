'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { signOut } from '@/lib/auth';
import { useSubscription } from '@/hooks/useSubscription';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router                          = useRouter();
  const [signingOut, setSigningOut]     = useState(false);
  const { isPro, loading: planLoading } = useSubscription();

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await signOut();
      router.push('/');
      router.refresh();
    } catch {
      setSigningOut(false);
    }
  }

  return (
    <div className="min-h-screen bg-fbc-light">
      {/* Top nav */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-equios-midnight/40 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          {/* Brand */}
          <Link href="/">
            <Image src="/equios-logo.png" alt="Equios" width={120} height={28} className="h-7 w-auto" />
          </Link>

          <div className="flex items-center gap-3">
            {/* Plan badge */}
            {!planLoading && (
              isPro ? (
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white">
                  PRO ✓
                </span>
              ) : (
                <Link
                  href="/pricing"
                  className="rounded-full border border-equios-terracotta/60 bg-equios-terracotta/10 px-3 py-1 text-xs font-medium text-equios-terracotta transition hover:bg-equios-terracotta/20"
                >
                  Actualizar a Pro →
                </Link>
              )
            )}

            {/* Nav links */}
            <Link
              href="/dashboard"
              className="text-sm font-medium text-white/80 hover:text-white"
            >
              Mis Marcas
            </Link>

            <Link
              href="/pricing"
              className="text-sm text-white/60 hover:text-white"
            >
              Planes
            </Link>

            {/* Logout */}
            <button
              onClick={handleSignOut}
              disabled={signingOut}
              className="rounded-full border border-white/20 px-4 py-1.5 text-sm text-white/70 transition hover:border-white/40 hover:text-white disabled:opacity-60"
            >
              {signingOut ? 'Saliendo…' : 'Cerrar sesión'}
            </button>
          </div>
        </div>
      </nav>

      {/* Page content */}
      <div className="mx-auto max-w-6xl px-6 py-10 pt-24">{children}</div>
    </div>
  );
}
