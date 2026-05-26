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
/**
 * Sanity-check: decode the JWT payload and confirm that the service-role
 * key's `ref` matches the project ref in NEXT_PUBLIC_SUPABASE_URL. Saves
 * hours of "queries return empty / Invalid API key" debugging when someone
 * pastes a key from the wrong Supabase project.
 */
function assertServiceKeyMatchesProject(serviceKey: string): void {
  const urlRef = url.match(/^https?:\/\/([^.]+)\.supabase\.co/i)?.[1];
  if (!urlRef) return;
  const parts = serviceKey.split(".");
  if (parts.length !== 3) return;
  try {
    const base = parts[1];
    const padded = base + "=".repeat((4 - (base.length % 4)) % 4);
    // Buffer is available in Node runtime; for Edge this would need atob.
    const payloadJson =
      typeof Buffer !== "undefined"
        ? Buffer.from(padded, "base64").toString("utf-8")
        : atob(padded.replace(/-/g, "+").replace(/_/g, "/"));
    const payload = JSON.parse(payloadJson) as {
      ref?: string;
      role?: string;
    };
    if (payload.ref && payload.ref !== urlRef) {
      throw new Error(
        `SUPABASE_SERVICE_ROLE_KEY is for a different project: URL points ` +
          `to ${urlRef} but the key's project ref is ${payload.ref}. Grab ` +
          `the service_role key from the matching project in Supabase ` +
          `Dashboard → Project Settings → API.`
      );
    }
    if (payload.role && payload.role !== "service_role") {
      throw new Error(
        `SUPABASE_SERVICE_ROLE_KEY has role="${payload.role}" — must be ` +
          `"service_role". The publishable/anon key won't work for admin ops.`
      );
    }
  } catch (err) {
    // If it's our own thrown error, re-throw. Otherwise (decode failure)
    // silently allow — better to let Supabase return "Invalid API key" than
    // to block startup over a parse miss.
    if (err instanceof Error && err.message.startsWith("SUPABASE_SERVICE_ROLE_KEY")) {
      throw err;
    }
  }
}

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
  assertServiceKeyMatchesProject(serviceKey);
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
