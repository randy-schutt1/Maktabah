/**
 * Tiny single-user admin auth.
 *
 * Compares the submitted email + password against ADMIN_EMAIL / ADMIN_PASSWORD
 * in .env.local, then sets an HMAC-signed httpOnly cookie. Verified by the
 * middleware on every /admin/* request.
 *
 * Replace with Supabase Auth (or any provider) when the platform grows beyond
 * a single curator — the public surface (`isSignedIn`, `signIn`, `signOut`,
 * MIDDLEWARE_VERIFY) stays the same.
 */

import crypto from "node:crypto";

const COOKIE_NAME = "maktabah_admin";
const TTL_SECONDS = 60 * 60 * 24 * 14; // 14 days

function secret(): string {
  const s = process.env.ADMIN_PASSWORD || "";
  // Pad short passwords; we still verify the user-supplied password separately.
  return s + ":maktabah-admin-cookie-salt";
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", secret()).update(payload).digest("hex");
}

export function buildCookieValue(email: string): string {
  const expires = Math.floor(Date.now() / 1000) + TTL_SECONDS;
  const payload = `${email}|${expires}`;
  return `${payload}|${sign(payload)}`;
}

export function verifyCookieValue(value: string | undefined | null): { email: string } | null {
  if (!value) return null;
  const parts = value.split("|");
  if (parts.length !== 3) return null;
  const [email, expiresStr, sig] = parts;
  const expires = Number(expiresStr);
  if (!Number.isFinite(expires) || Date.now() / 1000 > expires) return null;
  const expected = sign(`${email}|${expiresStr}`);
  // Constant-time compare
  if (sig.length !== expected.length) return null;
  let diff = 0;
  for (let i = 0; i < sig.length; i++) diff |= sig.charCodeAt(i) ^ expected.charCodeAt(i);
  if (diff !== 0) return null;
  return { email };
}

export function credentialsMatch(email: string, password: string): boolean {
  const expectedEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const expectedPassword = process.env.ADMIN_PASSWORD || "";
  if (!expectedEmail || !expectedPassword) return false;
  return email.trim().toLowerCase() === expectedEmail && password === expectedPassword;
}

export const ADMIN_COOKIE = COOKIE_NAME;
export const ADMIN_COOKIE_TTL = TTL_SECONDS;
