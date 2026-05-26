import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export function getSupabase() {
  return createClient(url, anonKey, {
    auth: { persistSession: false },
  });
}

/**
 * Server-only Supabase client that uses the service role key and bypasses
 * RLS. Use this from admin server actions and admin-only page loaders after
 * `requireAdmin()` has confirmed the caller is authenticated.
 *
 * Never import this from a client component or from any code path that an
 * unauthenticated user can reach.
 */
export function getSupabaseAdmin() {
  // Service-role client. Bypasses RLS — only call from server actions and
  // admin page loaders that have already verified the caller is an admin
  // (via requireAdmin() or the /admin proxy gate).
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceKey) {
    throw new Error(
      "SUPABASE_SERVICE_ROLE_KEY is not set. Admin operations require the " +
        "service role key. Add it from Supabase Dashboard → Project Settings " +
        "→ API → service_role to .env.local and to Vercel env vars."
    );
  }
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
