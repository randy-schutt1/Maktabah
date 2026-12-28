/**
 * Curated, hand-authored "virtual" series.
 *
 * Each curated series is a code-defined ordered list of `content_items.video_id`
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
  /** content_items.video_id. Slugs change when the library is re-imported; YouTube ids don't. */
  video_id: string;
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
      "A gentle, step-by-step path for new Muslims: a short introduction, how to make wudu, what to say and do in each part of the prayer, full walkthroughs of the daily prayers, and everyday Arabic words.",
    level: "Beginner",
    language: "English",
    category_group: "Start Here",
    hero_eyebrow: "Curated Path · For New Muslims",
    thumbnail_video_id: "r6k_1HJ3Su8",
    episodes: [
      {
        video_id: "r6k_1HJ3Su8",
        display_title: "1 · Introduction",
        teaser: "A short welcome to the New Muslim Guide.",
      },
      {
        video_id: "x-vG0C3Cxb0",
        display_title: "2 · What to Do Immediately",
        teaser: "The first steps to take after becoming Muslim.",
      },
      {
        video_id: "ojKz4G5iQVo",
        display_title: "3 · Ablution and Bath (Wudu & Ghusl)",
        teaser: "An essential guide to spiritual and physical cleanliness in Islam.",
      },
      {
        video_id: "wavYIjjSJis",
        display_title: "4 · Practical Wudu Walkthrough",
        teaser: "A slow, detailed physical demonstration of performing Wudu (ablution).",
      },
      {
        video_id: "mzp-rXH_8f8",
        display_title: "5 · What is a Rakat in Salah?",
        teaser: "Demystifying the structure and basic units of daily prayer.",
      },
      {
        video_id: "qp_WhcOq6HI",
        display_title: "6 · Conditions of Prayer (Salah)",
        teaser: "What needs to be in place before you start to pray.",
      },
      {
        video_id: "Q3gyQQCgdE0",
        display_title: "7 · How to Recite Surah Fatiha",
        teaser: "Pronunciation walkthrough of the opening chapter read in every prayer.",
      },
      {
        video_id: "eTd67lvnVRg",
        display_title: "8 · Learn a Short Surah for Prayer",
        teaser: "Learn a basic short chapter from the Quran to read in your Salah.",
      },
      {
        video_id: "G4xfh0Q5UWY",
        display_title: "9 · How to Read Surah Al-Kawthar",
        teaser: "Memorize Surah Al-Kawthar, the shortest chapter in the Qur'an.",
      },
      {
        video_id: "mjpmXxSn03c",
        display_title: "10 · How to Bow (Ruku) in Prayer",
        teaser: "Understanding the correct physical posture and phrases for Ruku.",
      },
      {
        video_id: "kkVSGCFOWe4",
        display_title: "11 · Rising from Bowing (Qawmah)",
        teaser: "What to say and how to stand when rising from the bowing position.",
      },
      {
        video_id: "3QI5F_qnjzg",
        display_title: "12 · Prostration (Sajdah) Explained",
        teaser: "Correct posture of prostration and what is recited closest to Allah.",
      },
      {
        video_id: "_bOfXOZJnVc",
        display_title: "13 · How to Recite Tashahhud",
        teaser: "Recitation guide to the sitting testimony of faith (Tashahhud).",
      },
      {
        video_id: "pTg-9iYoyU4",
        display_title: "14 · Salutations on the Prophet ﷺ",
        teaser: "How to recite the Abrahamic prayers (Salawat) in sitting position.",
      },
      {
        video_id: "BR3CFcX7ZW0",
        display_title: "15 · Final Supplication & Taslim",
        teaser: "Beautiful final prayers before completing Salah with the Taslim.",
      },
      {
        video_id: "AIHuXzvZC-M",
        display_title: "16 · How to Pray 2 Rakat (Fajr)",
        teaser: "Full, step-by-step practice walkthrough of a 2-Rakat prayer (Fajr).",
      },
      {
        video_id: "ns90MHV1UJE",
        display_title: "17 · How to Pray 3 Rakat (Maghrib)",
        teaser: "Full, step-by-step practice walkthrough of a 3-Rakat prayer (Maghrib).",
      },
      {
        video_id: "AhhJDlp-VGI",
        display_title: "18 · How to Pray 4 Rakat Salah",
        teaser: "Walkthrough of standard 4-Rakat prayers (Dhuhr, Asr, Isha).",
      },
      {
        video_id: "bM0GMlxa0ZQ",
        display_title: "19 · Everyday Arabic Vocabulary",
        teaser: "Learn the common everyday Arabic phrases used by Muslims.",
      },
    ],
  },
];

const CURATED_BY_SLUG = new Map(CURATED_SERIES.map((s) => [s.slug, s]));

export function getCuratedSeries(slug: string): CuratedSeries | null {
  return CURATED_BY_SLUG.get(slug) || null;
}
