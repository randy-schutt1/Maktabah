"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSupabaseServer } from "./supabase-server";

async function requireUserId(returnTo: string) {
  const sb = await getSupabaseServer();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) redirect(`/signin?next=${encodeURIComponent(returnTo)}`);
  return { userId: user!.id, sb };
}

/**
 * Toggle a content_item bookmark for the current user.
 * formData: content_id (uuid), return_to (path to revalidate + redirect-target if signed out).
 */
export async function toggleContentBookmark(formData: FormData) {
  const contentId = String(formData.get("content_id") || "");
  const returnTo = String(formData.get("return_to") || "/");
  if (!contentId) return;
  const { userId, sb } = await requireUserId(returnTo);

  // Try delete first; if nothing was deleted, insert.
  const { data: deleted, error: delErr } = await sb
    .from("bookmarks")
    .delete()
    .eq("user_id", userId)
    .eq("content_item_id", contentId)
    .select("user_id");
  if (delErr) throw delErr;

  if (!deleted || deleted.length === 0) {
    const { error: insErr } = await sb
      .from("bookmarks")
      .insert({ user_id: userId, content_item_id: contentId });
    if (insErr) throw insErr;
  }

  revalidatePath(returnTo);
  revalidatePath("/profile");
}

/** Toggle a series bookmark. */
export async function toggleSeriesBookmark(formData: FormData) {
  const seriesId = String(formData.get("series_id") || "");
  const returnTo = String(formData.get("return_to") || "/");
  if (!seriesId) return;
  const { userId, sb } = await requireUserId(returnTo);

  const { data: deleted, error: delErr } = await sb
    .from("bookmarks")
    .delete()
    .eq("user_id", userId)
    .eq("series_id", seriesId)
    .select("user_id");
  if (delErr) throw delErr;

  if (!deleted || deleted.length === 0) {
    const { error: insErr } = await sb
      .from("bookmarks")
      .insert({ user_id: userId, series_id: seriesId });
    if (insErr) throw insErr;
  }

  revalidatePath(returnTo);
  revalidatePath("/profile");
}
