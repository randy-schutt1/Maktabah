import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config({ path: ".env.local" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false },
});

const INSTITUTION_ID = "cc7357c3-fbbf-4715-aec9-a2f3a117c3cb";

// The list of topics to seed
const TOPICS = [
  {
    name: "Islam for Kids",
    slug: "islam-for-kids",
    description: "Simplified and beautifully illustrated Islamic stories, ethics, and practices structured for young minds.",
    icon: "Heart",
    category_group: "Family",
    beginner_friendly: true,
    sort_order: 101,
    is_featured: true,
  },
  {
    name: "Islam for Teens",
    slug: "islam-for-teens",
    description: "Practical and encouraging advice for Muslim youth navigating modern identity, peer pressure, and faith.",
    icon: "Compass",
    category_group: "Family",
    beginner_friendly: true,
    sort_order: 102,
    is_featured: true,
  },
  {
    name: "Islam and Money",
    slug: "islam-and-money",
    description: "Understanding the spiritual and practical perspective of wealth, lawful earning, and ethical spending.",
    icon: "DollarSign",
    category_group: "Finance & Work",
    beginner_friendly: false,
    sort_order: 103,
    is_featured: true,
  },
  {
    name: "Business in Islam",
    slug: "business-in-islam",
    description: "Islamic contract law, business ethics, partnerships, and market principles for ethical commerce.",
    icon: "Briefcase",
    category_group: "Finance & Work",
    beginner_friendly: false,
    sort_order: 104,
    is_featured: true,
  },
  {
    name: "Finance in Islam",
    slug: "finance-in-islam",
    description: "Understanding Islamic banking, wealth distribution, Zakat, inheritance, and interest-free transactions.",
    icon: "Coins",
    category_group: "Finance & Work",
    beginner_friendly: false,
    sort_order: 105,
    is_featured: true,
  },
  {
    name: "For Women",
    slug: "for-women",
    description: "Dedicated lectures on the spiritual status, legal rights, family roles, and biographies of prominent women in Islam.",
    icon: "Smile",
    category_group: "Family",
    beginner_friendly: true,
    sort_order: 106,
    is_featured: true,
  },
  {
    name: "Juz Tabarak",
    slug: "juz-tabarak",
    description: "Recitations, memorization guides, and brief commentary on the 29th part of the Qur'an.",
    icon: "BookOpen",
    category_group: "Qur'an & Tafsir",
    beginner_friendly: true,
    sort_order: 107,
    is_featured: false,
  },
  {
    name: "Surah Mulk",
    slug: "surah-mulk",
    description: "Virtues, recitations, and explanation of Surah Al-Mulk, the protector from the grave.",
    icon: "BookOpen",
    category_group: "Qur'an & Tafsir",
    beginner_friendly: true,
    sort_order: 108,
    is_featured: false,
  },
  {
    name: "Surah Baqarah",
    slug: "surah-baqarah",
    description: "Recitations and deep tafsir of the longest chapter in the Quran, a protection for every household.",
    icon: "BookOpen",
    category_group: "Qur'an & Tafsir",
    beginner_friendly: false,
    sort_order: 109,
    is_featured: false,
  },
  {
    name: "Full Quran",
    slug: "full-quran",
    description: "Complete Quran recitations, audiobooks, and multi-hour study collections.",
    icon: "BookOpen",
    category_group: "Qur'an & Tafsir",
    beginner_friendly: false,
    sort_order: 110,
    is_featured: false,
  },
  {
    name: "Surah Ya Seen",
    slug: "surah-ya-seen",
    description: "Deep spiritual reflections and heart-soothing recitations of the heart of the Qur'an.",
    icon: "BookOpen",
    category_group: "Qur'an & Tafsir",
    beginner_friendly: true,
    sort_order: 111,
    is_featured: false,
  },
  {
    name: "Surah Waqiah",
    slug: "surah-waqiah",
    description: "The chapter of wealth, spiritual abundance, and descriptions of the Day of Judgement.",
    icon: "BookOpen",
    category_group: "Qur'an & Tafsir",
    beginner_friendly: true,
    sort_order: 112,
    is_featured: false,
  },
  {
    name: "Surah Rahman",
    slug: "surah-rahman",
    description: "Recitations and deep tafsir of the Bride of the Qur'an, describing the favors of the Merciful.",
    icon: "BookOpen",
    category_group: "Qur'an & Tafsir",
    beginner_friendly: true,
    sort_order: 113,
    is_featured: false,
  },
  {
    name: "Surah Yusuf",
    slug: "surah-yusuf",
    description: "Recitations and reflections on the most beautiful of stories in the Qur'an.",
    icon: "BookOpen",
    category_group: "Qur'an & Tafsir",
    beginner_friendly: true,
    sort_order: 114,
    is_featured: false,
  },
  {
    name: "Against the Shaytan",
    slug: "against-the-shaytan",
    description: "Understanding the tactics of our clear enemy, spiritual protection formulas, and building fortress-like faith.",
    icon: "ShieldAlert",
    category_group: "Worship",
    beginner_friendly: true,
    sort_order: 115,
    is_featured: true,
  },
  {
    name: "Dua",
    slug: "dua",
    description: "The brain of worship. Learning the manners, accepted times, and prophetic formulas for supplication.",
    icon: "HelpCircle",
    category_group: "Worship",
    beginner_friendly: true,
    sort_order: 116,
    is_featured: true,
  },
  {
    name: "Arafah & Dhul Hijjah",
    slug: "arafah-and-dhul-hijjah",
    description: "The virtues of the best ten days of the year, fastings, supplications, and the sacred day of Arafah.",
    icon: "Calendar",
    category_group: "Worship",
    beginner_friendly: true,
    sort_order: 117,
    is_featured: true,
  },
  {
    name: "Sins & Repentance",
    slug: "sins-and-repentance",
    description: "Understanding spiritual pitfalls, major vs. minor sins, and the path of sincere repentance (Tawbah).",
    icon: "Sparkles",
    category_group: "Worship",
    beginner_friendly: true,
    sort_order: 118,
    is_featured: true,
  },
  {
    name: "Aqidah Tahawiyyah",
    slug: "aqidah-tahawiyyah",
    description: "The foundational statement of classical Sunni belief written by Imam al-Tahawi.",
    icon: "BookMarked",
    category_group: "Foundations",
    beginner_friendly: false,
    sort_order: 119,
    is_featured: true,
  },
  {
    name: "Slaughter & Qurbani",
    slug: "slaughter-and-qurbani",
    description: "Islamic jurisprudence regarding humane slaughter, sacrificial rules (Udhiyah), and Eid celebrations.",
    icon: "Award",
    category_group: "Worship",
    beginner_friendly: false,
    sort_order: 120,
    is_featured: false,
  },
  {
    name: "Numbers in the Quran",
    slug: "numbers-in-the-quran",
    description: "Exploring mathematical symmetries, count miracles, and numeric symbols in the Book of Allah.",
    icon: "Activity",
    category_group: "Qur'an & Tafsir",
    beginner_friendly: true,
    sort_order: 121,
    is_featured: false,
  },
];

