"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { BOT_CHECK_MESSAGE, isLikelyBot } from "./bot-check";
import { getSupabaseServer } from "./supabase-server";

function siteOrigin(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");
}

/** Email/password sign-up. */
export async function signUpAction(formData: FormData) {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const displayName = String(formData.get("display_name") || "").trim();
  const next = String(formData.get("next") || "/") || "/";

  if (await isLikelyBot()) {
    redirect(`/signup?error=${encodeURIComponent(BOT_CHECK_MESSAGE)}&next=${encodeURIComponent(next)}`);
  }

  if (!email || !password) {
    redirect(`/signup?error=${encodeURIComponent("Email and password are required.")}&next=${encodeURIComponent(next)}`);
  }
  if (password.length < 8) {
    redirect(`/signup?error=${encodeURIComponent("Password must be at least 8 characters.")}&next=${encodeURIComponent(next)}`);
  }

  const sb = await getSupabaseServer();
  const origin = siteOrigin();
  const { data, error } = await sb.auth.signUp({
    email,
    password,
    options: {
      data: { display_name: displayName || email.split("@")[0] },
      emailRedirectTo: origin
        ? `${origin}/auth/callback?next=${encodeURIComponent(next)}`
        : undefined,
    },
  });
  if (error) {
    redirect(`/signup?error=${encodeURIComponent(error.message)}&next=${encodeURIComponent(next)}`);
  }
  // Supabase returns the user object with `identities: []` when the email is
  // already registered (and confirmations are required). Surface that clearly.
  const identities = data?.user?.identities ?? [];
  if (data?.user && identities.length === 0) {
    redirect(
      `/signin?error=${encodeURIComponent(
        "An account with that email already exists. Try signing in instead."
      )}&next=${encodeURIComponent(next)}`
    );
  }
  // Show the "check your inbox" interstitial so the user knows what to expect.
  redirect(
    `/signup/check-email?email=${encodeURIComponent(email)}&next=${encodeURIComponent(next)}`
  );
}

/** Email/password sign-in. */
export async function signInAction(formData: FormData) {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const next = String(formData.get("next") || "/") || "/";

  if (await isLikelyBot()) {
    redirect(`/signin?error=${encodeURIComponent(BOT_CHECK_MESSAGE)}&next=${encodeURIComponent(next)}`);
  }

  if (!email || !password) {
    redirect(
      `/signin?error=${encodeURIComponent("Enter your email and password.")}&next=${encodeURIComponent(next)}`
    );
  }

  const sb = await getSupabaseServer();
  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) {
    // Map common Supabase auth errors to friendlier copy.
    const raw = error.message.toLowerCase();
    let friendly = error.message;
    if (raw.includes("email not confirmed")) {
      friendly =
        "Please confirm your email first — check your inbox for the Maktabah confirmation link.";
    } else if (raw.includes("invalid login credentials")) {
      friendly = "That email and password don't match. Try again or reset your password.";
    }
    redirect(
      `/signin?error=${encodeURIComponent(friendly)}&next=${encodeURIComponent(next)}`
    );
  }
  revalidatePath("/", "layout");
  redirect(next);
}

/** Send a password-reset email. */
export async function requestPasswordResetAction(formData: FormData) {
  const email = String(formData.get("email") || "").trim();
  if (await isLikelyBot()) {
    redirect(`/forgot-password?error=${encodeURIComponent(BOT_CHECK_MESSAGE)}`);
  }

  if (!email) {
    redirect(`/forgot-password?error=${encodeURIComponent("Enter the email on your account.")}`);
  }
  const sb = await getSupabaseServer();
  const origin = siteOrigin();
  const { error } = await sb.auth.resetPasswordForEmail(email, {
    redirectTo: origin
      ? `${origin}/auth/callback?next=${encodeURIComponent("/reset-password")}`
      : undefined,
  });
  if (error) {
    redirect(`/forgot-password?error=${encodeURIComponent(error.message)}`);
  }
  // Always go to the "check your inbox" page (even if the email doesn't exist)
  // so we don't leak account enumeration.
  redirect(`/forgot-password/sent?email=${encodeURIComponent(email)}`);
}

/** Set a new password for the signed-in user (called from /reset-password). */
export async function updatePasswordAction(formData: FormData) {
  const password = String(formData.get("password") || "");
  const confirm = String(formData.get("confirm") || "");
  if (password.length < 8) {
    redirect(`/reset-password?error=${encodeURIComponent("Password must be at least 8 characters.")}`);
  }
  if (password !== confirm) {
    redirect(`/reset-password?error=${encodeURIComponent("Passwords don't match.")}`);
  }
  const sb = await getSupabaseServer();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) {
    redirect(
      `/signin?error=${encodeURIComponent("Your reset link expired. Request a new one.")}`
    );
  }
  const { error } = await sb.auth.updateUser({ password });
  if (error) {
    redirect(`/reset-password?error=${encodeURIComponent(error.message)}`);
  }
  revalidatePath("/", "layout");
  redirect("/profile?password_updated=1");
}

/** OAuth sign-in. Internal helper used by the provider-specific actions below. */
async function startOAuth(provider: "google", next: string) {
  const sb = await getSupabaseServer();
  // Next.js doesn't expose request headers in server actions trivially —
  // rely on NEXT_PUBLIC_SITE_URL or fall back to a relative path Supabase will resolve.
  const origin = process.env.NEXT_PUBLIC_SITE_URL || "";
  const { data, error } = await sb.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}`,
    },
  });
  if (error || !data?.url) {
    redirect(`/signin?error=${encodeURIComponent(error?.message || "OAuth not configured for this provider.")}&next=${encodeURIComponent(next)}`);
  }
  redirect(data!.url);
}

export async function signInWithGoogle(formData: FormData) {
  const next = String(formData.get("next") || "/") || "/";
  await startOAuth("google", next);
}

/** Sign out the current user. */
export async function signOutUserAction() {
  const sb = await getSupabaseServer();
  await sb.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}

// Used by the Header to keep params off the URL.
export async function signOutUser() {
  await signOutUserAction();
}

export async function updateProfileAction(formData: FormData) {
  const displayName = String(formData.get("display_name") || "").trim();
  const avatarUrl = String(formData.get("avatar_url") || "").trim();

  const sb = await getSupabaseServer();
  const {
    data: { user },
  } = await sb.auth.getUser();

  if (!user) {
    redirect("/signin?next=/profile");
  }

  const { error } = await sb.from("profiles").upsert({
    id: user.id,
    email: user.email ?? null,
    display_name: displayName || user.email?.split("@")[0] || null,
    avatar_url: avatarUrl || null,
  });

  if (error) {
    redirect(`/profile?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/", "layout");
  revalidatePath("/profile");
  redirect("/profile?saved=1");
}
