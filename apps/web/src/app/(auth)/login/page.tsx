'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { signIn, signInWithGoogle } from '@/lib/auth';

// ─── Schema ──────────────────────────────────────────────────────────────────

const schema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
});

type FormValues = z.infer<typeof schema>;

// ─── Component ───────────────────────────────────────────────────────────────

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [serverError, setServerError] = useState('');
  const nextPath = useMemo(
    () => getSafeNextPath(searchParams.get('next')),
    [searchParams],
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  useEffect(() => {
    const queryError = getQueryErrorMessage(searchParams.get('error'));
    if (queryError) setServerError(queryError);
  }, [searchParams]);

  async function onSubmit(values: FormValues) {
    setServerError('');
    try {
      await signIn(values.email, values.password);
      router.push(nextPath);
      router.refresh();
    } catch (err: unknown) {
      setServerError(err instanceof Error ? err.message : 'Error al iniciar sesión');
    }
  }

  return (
    <div className="w-full max-w-md">
      {/* Card */}
      <div className="rounded-2xl bg-white px-8 py-10 shadow-sm ring-1 ring-gray-100">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-fbc-dark">Bienvenido de vuelta</h1>
          <p className="mt-1 text-sm text-fbc-gray">
            {'¿No tienes cuenta? '}
            <Link href="/register" className="font-medium text-equios-dusk hover:underline">
              Regístrate gratis
            </Link>
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {/* Email */}
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-fbc-dark">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="tu@startup.com"
              {...register('email')}
              className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-fbc-dark placeholder:text-gray-300 outline-none transition focus:border-equios-dusk focus:ring-2 focus:ring-equios-dusk/20"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="password" className="block text-sm font-medium text-fbc-dark">
                Contraseña
              </label>
              <Link href="/forgot-password" className="text-xs text-fbc-gray hover:text-equios-dusk">
                ¿Olvidaste tu contraseña?
              </Link>
            </div>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              {...register('password')}
              className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-fbc-dark placeholder:text-gray-300 outline-none transition focus:border-equios-dusk focus:ring-2 focus:ring-equios-dusk/20"
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>
            )}
          </div>

          {/* Server error */}
          {serverError && (
            <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
              {serverError}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 w-full rounded-full bg-equios-terracotta py-3 text-sm font-semibold text-white transition hover:bg-[#945B46] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Iniciando sesión…' : 'Iniciar sesión'}
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-100" />
          <span className="text-xs text-fbc-gray">o continúa con</span>
          <div className="h-px flex-1 bg-gray-100" />
        </div>

        {/* Google OAuth */}
        <GoogleButton nextPath={nextPath} onError={setServerError} />
      </div>
    </div>
  );
}

// ─── Google OAuth button ──────────────────────────────────────────────────────

function GoogleButton({
  nextPath,
  onError,
}: {
  nextPath: string;
  onError: (message: string) => void;
}) {
  const [loading, setLoading] = useState(false);

  async function handleGoogle() {
    setLoading(true);
    onError('');
    try {
      const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`;
      await signInWithGoogle(redirectTo);
    } catch (err: unknown) {
      setLoading(false);
      onError(err instanceof Error ? err.message : 'Error al iniciar sesión con Google');
    }
  }

  return (
    <button
      type="button"
      onClick={handleGoogle}
      disabled={loading}
      className="flex w-full items-center justify-center gap-3 rounded-full border border-gray-200 bg-white py-2.5 text-sm font-medium text-fbc-dark transition hover:bg-gray-50 disabled:opacity-60"
    >
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4" />
        <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853" />
        <path d="M3.964 10.706A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" fill="#FBBC05" />
        <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.962L3.964 7.294C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335" />
      </svg>
      {loading ? 'Redirigiendo…' : 'Continuar con Google'}
    </button>
  );
}

function getSafeNextPath(next: string | null): string {
  if (!next || !next.startsWith('/') || next.startsWith('//')) return '/dashboard';
  return next;
}

function getQueryErrorMessage(error: string | null): string {
  if (!error) return '';
  if (error === 'auth_callback_failed') {
    return 'No se pudo completar el login con Google. Revisa la configuración OAuth en Supabase.';
  }
  return 'No se pudo iniciar sesión. Intenta nuevamente.';
}
