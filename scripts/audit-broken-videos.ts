/**
 * audit-broken-videos.ts
 * ──────────────────────
 * Bulk-checks every content_item's video_id against the YouTube Data API
 * to find videos that are removed / private / blocked / unavailable.
 *
 * Run:   pnpm tsx scripts/audit-broken-videos.ts            (dry-run report)
 *        pnpm tsx scripts/audit-broken-videos.ts --unpublish (set publication_status='archived' for dead ones)
 */

import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { config as loadEnv } from "dotenv";

const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, "..");
loadEnv({ path: path.join(projectRoot, ".env.local") });

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const YT_KEY = process.env.YOUTUBE_API_KEY!;
if (!SUPABASE_URL || !SUPABASE_KEY) throw new Error("Missing Supabase env");
if (!YT_KEY) throw new Error("Missing YOUTUBE_API_KEY");

const sb = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: false },
});

const SHOULD_UNPUBLISH = process.argv.includes("--unpublish");

type Row = {
  id: string;
  slug: string;
  title: string;
  video_id: string | null;
  format: string | null;
  source_url: string | null;
  publication_status: string;
};

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

type VideoStatus = {
  ok: boolean;
  reason?: string;
};

async function checkVideos(ids: string[]): Promise<Map<string, VideoStatus>> {
  // Returns map id -> status. Anything missing from the response is treated as "not_found".
  const out = new Map<string, VideoStatus>();
  for (const id of ids) out.set(id, { ok: false, reason: "not_found" });

  for (const batch of chunk(ids, 50)) {
    const url = `https://www.googleapis.com/youtube/v3/videos?part=status,contentDetails&id=${batch.join(",")}&key=${YT_KEY}`;
    const res = await fetch(url);
    if (!res.ok) {
      console.error(`  videos.list error ${res.status}: ${await res.text()}`);
      continue;
    }
    const json = (await res.json()) as {
      items?: Array<{
        id: string;
        status?: {
          uploadStatus?: string;
          privacyStatus?: string;
          embeddable?: boolean;
        };
        contentDetails?: {
          regionRestriction?: { blocked?: string[]; allowed?: string[] };
        };
      }>;
    };
    for (const it of json.items || []) {
      const upload = it.status?.uploadStatus;
      const privacy = it.status?.privacyStatus;
      const embeddable = it.status?.embeddable;
      const reg = it.contentDetails?.regionRestriction;
      // Region check: blocked-in-US OR allowed-list-without-US counts as dead for our purposes.
      const usBlocked =
        (reg?.blocked && reg.blocked.includes("US")) ||
        (reg?.allowed && !reg.allowed.includes("US"));

      if (upload !== "processed") {
        out.set(it.id, { ok: false, reason: `upload=${upload}` });
      } else if (privacy === "private") {
        out.set(it.id, { ok: false, reason: "private" });
      } else if (embeddable === false) {
        out.set(it.id, { ok: false, reason: "not_embeddable" });
      } else if (usBlocked) {
        out.set(it.id, { ok: false, reason: "region_blocked_us" });
      } else {
        out.set(it.id, { ok: true });
      }
    }
  }
  return out;
}

async function checkPlaylists(ids: string[]): Promise<Set<string>> {
  const valid = new Set<string>();
  for (const batch of chunk(ids, 50)) {
    const url = `https://www.googleapis.com/youtube/v3/playlists?part=status&id=${batch.join(",")}&key=${YT_KEY}`;
    const res = await fetch(url);
    if (!res.ok) {
      console.error(`  playlists.list error ${res.status}: ${await res.text()}`);
      continue;
    }
    const json = (await res.json()) as { items?: Array<{ id: string }> };
    for (const it of json.items || []) valid.add(it.id);
  }
  return valid;
}

function isPlaylistId(id: string): boolean {
  return /^(PL|UU|FL|LL|RD|OL|PU)[A-Za-z0-9_-]{10,}$/.test(id);
}

