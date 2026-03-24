# FastBrandCreator

## Auth Localhost Setup

For local frontend auth (`apps/web`), the source of truth is:

- `apps/web/.env.local`

The root `.env` / `.env.example` contains mixed examples for multiple apps and should not be used as the active frontend auth config.

Required keys in `apps/web/.env.local`:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Supabase Checklist (Local)

In Supabase Dashboard:

1. `Authentication > Providers > Google`: enabled.
2. `Authentication > URL Configuration`:
- `Site URL`: `http://localhost:3000`
- Redirect allowlist includes:
  - `http://localhost:3000/auth/callback`
  - `http://localhost:3000/reset-password`
3. Confirm the user account exists in the same Supabase project configured in `apps/web/.env.local`.
