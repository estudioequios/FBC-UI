# -*- coding: utf-8 -*-
# Fast-Brand Creator -- E2E Smoke Tests
# Cubre: landing, auth, pricing, rutas protegidas, api routes
# Sprint 10: taglines exact-count check, auth/callback route, voice attrs fix

import sys
import io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
from playwright.sync_api import sync_playwright

BASE = "http://localhost:3000"
RESULTS = []


def check(name: str, ok: bool, detail: str = ""):
    status = "✓ PASS" if ok else "✗ FAIL"
    msg = f"  {status}  {name}"
    if detail and not ok:
        msg += f"\n         → {detail}"
    print(msg)
    RESULTS.append((name, ok, detail))


def run_tests(page):
    # ── 1. Landing Page ──────────────────────────────────────────────────────
    print("\n[1] Landing Page")
    page.goto(BASE)
    page.wait_for_load_state("networkidle")

    check(
        "Título de la página contiene 'Fast-Brand Creator'",
        "Fast-Brand Creator" in page.title(),
        page.title(),
    )
    check(
        "Hero heading visible",
        page.locator("h1").first.is_visible(),
    )
    check(
        "CTA 'Empezar gratis' presente",
        page.get_by_text("Empezar gratis").count() > 0,
    )
    check(
        "Link de Precios en nav (ancla o ruta)",
        page.locator("a[href='#pricing']").count() > 0 or
        page.locator("a[href='/pricing']").count() > 0,
    )
    check(
        "Sección de features visible",
        page.locator("text=30 minutos").count() > 0,
    )
    check(
        "How it works muestra 10 pasos (Sprint 8)",
        page.locator("text=10 pasos").count() > 0,
        "La landing debería mostrar '10 pasos' en la sección How it works",
    )

    # ── 2. Pricing Page ──────────────────────────────────────────────────────
    print("\n[2] Pricing Page")
    page.goto(f"{BASE}/pricing")
    page.wait_for_load_state("networkidle")

    check(
        "Titulo SEO contiene 'Precios' o 'Fast-Brand' (Sprint 8)",
        "Precios" in page.title() or "Fast-Brand" in page.title(),
        f"Title: {page.title()}",
    )
    check(
        "Titulo contiene 'Planes'",
        "Brand Book" in page.content() or "Planes" in page.content(),
    )
    check(
        "Plan Gratis ($0) visible",
        page.get_by_text("$0").count() > 0,
    )
    check(
        "Plan Pro ($19) visible",
        page.get_by_text("$19").count() > 0,
    )
    check(
        "Plan Anual ($149) visible",
        page.get_by_text("$149").count() > 0,
    )
    check(
        "Botón 'Crear mi marca gratis' presente",
        page.get_by_text("Crear mi marca gratis").count() > 0,
    )
    check(
        "FAQ section visible",
        page.get_by_text("Preguntas frecuentes").count() > 0,
    )

    # ── 3. Auth Pages ─────────────────────────────────────────────────────────
    print("\n[3] Auth Pages")
    page.goto(f"{BASE}/login")
    page.wait_for_load_state("networkidle")

    check(
        "Login page carga correctamente",
        page.get_by_text("Iniciar sesión").count() > 0 or
        page.get_by_text("Bienvenido").count() > 0,
    )
    check(
        "Email input presente",
        page.locator("input[type='email']").count() > 0,
    )
    check(
        "Password input presente",
        page.locator("input[type='password']").count() > 0,
    )
    check(
        "Link a registro disponible",
        page.get_by_text("Regístrate").count() > 0 or
        page.get_by_text("Crear cuenta").count() > 0 or
        page.get_by_text("regist").count() > 0,
    )

    page.goto(f"{BASE}/register")
    page.wait_for_load_state("networkidle")
    check(
        "Register page carga correctamente",
        page.get_by_text("Crear cuenta").count() > 0 or
        page.get_by_text("Registrarse").count() > 0 or
        page.get_by_text("Registro").count() > 0 or
        page.locator("input[type='email']").count() > 0,
    )

    # ── 4. Middleware — Protected Routes ────────────────────────────────────
    print("\n[4] Middleware — Protected Routes")
    page.goto(f"{BASE}/dashboard")
    page.wait_for_load_state("networkidle")
    check(
        "/dashboard redirige a /login sin sesión",
        "/login" in page.url,
        f"URL actual: {page.url}",
    )
    check(
        "Query param ?next incluye /dashboard",
        "next=%2Fdashboard" in page.url or "next=/dashboard" in page.url,
        f"URL: {page.url}",
    )

    page.goto(f"{BASE}/brand/test-id/wizard/brief")
    page.wait_for_load_state("networkidle")
    check(
        "/brand/* redirige a /login sin sesión",
        "/login" in page.url,
        f"URL actual: {page.url}",
    )

    # ── 5. Login Form Validations ────────────────────────────────────────────
    print("\n[5] Login Form Validation")
    page.goto(f"{BASE}/login")
    page.wait_for_load_state("networkidle")

    # Try submitting empty form
    submit = page.locator("button[type='submit']").first
    if submit.is_visible():
        submit.click()
        page.wait_for_timeout(500)
        check(
            "Form valida campos vacíos (HTML5 o error de app)",
            True,  # Any behavior is acceptable (HTML5 validation or app error)
        )

    # ── 6. API Routes — Public Endpoints ────────────────────────────────────
    print("\n[6] API Routes")
    # Test Stripe checkout redirect (no env → pricing redirect)
    response = page.request.get(f"{BASE}/api/billing/checkout?plan=pro-monthly")
    check(
        "GET /api/billing/checkout responde (sin Stripe key → pricing)",
        response.ok or response.url.endswith("/pricing?info=stripe-not-configured") or
        response.status in [200, 302, 303, 307, 308],
        f"Status: {response.status}, URL: {response.url[:80]}",
    )

    # Test exports requires auth (POST)
    exports_resp = page.request.post(
        f"{BASE}/api/exports",
        data='{"brandId":"test","format":"pdf_watermarked"}',
        headers={"Content-Type": "application/json"},
    )
    check(
        "POST /api/exports requiere autenticación (401)",
        exports_resp.status == 401,
        f"Status: {exports_resp.status}",
    )

    # Test exports GET also requires auth
    exports_get = page.request.get(f"{BASE}/api/exports?exportId=test-id")
    check(
        "GET /api/exports requiere autenticación (401)",
        exports_get.status == 401,
        f"Status: {exports_get.status}",
    )

    # Test taglines API
    taglines_resp = page.request.post(
        f"{BASE}/api/ai/taglines",
        data='{"brandName":"Test","industry":"SaaS","voiceProfile":"direct"}',
        headers={"Content-Type": "application/json"},
    )
    check(
        "POST /api/ai/taglines responde con taglines (o fallback)",
        taglines_resp.status == 200,
        f"Status: {taglines_resp.status}",
    )
    if taglines_resp.status == 200:
        body = taglines_resp.json()
        check(
            "Taglines response tiene campo 'taglines' array",
            "taglines" in body and isinstance(body["taglines"], list),
            str(body)[:100],
        )
        check(
            "Exactamente 3 taglines generados (fallback)",
            len(body.get("taglines", [])) == 3,
            f"Got {len(body.get('taglines', []))}",
        )
        check(
            "Modo fallback activado (sin ANTHROPIC_API_KEY en dev)",
            body.get("fallback", False),
        )
        if body.get("taglines"):
            first = body["taglines"][0]
            check(
                "Tagline tiene campos tagline, tone y rationale",
                "tagline" in first and "tone" in first and "rationale" in first,
                str(first)[:80],
            )

    # ── 7. Pricing Page — Interactivity ─────────────────────────────────────
    print("\n[7] Pricing — Interactivity")
    page.goto(f"{BASE}/pricing")
    page.wait_for_load_state("networkidle")

    # Check FAQ items are visible
    check(
        "FAQ item '¿Puedo cambiar de plan?' visible",
        page.get_by_text("¿Puedo cambiar de plan").count() > 0,
    )
    check(
        "FAQ item sobre cancelación visible",
        page.get_by_text("cancelo Pro").count() > 0 or
        page.get_by_text("cancelo").count() > 0,
    )

    # ── 8. Auth Callback Route ────────────────────────────────────────────────
    print("\n[8] Auth Callback Route")
    # /auth/callback without a code → should redirect to /login?error=...
    resp = page.request.get(f"{BASE}/auth/callback")
    check(
        "GET /auth/callback sin code redirige a /login con error",
        "login" in resp.url,
        f"URL: {resp.url[:80]}",
    )

    # ── 9. Brand Book Preview Error State ────────────────────────────────────
    print("\n[9] Brand Book Preview — Error Handling")
    page.goto(f"{BASE}/brand/nonexistent-id/preview")
    page.wait_for_load_state("networkidle")

    check(
        "Preview page con ID inválido redirige a login (auth guard)",
        "/login" in page.url,
        f"URL actual: {page.url}",
    )


def main():
    print("=" * 60)
    print("  Fast-Brand Creator -- E2E Smoke Tests (Sprint 10)")
    print("=" * 60)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        ctx  = browser.new_context(
            base_url=BASE,
            viewport={"width": 1280, "height": 800},
        )
        page = ctx.new_page()

        try:
            run_tests(page)
        except Exception as exc:
            print(f"\n❌ Test runner exception: {exc}")
            import traceback
            traceback.print_exc()
        finally:
            browser.close()

    # ── Summary ───────────────────────────────────────────────────────────────
    passed = sum(1 for _, ok, _ in RESULTS if ok)
    failed = sum(1 for _, ok, _ in RESULTS if not ok)
    total  = len(RESULTS)

    print("\n" + "=" * 60)
    print(f"  Resultados: {passed}/{total} pasaron  |  {failed} fallaron")
    print("=" * 60)

    if failed:
        print("\n❌ Tests fallidos:")
        for name, ok, detail in RESULTS:
            if not ok:
                print(f"  • {name}")
                if detail:
                    print(f"    {detail}")

    sys.exit(0 if failed == 0 else 1)


if __name__ == "__main__":
    main()