async function main() {
  console.log(`Mode: ${SHOULD_UNPUBLISH ? "UNPUBLISH dead videos" : "DRY RUN (report only)"}`);

  // Paginate around Supabase's 1000-row default cap.
  const rows: Row[] = [];
  const pageSize = 1000;
  let from = 0;
  for (;;) {
    const { data, error } = await sb
      .from("content_items")
      .select("id,slug,title,video_id,format,source_url,publication_status")
      .eq("publication_status", "published")
      .order("id")
      .range(from, from + pageSize - 1);
    if (error) throw error;
    const page = (data || []) as Row[];
    rows.push(...page);
    if (page.length < pageSize) break;
    from += pageSize;
  }
  console.log(`Fetched ${rows.length} published content_items`);

  const missingId: Row[] = [];
  const videoRows: Row[] = [];
  const playlistRows: Row[] = [];

  for (const r of rows) {
    if (!r.video_id) {
      missingId.push(r);
      continue;
    }
    if (isPlaylistId(r.video_id) || r.format === "Playlist") {
      playlistRows.push(r);
    } else {
      videoRows.push(r);
    }
  }

  console.log(`  ${videoRows.length} videos, ${playlistRows.length} playlists, ${missingId.length} missing video_id`);

  const videoIds = Array.from(new Set(videoRows.map((r) => r.video_id!)));
  const playlistIds = Array.from(new Set(playlistRows.map((r) => r.video_id!)));

  console.log("Checking video IDs against YouTube Data API…");
  const videoStatus = await checkVideos(videoIds);
  const okVideoCount = Array.from(videoStatus.values()).filter((v) => v.ok).length;
  console.log(`  ${okVideoCount}/${videoIds.length} videos OK`);

  console.log("Checking playlist IDs…");
  const validPlaylists = await checkPlaylists(playlistIds);
  console.log(`  ${validPlaylists.size}/${playlistIds.length} playlists valid`);

  const deadVideos = videoRows
    .map((r) => ({ row: r, status: videoStatus.get(r.video_id!)! }))
    .filter((x) => !x.status.ok);
  const deadPlaylists = playlistRows.filter((r) => !validPlaylists.has(r.video_id!));

  const dead = [
    ...deadVideos.map((x) => ({ ...x.row, _kind: "VIDEO", _reason: x.status.reason || "?" })),
    ...deadPlaylists.map((r) => ({ ...r, _kind: "PLAYLIST", _reason: "not_found" })),
  ];

  console.log(`\n=== ${dead.length} dead items ===`);
  // Group by reason for readability
  const byReason = new Map<string, typeof dead>();
  for (const d of dead) {
    const k = `${d._kind}:${d._reason}`;
    const arr = byReason.get(k) || [];
    arr.push(d);
    byReason.set(k, arr);
  }
  for (const [k, items] of Array.from(byReason.entries()).sort()) {
    console.log(`\n--- ${k}  (${items.length}) ---`);
    for (const r of items) {
      console.log(`  ${r.video_id}  —  ${r.title}  (slug=${r.slug})`);
    }
  }

  if (missingId.length) {
    console.log(`\n=== ${missingId.length} items with NO video_id ===`);
    for (const r of missingId) {
      console.log(`  ${r.slug}  —  ${r.title}  (source_url=${r.source_url})`);
    }
  }

  if (SHOULD_UNPUBLISH && dead.length) {
    console.log(`\nArchiving ${dead.length} dead items…`);
    const ids = dead.map((r) => r.id) as string[];
    const { error: upErr } = await sb
      .from("content_items")
      .update({ publication_status: "archived" })
      .in("id", ids);
    if (upErr) throw upErr;
    console.log(`  ✓ Archived ${dead.length} rows`);

    console.log("Recomputing per-topic content_count…");
    const { data: topics } = await sb.from("topics").select("id, slug");
    for (const t of topics || []) {
      const { count } = await sb
        .from("content_items")
        .select("id", { count: "exact", head: true })
        .eq("primary_topic_id", t.id)
        .eq("publication_status", "published");
      await sb.from("topics").update({ content_count: count || 0 }).eq("id", t.id);
    }
    console.log("  ✓ Counts updated");
  } else if (dead.length && !SHOULD_UNPUBLISH) {
    console.log(`\nRe-run with --unpublish to archive these.`);
  }

  console.log("\nDone.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