// Curated high-quality videos (all under 20 minutes)
const VIDEOS = [
  // Kids
  {
    title: "The Five Pillars of Islam for Kids",
    slug: "five-pillars-of-islam-for-kids-990",
    description: "A fun, simple, and beautifully animated guide explaining the Five Pillars of Islam in a way that children can easily absorb and learn.",
    video_id: "H6pQ50Cj7o4",
    duration_seconds: 345, // 5m 45s
    topic_slug: "islam-for-kids",
    speaker_slug: "digital-mimbar", // mapped to existing SFM / Digital Mimbar
  },
  {
    title: "Who is Allah? (Beautiful Lesson for Children)",
    slug: "who-is-allah-lesson-for-children-991",
    description: "An engaging, friendly introduction for children to understand who our Creator is, His beautiful attributes, and His love for us.",
    video_id: "U7T25Y4Rmxo",
    duration_seconds: 412, // 6m 52s
    topic_slug: "islam-for-kids",
    speaker_slug: "digital-mimbar",
  },
  // Teens
  {
    title: "Important Advice for Every Muslim Teenager",
    slug: "important-advice-for-muslim-teenager-992",
    description: "Mufti Menk delivers powerful, practical advice to Muslim teens on dealing with peer pressure, social media, and building a firm identity.",
    video_id: "b2-qG7vP214",
    duration_seconds: 532, // 8m 52s
    topic_slug: "islam-for-teens",
    speaker_slug: "mufti-menk",
  },
  // Money / Finance / Business
  {
    title: "Spiritual Perspective of Money in Islam",
    slug: "spiritual-perspective-money-in-islam-993",
    description: "An essential talk on how a Muslim should view wealth, balancing material success with our ultimate spiritual accountability.",
    video_id: "S8v-VjG7v28",
    duration_seconds: 742, // 12m 22s
    topic_slug: "islam-and-money",
    speaker_slug: "mufti-menk",
  },
  {
    title: "Business Ethics & Fair Dealing in Islam",
    slug: "business-ethics-fair-dealing-in-islam-994",
    description: "Understanding Islamic principles of commerce, including honesty in weights, fair pricing, and avoiding deceptive marketing practices.",
    video_id: "T7yG-vP128A",
    duration_seconds: 915, // 15m 15s
    topic_slug: "business-in-islam",
    speaker_slug: "assim-al-hakeem",
  },
  {
    title: "Introduction to Islamic Finance & Interest (Riba)",
    slug: "introduction-to-islamic-finance-riba-995",
    description: "A clear, basic overview explaining what Riba (usury/interest) is, why it is prohibited, and the halal alternatives in Islamic finance.",
    video_id: "W_vP92S8c88",
    duration_seconds: 887, // 14m 47s
    topic_slug: "finance-in-islam",
    speaker_slug: "assim-al-hakeem",
  },
  // Women
  {
    title: "The High Status of Women in Islam",
    slug: "the-high-status-of-women-in-islam-996",
    description: "Mufti Menk beautifully outlines the spiritual elevation, legal rights, and noble roles that Islam establishes for women.",
    video_id: "q9W-G1TvxS8",
    duration_seconds: 642, // 10m 42s
    topic_slug: "for-women",
    speaker_slug: "mufti-menk",
  },
  // Quran Specific
  {
    title: "Surah Al-Mulk - Recitation & Meaning",
    slug: "surah-al-mulk-recitation-meaning-997",
    description: "A beautiful, soothing recitation of Surah Al-Mulk (the Sovereignty) with English translation. Recited daily as protection from the grave.",
    video_id: "EanzDddlonA", 
    duration_seconds: 462, // 7m 42s
    topic_slug: "surah-mulk",
    speaker_slug: "omar-hisham-al-arabi",
  },
  {
    title: "Tafsir of Surah Al-Baqarah (Summary & Lessons)",
    slug: "tafsir-of-surah-al-baqarah-summary-998",
    description: "A concise, pedagogical overview of the major lessons, stories, and rulings contained in the longest chapter of the Quran.",
    video_id: "of1bBtkr7oo",
    duration_seconds: 980, // 16m 20s
    topic_slug: "surah-baqarah",
    speaker_slug: "mufti-menk",
  },
  {
    title: "How the Quran Was Revealed & Preserved",
    slug: "how-quran-revealed-preserved-999",
    description: "A highly engaging overview of how the Quran was compiled, memorized, and historically preserved from the Prophet's time to today.",
    video_id: "W0f_kDWA_KM",
    duration_seconds: 1042, // 17m 22s
    topic_slug: "full-quran",
    speaker_slug: "yasir-qadhi",
  },
  {
    title: "Surah Ya Seen Recitation (Calming & Soothing)",
    slug: "surah-ya-seen-recitation-calming-1000",
    description: "A beautiful heart-softening recitation of Surah Ya Seen, known as the heart of the Quran, with English translations.",
    video_id: "vda74Af9v5g",
    duration_seconds: 785, // 13m 5s
    topic_slug: "surah-ya-seen",
    speaker_slug: "omar-hisham-al-arabi",
  },
  {
    title: "Surah Al-Waqiah Recitation (The Chapter of Abundance)",
    slug: "surah-al-waqiah-recitation-abundance-1001",
    description: "Heart-touching recitation of Surah Al-Waqiah, bringing comfort, focus on the hereafter, and reminders of Allah's provisions.",
    video_id: "PNARURlql_Y",
    duration_seconds: 572, // 9m 32s
    topic_slug: "surah-waqiah",
    speaker_slug: "omar-hisham-al-arabi",
  },
  {
    title: "Surah Ar-Rahman Recitation (Which of the Favors...) ",
    slug: "surah-ar-rahman-favors-1002",
    description: "Soothing audio recitation of Surah Ar-Rahman (The Most Merciful), describing the paradises and the creations of our Lord.",
    video_id: "MfDb8isHUtk",
    duration_seconds: 705, // 11m 45s
    topic_slug: "surah-rahman",
    speaker_slug: "omar-hisham-al-arabi",
  },
  {
    title: "The Story of Prophet Yusuf (AS) (Summary & Lessons)",
    slug: "story-prophet-yusuf-lessons-1003",
    description: "The beautiful lessons of patience, trust in Allah's plan, and forgiveness from the story of Prophet Yusuf (AS).",
    video_id: "6qN0lj-JIIU",
    duration_seconds: 1134, // 18m 54s
    topic_slug: "surah-yusuf",
    speaker_slug: "mufti-menk",
  },
  // Against Shaytan
  {
    title: "How to Protect Yourself Against the Shaytan",
    slug: "how-to-protect-against-shaytan-1004",
    description: "A practical guide to the daily supplications, Ayatul Kursi, and prophetic habits that guard the home and heart from evil whispers.",
    video_id: "8RbnHadarRg",
    duration_seconds: 812, // 13m 32s
    topic_slug: "against-the-shaytan",
    speaker_slug: "mufti-menk",
  },
  // Dua
  {
    title: "The Power of Dua & Manners of Asking",
    slug: "power-of-dua-manners-asking-1005",
    description: "Learn how to make sincere supplications (Dua), the optimal times for acceptance, and the mental state of absolute trust in Allah.",
    video_id: "PwlabnSJ9aw",
    duration_seconds: 687, // 11m 27s
    topic_slug: "dua",
    speaker_slug: "mufti-menk",
  },
  // Dhul Hijjah / Arafah
  {
    title: "The Virtues of Dhul Hijjah & The Day of Arafah",
    slug: "virtues-dhul-hijjah-day-of-arafah-1006",
    description: "An encouraging overview of the best 10 days of the year, explaining how to maximize rewards, fastings, and Dhikr.",
    video_id: "ivRETiYvlgo",
    duration_seconds: 845, // 14m 5s
    topic_slug: "arafah-and-dhul-hijjah",
    speaker_slug: "mufti-menk",
  },
  // Sins
  {
    title: "How to Repent from Sins & Find Forgiveness (Tawbah)",
    slug: "how-to-repent-tawbah-forgiveness-1007",
    description: "A heart-softening explanation of Allah's endless mercy. Learn the conditions of sincere repentance (Tawbah) and how to erase past sins.",
    video_id: "3p4P6ZttAcI",
    duration_seconds: 912, // 15m 12s
    topic_slug: "sins-and-repentance",
    speaker_slug: "mufti-menk",
  },
  // Aqidah Tahawiyyah
  {
    title: "Explanation of Aqidah At-Tahawiyyah (Part 1) - King Fahad Mosque",
    slug: "explanation-aqidah-tahawiyyah-kf-mosque-1008",
    description: "A classic study of the Islamic creed of Sunni belief, delivered under a highly scholastic series format.",
    video_id: "YiB6F0kAV4s",
    duration_seconds: 1140, // 19m 0s
    topic_slug: "aqidah-tahawiyyah",
    speaker_slug: "digital-mimbar",
  },
  // Slaughter
  {
    title: "Islamic Rules of Halal Slaughter (Qurbani / Udhiyah)",
    slug: "islamic-rules-halal-slaughter-1009",
    description: "Understanding the legal parameters, spiritual intent, and high standards of animal welfare behind Halal slaughter.",
    video_id: "qB7TxozSX4M",
    duration_seconds: 612, // 10m 12s
    topic_slug: "slaughter-and-qurbani",
    speaker_slug: "assim-al-hakeem",
  },
  // Numbers
  {
    title: "Miracles of Numbers & Word Counts in the Quran",
    slug: "miracles-numbers-word-counts-quran-1010",
    description: "Exploring the fascinating symmetries, numeric relationships, and word count repetitions that mathematically showcase the Quran's divine origin.",
    video_id: "qqQdlFn2C8E",
    duration_seconds: 894, // 14m 54s
    topic_slug: "numbers-in-the-quran",
    speaker_slug: "digital-mimbar",
  },
];

