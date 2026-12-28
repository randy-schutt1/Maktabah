import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { Logo } from "@/components/ui/Logo";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import {
  ADMIN_COOKIE,
  ADMIN_COOKIE_TTL,
  buildCookieValue,
  credentialsMatch,
  verifyCookieValue,
} from "@/lib/auth";
import { BOT_CHECK_MESSAGE, isLikelyBot } from "@/lib/bot-check";

export default async function AdminLogin({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; e?: string }>;
}) {
  // If already signed in, bounce straight to dashboard.
  const cookieStore = await cookies();
  const session = verifyCookieValue(cookieStore.get(ADMIN_COOKIE)?.value);
  if (session) {
    const sp = await searchParams;
    redirect(sp.next || "/admin");
  }
  const sp = await searchParams;
  const error =
    sp.e === "1"
      ? "Email or password is incorrect."
      : sp.e === "bot"
        ? BOT_CHECK_MESSAGE
        : null;

  async function login(formData: FormData) {
    "use server";
    const email = String(formData.get("email") || "");
    const password = String(formData.get("password") || "");
    const next = String(formData.get("next") || "/admin") || "/admin";
    const failure = (await isLikelyBot())
      ? "bot"
      : credentialsMatch(email, password)
        ? null
        : "1";
    if (failure) {
      const usp = new URLSearchParams({ e: failure });
      if (next && next !== "/admin") usp.set("next", next);
      redirect(`/admin/login?${usp.toString()}`);
    }
    const jar = await cookies();
    jar.set(ADMIN_COOKIE, buildCookieValue(email), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: ADMIN_COOKIE_TTL,
      secure: process.env.NODE_ENV === "production",
    });
    redirect(next);
  }

  return (
    <main className="min-h-screen grid place-items-center bg-cream px-6">
      <div className="w-full max-w-sm rounded-2xl border border-line bg-card p-8 shadow-[0_20px_50px_-20px_rgba(16,42,31,0.25)]">
        <div className="flex justify-center mb-6">
          <Logo />
        </div>
        <h1 className="serif text-2xl text-ink text-center mb-1">Admin sign-in</h1>
        <p className="text-sm text-ink-muted text-center mb-6">
          Only the Maktabah curator can make changes to the library.
        </p>
        <form action={login} className="space-y-3">
          <input type="hidden" name="next" value={sp.next || "/admin"} />
          <div>
            <label className="block text-xs font-medium text-ink mb-1">Email</label>
            <Input name="email" type="email" required defaultValue="" autoFocus />
          </div>
          <div>
            <label className="block text-xs font-medium text-ink mb-1">Password</label>
            <Input name="password" type="password" required />
          </div>
          {error && (
            <div className="text-xs text-rose bg-rose-50 border border-rose/20 rounded-md px-3 py-2">
              {error}
            </div>
          )}
          <Button type="submit" className="w-full" size="lg">
            Sign in
          </Button>
        </form>
      </div>
    </main>
  );
}
