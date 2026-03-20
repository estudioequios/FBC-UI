'use client';

import { useState } from 'react';
import Link from 'next/link';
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
      <nav className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          {/* Brand */}
          <Link href="/" className="text-xl font-bold tracking-tight text-fbc-dark">
            Fast-Brand <span className="text-fbc-violet">Creator</span>
          </Link>

          <div className="flex items-center gap-3">
            {/* Plan badge */}
            {!planLoading && (
              isPro ? (
                <span className="rounded-full bg-fbc-violet/10 px-3 py-1 text-xs font-bold text-fbc-violet">
                  PRO ✓
                </span>
              ) : (
                <Link
                  href="/pricing"
                  className="rounded-full border border-fbc-violet/30 bg-fbc-violet/5 px-3 py-1 text-xs font-medium text-fbc-violet transition hover:bg-fbc-violet/10"
                >
                  Actualizar a Pro →
                </Link>
              )
            )}

            {/* Nav links */}
            <Link
              href="/dashboard"
              className="text-sm font-medium text-fbc-dark hover:text-fbc-violet"
            >
              Mis Marcas
            </Link>

            <Link
              href="/pricing"
              className="text-sm text-fbc-gray hover:text-fbc-violet"
            >
              Planes
            </Link>

            {/* Logout */}
            <button
              onClick={handleSignOut}
              disabled={signingOut}
              className="rounded-full border border-gray-200 px-4 py-1.5 text-sm text-fbc-gray transition hover:border-fbc-violet hover:text-fbc-violet disabled:opacity-60"
            >
              {signingOut ? 'Saliendo…' : 'Cerrar sesión'}
            </button>
          </div>
        </div>
      </nav>

      {/* Page content */}
      <div className="mx-auto max-w-6xl px-6 py-10">{children}</div>
    </div>
  );
}
