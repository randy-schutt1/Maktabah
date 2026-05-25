import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { TOPIC_TAXONOMY } from "../src/lib/topic-taxonomy";

dotenv.config({ path: ".env.local" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing Supabase environment variables.");
}

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false },
});

type TopicRow = {
  id: string;
  slug: string;
};

type ContentRow = {
  primary_topic_id: string | null;
};

async function main() {
  const { data: topics, error: topicsError } = await supabase
    .from("topics")
    .select("id, slug")
    .returns<TopicRow[]>();

  if (topicsError) throw topicsError;

  const topicSlugs = new Set((topics || []).map((topic) => topic.slug));
  const unknownTopicSlugs = [...topicSlugs].filter((slug) => !TOPIC_TAXONOMY[slug]).sort();
  const missingTopicSlugs = Object.keys(TOPIC_TAXONOMY)
    .filter((slug) => !topicSlugs.has(slug))
    .sort();

  let updatedTopics = 0;

  for (const [slug, entry] of Object.entries(TOPIC_TAXONOMY)) {
    if (!topicSlugs.has(slug)) continue;

    const { error } = await supabase
      .from("topics")
      .update({
        category_group: entry.category_group,
        display_name: entry.display_name || null,
        tagline: entry.tagline || null,
        beginner_friendly: entry.beginner_friendly ?? false,
        sort_order: entry.sort_order,
      })
      .eq("slug", slug);

    if (error) throw error;
    updatedTopics += 1;
  }

  const { data: contentRows, error: contentError } = await supabase
    .from("content_items")
    .select("primary_topic_id")
    .eq("publication_status", "published")
    .returns<ContentRow[]>();

  if (contentError) throw contentError;

  const counts = new Map<string, number>();
  for (const item of contentRows || []) {
    if (!item.primary_topic_id) continue;
    counts.set(item.primary_topic_id, (counts.get(item.primary_topic_id) || 0) + 1);
  }

  for (const topic of topics || []) {
    const { error } = await supabase
      .from("topics")
      .update({ content_count: counts.get(topic.id) || 0 })
      .eq("id", topic.id);

    if (error) throw error;
  }

  console.log(`Updated ${updatedTopics} topics`);
  console.log("Recalculated content counts");
  console.log(`Unknown topic slugs: ${unknownTopicSlugs.length}`);
  if (unknownTopicSlugs.length > 0) {
    console.log(unknownTopicSlugs.map((slug) => ` - ${slug}`).join("\n"));
  }
  console.log(`Missing mapped topic slugs: ${missingTopicSlugs.length}`);
  if (missingTopicSlugs.length > 0) {
    console.log(missingTopicSlugs.map((slug) => ` - ${slug}`).join("\n"));
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
