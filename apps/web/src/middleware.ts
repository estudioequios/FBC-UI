import { createServerClient } from '@supabase/ssr';
import { NextRequest, NextResponse } from 'next/server';

/**
 * Route protection middleware using @supabase/ssr.
 *
 * createServerClient wires up cookie reads/writes so the auth token
 * is propagated correctly between browser and server.  It also refreshes
 * the session (rotates the access token) on every request, which keeps
 * the cookie fresh.
 *
 * Protected: /dashboard, /brand/*
 * Public:    /, /login, /register, /pricing, /auth/*
 */

const PROTECTED = ['/dashboard', '/brand'];
const AUTH_PAGES = ['/login', '/register'];

export async function middleware(request: NextRequest) {
  // Dev bypass: skip auth entirely when FBC_DEV_BYPASS_AUTH=1
  if (process.env.FBC_DEV_BYPASS_AUTH === '1') {
    return NextResponse.next({ request });
  }

  // Start with a plain next() response; cookie writes will be applied to it.
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          // First write to the request (so Supabase internals see it)
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          // Recreate the response so it carries the updated request cookies
          response = NextResponse.next({ request });
          // Then write to the response so the browser receives updated cookies
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // IMPORTANT: call getUser() so the session is refreshed and cookies updated.
  // Do NOT add any logic between createServerClient and getUser().
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED.some((p) => pathname.startsWith(p));
  const isAuthPage = AUTH_PAGES.some((p) => pathname.startsWith(p));

  // Redirect unauthenticated users away from protected routes
  if (isProtected && !user) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('next', pathname);
    const redirectResponse = NextResponse.redirect(loginUrl);
    // Copy any session cookies that were just set
    response.cookies.getAll().forEach((cookie) => {
      redirectResponse.cookies.set(cookie.name, cookie.value);
    });
    return redirectResponse;
  }

  // Redirect authenticated users away from auth pages
  if (isAuthPage && user) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths EXCEPT:
     * - _next/static (static files)
     * - _next/image (image optimisation)
     * - favicon.ico
     * - public files (svg, png, jpg…)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
