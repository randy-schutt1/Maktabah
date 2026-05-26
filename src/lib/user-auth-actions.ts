"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSupabaseServer } from "./supabase-server";

/** Email/password sign-up. */
export async function signUpAction(formData: FormData) {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const displayName = String(formData.get("display_name") || "").trim();
  const next = String(formData.get("next") || "/") || "/";

  if (!email || !password) {
    redirect(`/signup?error=${encodeURIComponent("Email and password are required.")}&next=${encodeURIComponent(next)}`);
  }
  if (password.length < 8) {
    redirect(`/signup?error=${encodeURIComponent("Password must be at least 8 characters.")}&next=${encodeURIComponent(next)}`);
  }

  const sb = await getSupabaseServer();
  const { error } = await sb.auth.signUp({
    email,
    password,
    options: {
      data: { display_name: displayName || email.split("@")[0] },
    },
  });
  if (error) {
    redirect(`/signup?error=${encodeURIComponent(error.message)}&next=${encodeURIComponent(next)}`);
  }
  revalidatePath("/", "layout");
  redirect(next);
}

/** Email/password sign-in. */
export async function signInAction(formData: FormData) {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const next = String(formData.get("next") || "/") || "/";

  const sb = await getSupabaseServer();
  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) {
    redirect(`/signin?error=${encodeURIComponent(error.message)}&next=${encodeURIComponent(next)}`);
  }
  revalidatePath("/", "layout");
  redirect(next);
}

/** OAuth sign-in. Internal helper used by the provider-specific actions below. */
async function startOAuth(provider: "google" | "apple", next: string) {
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

export async function signInWithApple(formData: FormData) {
  const next = String(formData.get("next") || "/") || "/";
  await startOAuth("apple", next);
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
