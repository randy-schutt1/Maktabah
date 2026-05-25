import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { fetchPlaylistItems, isPlaylistId } from "../src/lib/youtube";

dotenv.config({ path: ".env.local" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false },
});

async function main() {
  console.log("Resolving playlist series thumbnails...");
  
  // 1. Fetch content items that are playlists
  const { data: items, error: ie } = await supabase
    .from("content_items")
    .select("id,title,video_id,series_id,thumbnail_url")
    .eq("format", "Playlist");
    
  if (ie) throw ie;
  
  console.log(`Found ${items.length} playlist content items.`);
  let updatedCount = 0;

  for (const item of items) {
    const playlistId = item.video_id;
    if (!isPlaylistId(playlistId)) {
      console.log(`Skipping item "${item.title}": video_id "${playlistId}" is not a valid playlist ID.`);
      continue;
    }
    
    console.log(`\nFetching playlist items for "${item.title}" (${playlistId})...`);
    const result = await fetchPlaylistItems(playlistId, { max: 5 });
    
    if (result.source !== "youtube_api" || result.videos.length === 0) {
      console.log(`Could not fetch playlist items from YouTube for ${playlistId}. Source: ${result.source}, error: ${result.error}`);
      continue;
    }
    
    // Get the first video thumbnail!
    const realThumbnail = result.videos[0].thumbnail_url;
    if (!realThumbnail) {
      console.log(`No thumbnail found for the first video in playlist ${playlistId}`);
      continue;
    }
    
    console.log(`Real thumbnail found: ${realThumbnail}`);
    
    // Update the content item thumbnail
    const { error: ue } = await supabase
      .from("content_items")
      .update({ thumbnail_url: realThumbnail })
      .eq("id", item.id);
      
    if (ue) {
      console.error(`Failed to update content_item ${item.id}:`, ue.message);
    } else {
      console.log(`Successfully updated content_item "${item.title}"`);
    }

    // If it is part of a series, update the series thumbnail too!
    if (item.series_id) {
      const { error: se } = await supabase
        .from("series")
        .update({ thumbnail_url: realThumbnail })
        .eq("id", item.series_id);
        
      if (se) {
        console.error(`Failed to update series ${item.series_id}:`, se.message);
      } else {
        console.log(`Successfully updated series thumbnail for series_id: ${item.series_id}`);
      }
    }
    
    updatedCount++;
  }
  
  console.log(`\n✓ Process finished. Updated ${updatedCount} playlists.`);
}

main().catch(console.error);
