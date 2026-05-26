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
  // Prefer the service role key (bypasses RLS, intended for admin actions).
  // Falls back to anon key when the service role isn't configured yet —
  // works because the permissive `mvp full ... write` policies on each table
  // already allow anon writes. Tighten by removing those policies once
  // SUPABASE_SERVICE_ROLE_KEY is set in production.
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const key = serviceKey || anonKey;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
