'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { requestPasswordReset } from '@/lib/auth';

const schema = z.object({
  email: z.string().email('Email inválido'),
});

type FormValues = z.infer<typeof schema>;

export default function ForgotPasswordPage() {
  const [serverError, setServerError] = useState('');
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setServerError('');
    try {
      const redirectTo = `${window.location.origin}/reset-password`;
      await requestPasswordReset(values.email, redirectTo);
      setSent(true);
    } catch (err: unknown) {
      setServerError(err instanceof Error ? err.message : 'No se pudo enviar el correo de recuperación');
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="rounded-2xl bg-white px-8 py-10 shadow-sm ring-1 ring-gray-100">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-fbc-dark">Recuperar contraseña</h1>
          <p className="mt-1 text-sm text-fbc-gray">
            Te enviaremos un enlace para crear una contraseña nueva.
          </p>
        </div>

        {sent ? (
          <div className="space-y-4">
            <div className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
              Listo. Revisa tu email y abre el enlace de recuperación.
            </div>
            <Link href="/login" className="inline-block text-sm font-medium text-fbc-violet hover:underline">
              Volver al inicio de sesión
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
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
                className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-fbc-dark placeholder:text-gray-300 outline-none transition focus:border-fbc-violet focus:ring-2 focus:ring-fbc-violet/20"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
              )}
            </div>

            {serverError && (
              <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                {serverError}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-full bg-fbc-violet py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? 'Enviando…' : 'Enviar enlace de recuperación'}
            </button>

            <p className="text-center text-sm text-fbc-gray">
              <Link href="/login" className="font-medium text-fbc-violet hover:underline">
                Volver al inicio de sesión
              </Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
