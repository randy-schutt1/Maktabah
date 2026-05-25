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
      "A gentle ten-step path through the essentials of Islam — beginning with what Islam is, and ending with how to live it day to day. Designed for new Muslims and anyone returning to the basics with fresh eyes.",
    level: "Beginner",
    language: "English",
    category_group: "Start Here",
    hero_eyebrow: "Curated Path · For New Muslims",
    thumbnail_video_id: "8mQ_Y1dTS3U",
    episodes: [
      {
        slug: "islam-101-complete-series-262",
        display_title: "1 · Islam 101 — What Is Islam?",
        teaser: "Begin at the beginning. The shape of the deen, in plain language.",
      },
      {
        slug: "new-muslim-revert-beginners-guide-to-understanding-islam-complete-series-107",
        display_title: "2 · The Shahada & Becoming Muslim",
        teaser: "What it means to bear witness — and what comes next.",
      },
      {
        slug: "5-pillars-of-islam-for-absolute-beginners-111",
        display_title: "3 · The Five Pillars",
        teaser: "The framework every Muslim builds their life on.",
      },
      {
        slug: "get-to-know-allah-24",
        display_title: "4 · Get to Know Allah",
        teaser: "Who is the One you are praying to?",
      },
      {
        slug: "seerah-of-the-prophet-muhammad-saw-complete-series-56",
        display_title: "5 · Meet the Prophet Muhammad ﷺ",
        teaser: "The life and character of the Messenger of Allah ﷺ.",
      },
      {
        slug: "how-to-pray-step-by-step-guide-to-prayer-109",
        display_title: "6 · How to Pray — Step by Step",
        teaser: "Your first salah, walked through slowly and clearly.",
      },
      {
        slug: "wudhu-of-the-prophet-complete-series-101",
        display_title: "7 · How to Make Wudu",
        teaser: "The ablution that precedes prayer — done the way the Prophet ﷺ did it.",
      },
      {
        slug: "quran-juz-30-i-juz-amma-i-recited-alafasy-i-english-indonesian-translation-1",
        display_title: "8 · Hear the Qur'an — Juz Amma",
        teaser: "Begin listening to the Book of Allah. Translation alongside.",
      },
      {
        slug: "halal-and-haram-explained-unlawful-and-lawful-254",
        display_title: "9 · Halal & Haram — The Basics",
        teaser: "What is permitted and what is not — and why.",
      },
      {
        slug: "the-dos-and-donts-of-ramadan-117",
        display_title: "10 · Your First Ramadan",
        teaser: "What to expect, what to do, and how to maximize the month.",
      },
    ],
  },
];

const CURATED_BY_SLUG = new Map(CURATED_SERIES.map((s) => [s.slug, s]));

export function getCuratedSeries(slug: string): CuratedSeries | null {
  return CURATED_BY_SLUG.get(slug) || null;
}
