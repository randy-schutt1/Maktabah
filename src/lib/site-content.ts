import { getSupabase } from "./supabase";
import { unstable_cache } from "next/cache";

export type SiteContentRow = {
  id: string;
  label: string;
  description: string | null;
  kind: "text" | "markdown" | "url";
  value: string;
  updated_at: string;
  updated_by: string | null;
};

async function loadAll(): Promise<Map<string, SiteContentRow>> {
  const sb = getSupabase();
  const { data } = await sb.from("site_content").select("*").order("id");
  const m = new Map<string, SiteContentRow>();
  for (const r of (data || []) as SiteContentRow[]) m.set(r.id, r);
  return m;
}

const cached = unstable_cache(
  async () => Object.fromEntries(await loadAll()),
  ["site_content_all_v1"],
  { revalidate: 60, tags: ["site_content"] }
);

/** Fetch all editable site content as a map { id -> row }. Cached for 60s, invalidated via the 'site_content' tag. */
export async function fetchSiteContent(): Promise<Record<string, SiteContentRow>> {
  return cached();
}

/** Get a single string value with a fallback if the slot is missing. */
export async function siteText(id: string, fallback = ""): Promise<string> {
  const all = await fetchSiteContent();
  return all[id]?.value || fallback;
}

/** Fetch all rows (uncached) — used by the admin editor. */
export async function fetchSiteContentFresh(): Promise<SiteContentRow[]> {
  const map = await loadAll();
  return Array.from(map.values());
}
