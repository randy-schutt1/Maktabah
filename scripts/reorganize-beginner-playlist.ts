import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config({ path: ".env.local" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false },
});

// The Series ID for "New Muslim Beginner"
const SERIES_ID = "5950607d-ba63-4426-8234-e05081bbc18b";
const TOPIC_ID = "7adc4761-7180-4716-b3be-2fc362fd9196"; // New Muslim Topic ID
const INSTITUTION_ID = "cc7357c3-fbbf-4715-aec9-a2f3a117c3cb"; // SFM Academy / Default Institution

// Videos structured pedagogically by a passionate teacher
const NEW_VIDEOS = [
  // --- Unit 1: Welcome & Encouragement ---
  {
    title: "1 · I'm Ready to Revert... What's Next?",
    slug: "new-muslim-ready-to-revert-whats-next",
    description: "A warm, encouraging welcome to the deen from Mufti Menk. Learn how to take your first steps peacefully without feeling overwhelmed.",
    video_id: "xLRDTpYxJQg",
    duration_seconds: 357, // 5m 57s
    speaker_id: "8ec5adaf-33a2-40fb-83fc-6201ae85da71", // Mufti Menk
  },
  {
    title: "2 · Advice to Recent Reverts",
    slug: "new-muslim-advice-to-recent-reverts",
    description: "Crucial guidance for new Muslims on pacing your study, managing life transitions, and growing your faith at a sustainable, healthy rate.",
    video_id: "MLRLW-Co80Y",
    duration_seconds: 592, // 9m 52s
    speaker_id: "8ec5adaf-33a2-40fb-83fc-6201ae85da71", // Mufti Menk
  },
  {
    title: "3 · 5 Things to Prioritize as a New Revert",
    slug: "new-muslim-5-things-to-prioritize",
    description: "Establishing your daily priorities as a new convert to Islam. Learn how to focus on the essentials and avoid common causes of burn-out.",
    video_id: "W7pCLAG60mI",
    duration_seconds: 792, // 13m 12s
    speaker_id: "3682bdf4-6455-4b3c-85a7-3f8fcc9159ff", // SFM-Academy
  },

  // --- Unit 2: Purification & Cleanliness ---
  {
    title: "4 · Ablution and Bath (Wudu & Ghusl)",
    slug: "new-muslim-wudu-and-ghusl-taharah",
    description: "An essential guide to spiritual and physical cleanliness in Islam. Understand the concepts and times for Wudu (ablution) and Ghusl (full bath).",
    video_id: "ojKz4G5iQVo",
    duration_seconds: 647, // 10m 47s
    speaker_id: "3682bdf4-6455-4b3c-85a7-3f8fcc9159ff", // SFM-Academy
  },
  {
    title: "5 · Practical Wudu (Ablution) Walkthrough",
    slug: "new-muslim-how-to-wudu-practical",
    description: "A slow, detailed physical demonstration of how to perform Wudu (ablution) exactly the way the Prophet ﷺ taught us.",
    video_id: "wavYIjjSJis",
    duration_seconds: 534, // 8m 54s
    speaker_id: "3682bdf4-6455-4b3c-85a7-3f8fcc9159ff", // SFM-Academy
  },

  // --- Unit 3: Introduction to Salah (Prayer) ---
  {
    title: "6 · What is a Rakat in Salah?",
    slug: "new-muslim-salah-what-is-a-rakat",
    description: "Demystifying the structure of Muslim prayer. Learn what a 'Rakat' (unit of prayer) is and how it forms the basis of daily Salah.",
    video_id: "mzp-rXH_8f8",
    duration_seconds: 167, // 2m 47s
    speaker_id: "3682bdf4-6455-4b3c-85a7-3f8fcc9159ff", // SFM-Academy
  },
  {
    title: "7 · Preconditions of Prayer (Salah)",
    slug: "new-muslim-preconditions-of-prayer",
    description: "A clean, visual guide to the pre-conditions of prayer, including cleanliness of clothes and space, covering the body, facing Qiblah, and timing.",
    video_id: "vv5U5Xc6AU0",
    duration_seconds: 267, // 4m 27s
    speaker_id: "3682bdf4-6455-4b3c-85a7-3f8fcc9159ff", // SFM-Academy
  },
  {
    title: "8 · How to Recite Surah Fatiha",
    slug: "new-muslim-surah-fatiha-recitation",
    description: "Step-by-step pronunciation and recitation walkthrough of the opening chapter of the Quran, which is read in every single unit of prayer.",
    video_id: "Q3gyQQCgdE0",
    duration_seconds: 314, // 5m 14s
    speaker_id: "3682bdf4-6455-4b3c-85a7-3f8fcc9159ff", // SFM-Academy
  },
  {
    title: "9 · Learn a Short Surah for Prayer",
    slug: "new-muslim-learn-short-surah-recitation",
    description: "Learn a basic short chapter from the Quran to read in your prayers alongside Surah Al-Fatiha, with slow pronunciation guidance.",
    video_id: "eTd67lvnVRg",
    duration_seconds: 422, // 7m 2s
    speaker_id: "3682bdf4-6455-4b3c-85a7-3f8fcc9159ff", // SFM-Academy
  },
  {
    title: "10 · How to Read Surah Al-Kawthar",
    slug: "new-muslim-how-to-read-surah-al-kawthar",
    description: "A simple guide to learning and memorizing Surah Al-Kawthar, the shortest chapter in the Qur'an, perfect for absolute beginners.",
    video_id: "G4xfh0Q5UWY",
    duration_seconds: 181, // 3m 1s
    speaker_id: "3682bdf4-6455-4b3c-85a7-3f8fcc9159ff", // SFM-Academy
  },

  // --- Unit 4: Step-by-Step Movements & Phrases ---
  {
    title: "11 · How to Bow (Ruku) in Prayer",
    slug: "new-muslim-how-to-pray-ruku-bowing",
    description: "Understanding the correct physical posture and the essential phrases to recite during the bowing position (Ruku).",
    video_id: "mjpmXxSn03c",
    duration_seconds: 40, // 40s
    speaker_id: "3682bdf4-6455-4b3c-85a7-3f8fcc9159ff", // SFM-Academy
  },
  {
    title: "12 · Rising from Bowing (Qawmah)",
    slug: "new-muslim-salah-what-to-read-qawmah",
    description: "What to say and how to stand when rising back up from the bowing position to standing (Qawmah).",
    video_id: "kkVSGCFOWe4",
    duration_seconds: 129, // 2m 9s
    speaker_id: "3682bdf4-6455-4b3c-85a7-3f8fcc9159ff", // SFM-Academy
  },
  {
    title: "13 · Prostration (Sajdah) Explained",
    slug: "new-muslim-salah-what-to-read-sajdah",
    description: "Learning the correct posture of prostration (Sajdah) and what is recited while closest to Allah.",
    video_id: "3QI5F_qnjzg",
    duration_seconds: 93, // 1m 33s
    speaker_id: "3682bdf4-6455-4b3c-85a7-3f8fcc9159ff", // SFM-Academy
  },
  {
    title: "14 · How to Recite Tashahhud",
    slug: "new-muslim-salah-how-to-read-tashahhud",
    description: "A step-by-step recitation guide to the sitting testimony of faith (Tashahhud) read in the middle and end of Salah.",
    video_id: "_bOfXOZJnVc",
    duration_seconds: 214, // 3m 34s
    speaker_id: "3682bdf4-6455-4b3c-85a7-3f8fcc9159ff", // SFM-Academy
  },
  {
    title: "15 · Sending Salutations on the Prophet ﷺ",
    slug: "new-muslim-salah-salutations-on-prophet",
    description: "How to recite the Abrahamic prayers (Durood/Salawat) in the final sitting position of Salah.",
    video_id: "pTg-9iYoyU4",
    duration_seconds: 240, // 4m 0s
    speaker_id: "3682bdf4-6455-4b3c-85a7-3f8fcc9159ff", // SFM-Academy
  },
  {
    title: "16 · Final Supplication & Taslim",
    slug: "new-muslim-salah-final-supplication",
    description: "The beautiful final prayers before completing your Salah with the greetings of peace (Taslim).",
    video_id: "BR3CFcX7ZW0",
    duration_seconds: 168, // 2m 48s
    speaker_id: "3682bdf4-6455-4b3c-85a7-3f8fcc9159ff", // SFM-Academy
  },

  // --- Unit 5: Practice Run & Full Salah walkthroughs ---
  {
    title: "17 · How to Pray 2 Rakat (Fajr)",
    slug: "new-muslim-how-to-pray-2-rakat-fajr",
    description: "A complete, step-by-step practice walkthrough of a full 2 Rakat prayer (such as Fajr) for absolute beginners.",
    video_id: "AIHuXzvZC-M",
    duration_seconds: 426, // 7m 6s
    speaker_id: "3682bdf4-6455-4b3c-85a7-3f8fcc9159ff", // SFM-Academy
  },
  {
    title: "18 · How to Pray 3 Rakat (Maghrib)",
    slug: "new-muslim-how-to-pray-3-rakat-maghrib",
    description: "A complete, step-by-step practice walkthrough of a full 3 Rakat prayer (such as Maghrib) for converts.",
    video_id: "ns90MHV1UJE",
    duration_seconds: 509, // 8m 29s
    speaker_id: "3682bdf4-6455-4b3c-85a7-3f8fcc9159ff", // SFM-Academy
  },
  {
    title: "19 · How to Pray 4 Rakat Salah",
    slug: "new-muslim-how-to-pray-4-rakat-salah",
    description: "A complete walkthrough of the standard 4 Rakat prayer (Dhuhr, Asr, Isha) designed for very new converts.",
    video_id: "AhhJDlp-VGI",
    duration_seconds: 601, // 10m 1s
    speaker_id: "3682bdf4-6455-4b3c-85a7-3f8fcc9159ff", // SFM-Academy
  },

  // --- Unit 6: Integration ---
  {
    title: "20 · Arabic Words for Everyday Muslim Life",
    slug: "new-muslim-learning-arabic-vocabulary",
    description: "Learn the common everyday Arabic phrases used by Muslims (Assalamu Alaikum, Alhamdulillah, Inshallah, etc.) and what they mean.",
    video_id: "bM0GMlxa0ZQ",
    duration_seconds: 180, // 3m 0s
    speaker_id: "3682bdf4-6455-4b3c-85a7-3f8fcc9159ff", // SFM-Academy
  },
];

