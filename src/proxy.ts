import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, verifyCookieValue } from "@/lib/auth";


export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (!pathname.startsWith("/admin")) return NextResponse.next();

  // Forward the pathname so server layouts can branch on it.
  const reqHeaders = new Headers(req.headers);
  reqHeaders.set("x-pathname", pathname);

  if (pathname === "/admin/login" || pathname.startsWith("/admin/_next")) {
    return NextResponse.next({ request: { headers: reqHeaders } });
  }
  const cookie = req.cookies.get(ADMIN_COOKIE)?.value;
  if (verifyCookieValue(cookie)) {
    return NextResponse.next({ request: { headers: reqHeaders } });
  }

  const url = req.nextUrl.clone();
  url.pathname = "/admin/login";
  url.searchParams.set("next", pathname + req.nextUrl.search);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/admin/:path*"],
};