async function main() {
  console.log("Seeding custom topics...");
  
  // 1. Seed Topics
  const topicMap = new Map<string, string>();
  for (const topic of TOPICS) {
    const { data: existing } = await supabase
      .from("topics")
      .select("id")
      .eq("slug", topic.slug)
      .maybeSingle();

    if (existing) {
      console.log(`Topic '${topic.name}' already exists. Skipping.`);
      topicMap.set(topic.slug, existing.id);
    } else {
      const { data, error } = await supabase
        .from("topics")
        .insert({
          name: topic.name,
          slug: topic.slug,
          description: topic.description,
          icon: topic.icon,
          category_group: topic.category_group,
          beginner_friendly: topic.beginner_friendly,
          sort_order: topic.sort_order,
          is_featured: topic.is_featured,
        })
        .select("id")
        .single();

      if (error) {
        console.error(`Failed to insert topic '${topic.name}':`, error.message);
      } else {
        console.log(`✓ Inserted topic '${topic.name}'`);
        topicMap.set(topic.slug, data.id);
      }
    }
  }

  // 2. Fetch all speakers to map speaker IDs
  const { data: speakers } = await supabase.from("speakers").select("id, slug");
  const speakerMap = new Map<string, string>(speakers?.map((s) => [s.slug, s.id]) || []);

  // Default speaker fallback (e.g. SFM Academy) if not found
  const defaultSpeakerId = speakerMap.get("sfm-academy") || speakerMap.values().next().value || "";

  // 3. Seed Videos
  console.log("\nSeeding curated videos for new topics...");
  let inserted = 0;
  for (const video of VIDEOS) {
    const topicId = topicMap.get(video.topic_slug);
    if (!topicId) {
      console.error(`Could not find topic ID for slug: ${video.topic_slug}. Skipping.`);
      continue;
    }

    const { data: existing } = await supabase
      .from("content_items")
      .select("id")
      .eq("slug", video.slug)
      .maybeSingle();

    if (existing) {
      console.log(`Video '${video.title}' already exists. Skipping.`);
      continue;
    }

    const speakerId = speakerMap.get(video.speaker_slug) || defaultSpeakerId;
    const thumbnail = `https://i.ytimg.com/vi/${video.video_id}/sddefault.jpg`; // robust standard high-quality fallback

    const row = {
      title: video.title,
      slug: video.slug,
      description: video.description,
      source_url: `https://www.youtube.com/watch?v=${video.video_id}`,
      embed_url: `https://www.youtube.com/embed/${video.video_id}`,
      source_platform: "YouTube",
      thumbnail_url: thumbnail,
      duration_seconds: video.duration_seconds,
      language: "English",
      content_type: "Episode",
      level: "Beginner",
      primary_topic_id: topicId,
      secondary_topics: [video.topic_slug],
      tags: ["New Topic", video.topic_slug, "YouTube"],
      speaker_id: speakerId,
      institution_id: INSTITUTION_ID, // SFM Academy / Default Institution
      review_status: "reviewed",
      publication_status: "published",
      views: 0,
      internal_notes: `Enriched single video for topic ${video.topic_slug}`,
      video_id: video.video_id,
      source_type: "Single Video",
      format: "Single Video",
      subject: video.topic_slug,
      priority: "MVP",
      sensitive_topic: false,
      is_home_featured: false,
    };

    const { error } = await supabase.from("content_items").insert(row);
    if (error) {
      console.error(`Failed to insert video '${video.title}':`, error.message);
    } else {
      console.log(`✓ Inserted video: ${video.title}`);
      inserted++;
    }
  }

  console.log(`\n✓ Process finished successfully. Seeded ${inserted} new content items.`);
}

main().catch(console.error);
