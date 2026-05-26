"use server";

import { redirect } from "next/navigation";
import { getSupabaseAdmin } from "@/lib/supabase";
import { requireAdmin } from "@/lib/admin-guard";

export async function saveContent(formData: FormData) {
  await requireAdmin();
  const id = formData.get("id") as string;
  const action = formData.get("action") as string;
  const sb = getSupabaseAdmin();
  await sb
    .from("content_items")
    .update({
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      embed_url: formData.get("embed_url") as string,
      source_url: formData.get("source_url") as string,
      language: formData.get("language") as string,
      duration_seconds: Number(formData.get("duration_seconds") || 0),
      content_type: formData.get("content_type") as string,
      level: formData.get("level") as string,
      tags: ((formData.get("tags") as string) || "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      publication_status: action === "save" ? "published" : "draft",
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  redirect("/admin/content");
}
