import { NextResponse, type NextRequest } from "next/server";
import { createServerClient, type CookieOptions } from "@supabase/ssr";

type CookieToSet = { name: string; value: string; options?: CookieOptions };
import { ADMIN_COOKIE, verifyCookieValue } from "@/lib/auth";

/**
 * Two responsibilities:
 *   1. Refresh the Supabase auth session cookies on every request so server
 *      components can read the user (only when the relevant env vars exist).
 *   2. Gate /admin/* behind the legacy admin cookie.
 */
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Forward the pathname so server layouts can branch on it.
  const reqHeaders = new Headers(req.headers);
  reqHeaders.set("x-pathname", pathname);
  let res = NextResponse.next({ request: { headers: reqHeaders } });

  // ── Refresh Supabase session cookies on every request ─────
  const supaUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supaKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (supaUrl && supaKey) {
    const supabase = createServerClient(supaUrl, supaKey, {
      cookies: {
        getAll() {
          return req.cookies.getAll();
        },
        setAll(cookiesToSet: CookieToSet[]) {
          cookiesToSet.forEach(({ name, value }) =>
            req.cookies.set(name, value)
          );
          res = NextResponse.next({ request: { headers: reqHeaders } });
          cookiesToSet.forEach(({ name, value, options }) =>
            res.cookies.set(name, value, options)
          );
        },
      },
    });
    // Trigger a session refresh by touching getUser().
    await supabase.auth.getUser();
  }

  // ── Legacy admin gate ─────────────────────────────────────
  if (pathname.startsWith("/admin")) {
    if (pathname === "/admin/login" || pathname.startsWith("/admin/_next")) {
      return res;
    }
    const cookie = req.cookies.get(ADMIN_COOKIE)?.value;
    if (!verifyCookieValue(cookie)) {
      const url = req.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("next", pathname + req.nextUrl.search);
      return NextResponse.redirect(url);
    }
  }

  return res;
}

export const config = {
  // Run on every page so Supabase cookies refresh, but skip static assets.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
