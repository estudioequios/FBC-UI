'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { signInWithGoogle, signUp } from '@/lib/auth';

// ─── Schema ──────────────────────────────────────────────────────────────────

const schema = z
  .object({
    name: z.string().min(2, 'Mínimo 2 caracteres'),
    email: z.string().email('Email inválido'),
    password: z.string().min(6, 'Mínimo 6 caracteres'),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, {
    message: 'Las contraseñas no coinciden',
    path: ['confirm'],
  });

type FormValues = z.infer<typeof schema>;

// ─── Component ───────────────────────────────────────────────────────────────

export default function RegisterPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState('');
  const [emailSent, setEmailSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setServerError('');
    try {
      const data = await signUp(values.name, values.email, values.password);
      if (data.user && !data.session) {
        setEmailSent(true);
      } else {
        router.push('/dashboard');
        router.refresh();
      }
    } catch (err: unknown) {
      setServerError(err instanceof Error ? err.message : 'Error al crear la cuenta');
    }
  }

  // ── Email confirmation screen ────────────────────────────────────────────
  if (emailSent) {
    return (
      <div className="w-full max-w-md text-center">
        <div className="rounded-2xl bg-white px-8 py-10 shadow-sm ring-1 ring-gray-100">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-equios-dusk/10 text-3xl">
            ✉️
          </div>
          <h2 className="text-xl font-bold text-fbc-dark">Revisa tu email</h2>
          <p className="mt-2 text-sm text-fbc-gray">
            Te enviamos un enlace de confirmación. Haz clic en él para activar tu cuenta.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-block text-sm font-medium text-equios-dusk hover:underline"
          >
            Volver al inicio de sesión
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md">
      <div className="rounded-2xl bg-white px-8 py-10 shadow-sm ring-1 ring-gray-100">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-fbc-dark">Crea tu cuenta gratis</h1>
          <p className="mt-1 text-sm text-fbc-gray">
            {'¿Ya tienes cuenta? '}
            <Link href="/login" className="font-medium text-equios-dusk hover:underline">
              Iniciar sesión
            </Link>
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <Field label="Nombre" error={errors.name?.message}>
            <input
              id="name"
              type="text"
              autoComplete="name"
              placeholder="Tu nombre o empresa"
              {...register('name')}
              className={inputCls}
            />
          </Field>

          <Field label="Email" error={errors.email?.message}>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="tu@startup.com"
              {...register('email')}
              className={inputCls}
            />
          </Field>

          <Field label="Contraseña" error={errors.password?.message}>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              placeholder="Mínimo 6 caracteres"
              {...register('password')}
              className={inputCls}
            />
          </Field>

          <Field label="Confirmar contraseña" error={errors.confirm?.message}>
            <input
              id="confirm"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              {...register('confirm')}
              className={inputCls}
            />
          </Field>

          {serverError && (
            <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
              {serverError}
            </div>
          )}

          <p className="text-xs text-fbc-gray">
            Al registrarte aceptas nuestros{' '}
            <Link href="/terms" className="underline hover:text-fbc-dark">Términos</Link>
            {' y '}
            <Link href="/privacy" className="underline hover:text-fbc-dark">Política de privacidad</Link>.
          </p>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-equios-terracotta py-3 text-sm font-semibold text-white transition hover:bg-[#945B46] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Creando cuenta…' : 'Crear cuenta gratis'}
          </button>
        </form>

        <Divider label="o regístrate con" />
        <GoogleButton onError={setServerError} />
      </div>
    </div>
  );
}

// ─── Shared sub-components ────────────────────────────────────────────────────

const inputCls =
  'w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-fbc-dark placeholder:text-gray-300 outline-none transition focus:border-equios-dusk focus:ring-2 focus:ring-equios-dusk/20';

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-fbc-dark">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

function Divider({ label }: { label: string }) {
  return (
    <div className="my-6 flex items-center gap-3">
      <div className="h-px flex-1 bg-gray-100" />
      <span className="text-xs text-fbc-gray">{label}</span>
      <div className="h-px flex-1 bg-gray-100" />
    </div>
  );
}

function GoogleButton({ onError }: { onError: (message: string) => void }) {
  const [loading, setLoading] = useState(false);

  async function handleGoogle() {
    setLoading(true);
    onError('');
    try {
      await signInWithGoogle(`${window.location.origin}/auth/callback`);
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
