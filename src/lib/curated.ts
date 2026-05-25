/**
 * Curated, hand-authored "virtual" series.
 *
 * Each curated series is a code-defined ordered list of `content_items.slug`
 * values. Because every entry already exists in the database (and is already
 * a member of another series in many cases), this file simply overlays an
 * ordered "Start Here" path on top of the existing library — without
 * mutating any rows or breaking other series memberships.
 */

export type CuratedSeries = {
  slug: string;
  title: string;
  description: string;
  level: string;
  language: string;
  category_group: string;
  hero_eyebrow: string;
  thumbnail_video_id: string; // first episode's YouTube id, used for the hero card thumbnail
  episodes: CuratedEpisode[];
};

export type CuratedEpisode = {
  /** content_items.slug */
  slug: string;
  /** Override the title shown in the playlist (the original is still on the content page) */
  display_title: string;
  /** One-line teaser shown above the title in the player */
  teaser: string;
};

export const CURATED_SERIES: CuratedSeries[] = [
  {
    slug: "start-here-new-muslim",
    title: "Start Here: A New Muslim Roadmap",
    description:
      "A gentle, step-by-step 20-unit masterclass through the essentials of Islam — beginning with welcoming encouragement, physical wudu preparation, detailed salah (prayer) mechanics, and practical daily habits. Designed to give new Muslims absolute confidence without overwhelm.",
    level: "Beginner",
    language: "English",
    category_group: "Start Here",
    hero_eyebrow: "Curated Path · For New Muslims",
    thumbnail_video_id: "xLRDTpYxJQg",
    episodes: [
      {
        slug: "new-muslim-ready-to-revert-whats-next",
        display_title: "1 · Ready to Revert... What's Next?",
        teaser: "A warm, encouraging welcome to the deen. How to take your first steps peacefully.",
      },
      {
        slug: "new-muslim-advice-to-recent-reverts",
        display_title: "2 · Advice to Recent Reverts",
        teaser: "Crucial guidance on pacing your study and growing your faith at a sustainable rate.",
      },
      {
        slug: "new-muslim-5-things-to-prioritize",
        display_title: "3 · 5 Things to Prioritize",
        teaser: "Establishing daily priorities and avoiding common causes of burn-out.",
      },
      {
        slug: "new-muslim-wudu-and-ghusl-taharah",
        display_title: "4 · Ablution and Bath (Wudu & Ghusl)",
        teaser: "An essential guide to spiritual and physical cleanliness in Islam.",
      },
      {
        slug: "new-muslim-how-to-wudu-practical",
        display_title: "5 · Practical Wudu Walkthrough",
        teaser: "A slow, detailed physical demonstration of performing Wudu (ablution).",
      },
      {
        slug: "new-muslim-salah-what-is-a-rakat",
        display_title: "6 · What is a Rakat in Salah?",
        teaser: "Demystifying the structure and basic units of daily prayer.",
      },
      {
        slug: "new-muslim-preconditions-of-prayer",
        display_title: "7 · Preconditions of Prayer (Salah)",
        teaser: "A clean checklist before starting prayer: purity, facing Qiblah, and timing.",
      },
      {
        slug: "new-muslim-surah-fatiha-recitation",
        display_title: "8 · How to Recite Surah Fatiha",
        teaser: "Pronunciation walkthrough of the opening chapter read in every prayer.",
      },
      {
        slug: "new-muslim-learn-short-surah-recitation",
        display_title: "9 · Learn a Short Surah for Prayer",
        teaser: "Learn a basic short chapter from the Quran to read in your Salah.",
      },
      {
        slug: "new-muslim-how-to-read-surah-al-kawthar",
        display_title: "10 · How to Read Surah Al-Kawthar",
        teaser: "Memorize Surah Al-Kawthar, the shortest chapter in the Qur'an.",
      },
      {
        slug: "new-muslim-how-to-pray-ruku-bowing",
        display_title: "11 · How to Bow (Ruku) in Prayer",
        teaser: "Understanding the correct physical posture and phrases for Ruku.",
      },
      {
        slug: "new-muslim-salah-what-to-read-qawmah",
        display_title: "12 · Rising from Bowing (Qawmah)",
        teaser: "What to say and how to stand when rising from the bowing position.",
      },
      {
        slug: "new-muslim-salah-what-to-read-sajdah",
        display_title: "13 · Prostration (Sajdah) Explained",
        teaser: "Correct posture of prostration and what is recited closest to Allah.",
      },
      {
        slug: "new-muslim-salah-how-to-read-tashahhud",
        display_title: "14 · How to Recite Tashahhud",
        teaser: "Recitation guide to the sitting testimony of faith (Tashahhud).",
      },
      {
        slug: "new-muslim-salah-salutations-on-prophet",
        display_title: "15 · Salutations on the Prophet ﷺ",
        teaser: "How to recite the Abrahamic prayers (Salawat) in sitting position.",
      },
      {
        slug: "new-muslim-salah-final-supplication",
        display_title: "16 · Final Supplication & Taslim",
        teaser: "Beautiful final prayers before completing Salah with the Taslim.",
      },
      {
        slug: "new-muslim-how-to-pray-2-rakat-fajr",
        display_title: "17 · How to Pray 2 Rakat (Fajr)",
        teaser: "Full, step-by-step practice walkthrough of a 2-Rakat prayer (Fajr).",
      },
      {
        slug: "new-muslim-how-to-pray-3-rakat-maghrib",
        display_title: "18 · How to Pray 3 Rakat (Maghrib)",
        teaser: "Full, step-by-step practice walkthrough of a 3-Rakat prayer (Maghrib).",
      },
      {
        slug: "new-muslim-how-to-pray-4-rakat-salah",
        display_title: "19 · How to Pray 4 Rakat Salah",
        teaser: "Walkthrough of standard 4-Rakat prayers (Dhuhr, Asr, Isha).",
      },
      {
        slug: "new-muslim-learning-arabic-vocabulary",
        display_title: "20 · Everyday Arabic Vocabulary",
        teaser: "Learn the common everyday Arabic phrases used by Muslims.",
      },
    ],
  },
];

const CURATED_BY_SLUG = new Map(CURATED_SERIES.map((s) => [s.slug, s]));

export function getCuratedSeries(slug: string): CuratedSeries | null {
  return CURATED_BY_SLUG.get(slug) || null;
}
