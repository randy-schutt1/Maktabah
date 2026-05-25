import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config({ path: ".env.local" });

const client = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const candidateCols = [
  "id", "content_item_id", "created_at", "updated_at", "viewer_id", "ip_address", "user_agent",
  "video_id", "views", "session_id", "event_type", "query", "results_count", "device_type",
  "search_query", "user_id", "metadata"
];

async function probe() {
  console.log("--- Probing content_view_events ---");
  for (const col of candidateCols) {
    const { error } = await client.from("content_view_events").select(col).limit(1);
    if (!error) {
      console.log(`Column '${col}' EXISTS in content_view_events`);
    } else if (!error.message.includes("schema cache")) {
      console.log(`Column '${col}' returns error:`, error.message);
    }
  }

  console.log("\n--- Probing search_events ---");
  for (const col of candidateCols) {
    const { error } = await client.from("search_events").select(col).limit(1);
    if (!error) {
      console.log(`Column '${col}' EXISTS in search_events`);
    } else if (!error.message.includes("schema cache")) {
      console.log(`Column '${col}' returns error:`, error.message);
    }
  }
}
probe();
