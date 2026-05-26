import { NextResponse } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { getSupabaseServer } from "@/lib/supabase-server";

/**
 * Auth callback. Handles three shapes of incoming link:
 *
 *   1. OAuth (Google/Apple)      → `?code=...`
 *   2. Email confirmation / magic link / recovery / email-change
 *      (when the Supabase email template links here directly)
 *                                → `?token_hash=...&type=signup|recovery|email|magiclink|email_change`
 *   3. Errors from Supabase      → `?error=...&error_description=...`
 *
 * On success the user is signed in, then redirected based on `type`:
 *   - `recovery` → /reset-password
 *   - `signup`   → /welcome (then auto-redirects to `next`)
 *   - anything else → `next` (defaults to /)
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);

  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const next = searchParams.get("next") || "/";
  const err = searchParams.get("error_description") || searchParams.get("error");

  if (err) {
    return NextResponse.redirect(
      `${origin}/signin?error=${encodeURIComponent(err)}`
    );
  }

  const sb = await getSupabaseServer();

  if (code) {
    const { error } = await sb.auth.exchangeCodeForSession(code);
    if (error) {
      return NextResponse.redirect(
        `${origin}/signin?error=${encodeURIComponent(error.message)}`
      );
    }
  } else if (tokenHash && type) {
    const { error } = await sb.auth.verifyOtp({ token_hash: tokenHash, type });
    if (error) {
      return NextResponse.redirect(
        `${origin}/signin?error=${encodeURIComponent(error.message)}`
      );
    }
  }

  if (type === "recovery") {
    return NextResponse.redirect(`${origin}/reset-password`);
  }
  if (type === "signup" || type === "invite") {
    return NextResponse.redirect(
      `${origin}/welcome?next=${encodeURIComponent(next)}`
    );
  }
  return NextResponse.redirect(`${origin}${next}`);
}
