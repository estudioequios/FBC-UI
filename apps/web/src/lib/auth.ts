import { createBrowserClient } from '@supabase/ssr';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// SSR-compatible browser client.
// Uses createBrowserClient from @supabase/ssr so the session is stored in
// cookies (not only localStorage).  This lets the Next.js middleware read
// the session server-side and protect routes correctly.
export const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey);

// ─── Auth helpers ────────────────────────────────────────────────────────────

export interface AuthError {
  message: string;
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw new Error(mapAuthError(error.message));
  return data;
}

export async function signUp(name: string, email: string, password: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: name },
    },
  });
  if (error) throw new Error(mapAuthError(error.message));
  return data;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
}

export async function signInWithGoogle(redirectTo: string) {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo },
  });
  if (error) throw new Error(mapAuthError(error.message));
  return data;
}

export async function requestPasswordReset(email: string, redirectTo: string) {
  const { data, error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
  if (error) throw new Error(mapAuthError(error.message));
  return data;
}

export async function updatePassword(password: string) {
  const { data, error } = await supabase.auth.updateUser({ password });
  if (error) throw new Error(mapAuthError(error.message));
  return data;
}

export async function getSession() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}

export async function getUser() {
  const { data } = await supabase.auth.getUser();
  return data.user;
}

// Map Supabase error messages to user-friendly Spanish messages
function mapAuthError(message: string): string {
  const map: Record<string, string> = {
    'Invalid login credentials': 'Email o contraseña incorrectos.',
    'Email not confirmed': 'Confirma tu email antes de iniciar sesión.',
    'User already registered': 'Ya existe una cuenta con ese email.',
    'Password should be at least 6 characters': 'La contraseña debe tener al menos 6 caracteres.',
    'Unable to validate email address: invalid format': 'Formato de email inválido.',
    'signup_disabled': 'Los registros están temporalmente desactivados.',
    'provider is not enabled': 'El inicio de sesión con Google no está habilitado en Supabase.',
    'OAuth provider error': 'Google devolvió un error. Revisa la configuración OAuth en Supabase.',
    'Auth session missing': 'Sesión inválida o expirada. Solicita un nuevo enlace de recuperación.',
  };
  for (const [key, val] of Object.entries(map)) {
    if (message.includes(key)) return val;
  }
  return message;
}
