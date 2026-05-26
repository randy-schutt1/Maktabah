import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, verifyCookieValue } from "./auth";

/**
 * Page-loader guard. The proxy already redirects unauthenticated visitors
 * away from `/admin/*`, but admin server components additionally call this
 * before reading data with the service-role client so a future routing
 * mistake can't accidentally leak admin-only data.
 */
export async function requireAdmin() {
  const jar = await cookies();
  if (!verifyCookieValue(jar.get(ADMIN_COOKIE)?.value)) {
    redirect("/admin/login");
  }
}
