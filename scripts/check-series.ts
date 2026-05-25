import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config({ path: ".env.local" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false },
});

async function main() {
  console.log("Searching for series...");
  const { data: allSeries, error: se } = await supabase
    .from("series")
    .select("id,title,slug,thumbnail_url,estimated_total_duration_seconds");
    
  if (se) throw se;
  
  const targetSeries = allSeries.filter(s => 
    s.title.toLowerCase().includes("hadith") || 
    s.title.toLowerCase().includes("jannah") ||
    s.slug.toLowerCase().includes("hadith") || 
    s.slug.toLowerCase().includes("jannah")
  );
  
  console.log("Matches in 'series' table:");
  console.log(JSON.stringify(targetSeries, null, 2));

  for (const s of targetSeries) {
    console.log(`\nFetching content_items for: ${s.title} (${s.id})`);
    const { data: items, error: ie } = await supabase
      .from("content_items")
      .select("id,title,slug,thumbnail_url,video_id,format,source_url")
      .eq("series_id", s.id);
      
    if (ie) throw ie;
    console.log(`Found ${items.length} items:`);
    console.log(JSON.stringify(items, null, 2));
  }
}

main().catch(console.error);
