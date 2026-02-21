# SKILL: auth-and-plans

> ACTIVAR cuando: cualquier logica que depende del plan del usuario

## Auth
- Supabase Auth con JWT.
- Validado en middleware global de Fastify (`src/plugins/auth.ts`).
- `req.user.id` disponible en todos los endpoints autenticados.

## Planes
- `users.plan = 'free' | 'pro'`
- Plan Pro se activa via webhook Stripe (`checkout.session.completed`).
- Plan Pro se desactiva via webhook (`customer.subscription.deleted`).

## Guard de Plan
```typescript
if (user.plan !== 'pro') {
  throw new ForbiddenError('PRO_REQUIRED');
}
```

## Funcionalidades SOLO Pro
- Logo upload (`POST /brands/:id/logo/upload`)
- Export `pdf_clean`, `docx`, `assets_zip`
- Mas de 1 brand activa simultaneamente
- Regeneraciones de tagline ilimitadas

## RLS
- Row Level Security activo en: `brands`, `brand_steps`, `exports`.
- La API usa `service_role_key` (bypass RLS con user context manual).

## Upsell
- Si Free agota regeneraciones: modal contextual.
- Contador de usos restantes visible en el paso correspondiente.