async function main() {
  console.log("Reorganizing Beginner Playlist into individual database records...");

  // 1. Delete the old playlist row in content_items that was dynamically loaded
  console.log("Removing old dynamic playlist content item...");
  const { error: de } = await supabase
    .from("content_items")
    .delete()
    .eq("slug", "new-muslim-revert-beginners-guide-to-understanding-islam-complete-series-107");

  if (de) {
    console.error("Warning deleting old row:", de.message);
  } else {
    console.log("Deleted old dynamic playlist content item record.");
  }

  // 2. Clear out any other content items under this series to avoid duplicates
  console.log("Clearing existing items in the series...");
  const { error: cl } = await supabase
    .from("content_items")
    .delete()
    .eq("series_id", SERIES_ID);

  if (cl) throw cl;
  console.log("Cleaned old series items.");

  // 3. Insert the 20 new videos
  console.log(`Inserting ${NEW_VIDEOS.length} pedagogically structured videos...`);
  let inserted = 0;
  for (let i = 0; i < NEW_VIDEOS.length; i++) {
    const video = NEW_VIDEOS[i];
    const episodeNum = i + 1;
    const thumbnail = `https://i.ytimg.com/vi/${video.video_id}/maxresdefault.jpg`;
    const embedUrl = `https://www.youtube.com/embed/${video.video_id}`;
    const sourceUrl = `https://www.youtube.com/watch?v=${video.video_id}`;
    
    const row = {
      title: video.title,
      slug: video.slug,
      description: video.description,
      source_url: sourceUrl,
      embed_url: embedUrl,
      source_platform: "YouTube",
      thumbnail_url: thumbnail,
      duration_seconds: video.duration_seconds,
      language: "English",
      content_type: "Episode",
      level: "Beginner",
      primary_topic_id: TOPIC_ID,
      secondary_topics: ["New Muslim Beginner"],
      tags: ["New Muslim", "New Muslim Beginner", "SFM-Academy", "Guide"],
      speaker_id: video.speaker_id,
      institution_id: INSTITUTION_ID,
      series_id: SERIES_ID,
      episode_number: episodeNum,
      review_status: "reviewed",
      publication_status: "published",
      views: 0,
      internal_notes: `Enriched single video for the new Muslim beginner course. Step ${episodeNum}.`,
      video_id: video.video_id,
      source_type: "Single Video",
      format: "Single Video",
      subject: "New Muslim Beginner",
      priority: "MVP",
      sensitive_topic: false,
      is_home_featured: false,
    };

    const { error: ie } = await supabase.from("content_items").insert(row);
    if (ie) {
      console.error(`Failed to insert video "${video.title}":`, ie.message);
    } else {
      console.log(`✓ Inserted Step ${episodeNum}: ${video.title}`);
      inserted++;
    }
  }

  // 4. Update the parent series record with the new high-quality thumbnail
  console.log("Updating series record...");
  const { error: se } = await supabase
    .from("series")
    .update({
      thumbnail_url: `https://i.ytimg.com/vi/${NEW_VIDEOS[0].video_id}/maxresdefault.jpg`,
      total_episodes: NEW_VIDEOS.length,
      estimated_total_duration_seconds: NEW_VIDEOS.reduce((sum, v) => sum + v.duration_seconds, 0),
    })
    .eq("id", SERIES_ID);

  if (se) {
    console.error("Failed to update series metadata:", se.message);
  } else {
    console.log("✓ Successfully updated parent series total episodes, duration and thumbnail!");
  }

  console.log(`\n✓ Process finished successfully. Inserted ${inserted} of ${NEW_VIDEOS.length} items.`);
}

main().catch(console.error);
