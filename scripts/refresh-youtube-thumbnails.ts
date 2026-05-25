import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { extractYouTubeVideoId, resolveYouTubeThumbnail } from "../src/lib/youtube";

dotenv.config({ path: ".env.local" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing Supabase URL or key.");
}

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false },
});

async function main() {
  const { data, error } = await supabase
    .from("content_items")
    .select("id,title,source_url,video_id,thumbnail_url")
    .eq("source_platform", "YouTube")
    .like("thumbnail_url", "%hqdefault%")
    .not("publication_status", "eq", "archived");

  if (error) throw error;

  let updated = 0;
  let skipped = 0;

  for (const item of data || []) {
    const videoId = item.video_id || extractYouTubeVideoId(item.source_url);
    if (!videoId) {
      skipped += 1;
      continue;
    }

    const thumbnail = await resolveYouTubeThumbnail(videoId);
    if (!thumbnail || thumbnail === item.thumbnail_url) {
      skipped += 1;
      continue;
    }

    const { error: updateError } = await supabase
      .from("content_items")
      .update({ thumbnail_url: thumbnail })
      .eq("id", item.id);

    if (updateError) {
      console.warn(`Skipped ${item.title}: ${updateError.message}`);
      skipped += 1;
    } else {
      updated += 1;
      console.log(`Updated ${item.title}`);
    }
  }

  console.log(JSON.stringify({ updated, skipped }, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
