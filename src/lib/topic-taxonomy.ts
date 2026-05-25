export const CATEGORY_GROUP_ORDER = [
  "Start Here",
  "Qur'an & Tafsir",
  "Prophet, Hadith & Companions",
  "Belief & Creed",
  "Worship & Practice",
  "Character & Spiritual Growth",
  "Family & Society",
  "Daily Life & Finance",
  "Learning & Islamic Sciences",
] as const;

export type CategoryGroup = (typeof CATEGORY_GROUP_ORDER)[number];

export type TopicTaxonomyEntry = {
  category_group: CategoryGroup;
  display_name?: string;
  tagline?: string;
  beginner_friendly?: boolean;
  sort_order: number;
};

export const CATEGORY_GROUP_DETAILS: Record<CategoryGroup, { slug: string; description: string }> = {
  "Start Here": {
    slug: "start-here",
    description: "A gentle entry point for brand-new Muslims and anyone rebuilding foundations.",
  },
  "Qur'an & Tafsir": {
    slug: "quran-and-tafsir",
    description: "Recitation, tafsir, surah studies, and reflections on the Book of Allah.",
  },
  "Prophet, Hadith & Companions": {
    slug: "prophet-hadith-and-companions",
    description: "Seerah, hadith, Sahabah, and the first generations of Islam.",
  },
  "Belief & Creed": {
    slug: "belief-and-creed",
    description: "Aqeedah, tawheed, Allah's names and attributes, and realities of faith.",
  },
  "Worship & Practice": {
    slug: "worship-and-practice",
    description: "Prayer, fasting, hajj, dua, zakah, and daily worship.",
  },
  "Character & Spiritual Growth": {
    slug: "character-and-spiritual-growth",
    description: "Tazkiyah, repentance, patience, gratitude, manners, and guarding the heart.",
  },
  "Family & Society": {
    slug: "family-and-society",
    description: "Family, children, youth, women, community, and lived Muslim experience.",
  },
  "Daily Life & Finance": {
    slug: "daily-life-and-finance",
    description: "Dawah, Muslim identity, halal and haram, money, business, and finance.",
  },
  "Learning & Islamic Sciences": {
    slug: "learning-and-islamic-sciences",
    description: "Arabic, history, scholars, fiqh, usul, books, and structured study.",
  },
};

export function categoryGroupToSlug(group: string): string {
  return CATEGORY_GROUP_DETAILS[group as CategoryGroup]?.slug || "";
}

export function categoryGroupFromSlug(slug: string): CategoryGroup | null {
  return (
    CATEGORY_GROUP_ORDER.find((group) => CATEGORY_GROUP_DETAILS[group].slug === slug) || null
  );
}

export const TOPIC_TAXONOMY: Record<string, TopicTaxonomyEntry> = {
  "new-muslim": {
    category_group: "Start Here",
    display_name: "Start Here",
    tagline: "New to Islam? Begin here with clear, gentle, practical foundations.",
    beginner_friendly: true,
    sort_order: 1,
  },
  quran: {
    category_group: "Qur'an & Tafsir",
    display_name: "The Qur'an",
    tagline: "Recitation, reflection, tafsir, and the meaning of Allah's words.",
    beginner_friendly: true,
    sort_order: 10,
  },
  "juz-tabarak": {
    category_group: "Qur'an & Tafsir",
    display_name: "Juz Tabarak",
    tagline: "Recitation and reflection from the 29th juz.",
    beginner_friendly: true,
    sort_order: 11,
  },
  "surah-mulk": {
    category_group: "Qur'an & Tafsir",
    display_name: "Surah Mulk",
    tagline: "Virtues, recitation, and meaning of Surah Al-Mulk.",
    beginner_friendly: true,
    sort_order: 12,
  },
  "surah-baqarah": {
    category_group: "Qur'an & Tafsir",
    display_name: "Surah Baqarah",
    tagline: "Lessons and tafsir from the longest surah.",
    beginner_friendly: false,
    sort_order: 13,
  },
  "full-quran": {
    category_group: "Qur'an & Tafsir",
    display_name: "Full Qur'an",
    tagline: "Complete recitations and whole-Qur'an study resources.",
    beginner_friendly: false,
    sort_order: 14,
  },
  "surah-ya-seen": {
    category_group: "Qur'an & Tafsir",
    display_name: "Surah Ya Seen",
    tagline: "Recitation and reflections from the heart of the Qur'an.",
    beginner_friendly: true,
    sort_order: 15,
  },
  "surah-waqiah": {
    category_group: "Qur'an & Tafsir",
    display_name: "Surah Waqiah",
    tagline: "Recitation and reminders from Surah Al-Waqiah.",
    beginner_friendly: true,
    sort_order: 16,
  },
  "surah-rahman": {
    category_group: "Qur'an & Tafsir",
    display_name: "Surah Rahman",
    tagline: "Recitation and reflection on the favors of the Most Merciful.",
    beginner_friendly: true,
    sort_order: 17,
  },
  "surah-yusuf": {
    category_group: "Qur'an & Tafsir",
    display_name: "Surah Yusuf",
    tagline: "Lessons of patience, trust, and forgiveness from the best of stories.",
    beginner_friendly: true,
    sort_order: 18,
  },
  "numbers-in-the-quran": {
    category_group: "Qur'an & Tafsir",
    display_name: "Numbers in the Qur'an",
    tagline: "Patterns, counts, and numerical reflections in the Qur'an.",
    beginner_friendly: false,
    sort_order: 19,
  },
  seerah: {
    category_group: "Prophet, Hadith & Companions",
    display_name: "Life of the Prophet ﷺ",
    tagline: "The seerah, character, and example of Prophet Muhammad ﷺ.",
    beginner_friendly: true,
    sort_order: 30,
  },
  hadiths: {
    category_group: "Prophet, Hadith & Companions",
    display_name: "Hadith & Prophetic Teachings",
    tagline: "The sayings and guidance of the Messenger of Allah ﷺ, explained.",
    beginner_friendly: true,
    sort_order: 31,
  },
  "early-muslims": {
    category_group: "Prophet, Hadith & Companions",
    display_name: "Companions & Early Muslims",
    tagline: "Stories of the Sahabah and the first generations.",
    beginner_friendly: true,
    sort_order: 32,
  },
  women: {
    category_group: "Prophet, Hadith & Companions",
    display_name: "Mothers of the Believers",
    tagline: "The lives and examples of the wives of the Prophet ﷺ.",
    beginner_friendly: true,
    sort_order: 33,
  },
  aqeedah: {
    category_group: "Belief & Creed",
    display_name: "Knowing Allah",
    tagline: "Allah's names, attributes, tawheed, and the realities of faith.",
    beginner_friendly: true,
    sort_order: 40,
  },
  "aqidah-tahawiyyah": {
    category_group: "Belief & Creed",
    display_name: "Aqidah Tahawiyyah",
    tagline: "A classical text of Sunni creed for structured study.",
    beginner_friendly: false,
    sort_order: 41,
  },
  ibadah: {
    category_group: "Worship & Practice",
    display_name: "How to Worship",
    tagline: "Prayer, wudu, fasting, zakah, hajj, and daily acts of worship.",
    beginner_friendly: true,
    sort_order: 50,
  },
  dua: {
    category_group: "Worship & Practice",
    display_name: "Dua",
    tagline: "How to ask Allah with presence, hope, and prophetic manners.",
    beginner_friendly: true,
    sort_order: 51,
  },
  "arafah-and-dhul-hijjah": {
    category_group: "Worship & Practice",
    display_name: "Arafah & Dhul Hijjah",
    tagline: "The best days of the year and how to worship in them.",
    beginner_friendly: true,
    sort_order: 52,
  },
  "slaughter-and-qurbani": {
    category_group: "Worship & Practice",
    display_name: "Slaughter & Qurbani",
    tagline: "Udhiyah, halal slaughter, and related worship rulings.",
    beginner_friendly: false,
    sort_order: 53,
  },
  "family-and-character": {
    category_group: "Character & Spiritual Growth",
    display_name: "Character, Marriage & Growth",
    tagline: "Tazkiyah, manners, marriage, parenting, patience, and gratitude.",
    beginner_friendly: true,
    sort_order: 60,
  },
  "against-the-shaytan": {
    category_group: "Character & Spiritual Growth",
    display_name: "Against the Shaytan",
    tagline: "Protection, awareness, and habits that guard the heart.",
    beginner_friendly: true,
    sort_order: 61,
  },
  "sins-and-repentance": {
    category_group: "Character & Spiritual Growth",
    display_name: "Sins & Repentance",
    tagline: "Tawbah, forgiveness, and returning to Allah after mistakes.",
    beginner_friendly: true,
    sort_order: 62,
  },
  "islam-for-kids": {
    category_group: "Family & Society",
    display_name: "Islam for Kids",
    tagline: "Gentle Islamic lessons and stories for young learners.",
    beginner_friendly: true,
    sort_order: 70,
  },
  "islam-for-teens": {
    category_group: "Family & Society",
    display_name: "Islam for Teens",
    tagline: "Faith, identity, and practical advice for Muslim youth.",
    beginner_friendly: true,
    sort_order: 71,
  },
  "for-women": {
    category_group: "Family & Society",
    display_name: "Women in Islam",
    tagline: "Rights, dignity, lived experience, and spiritual status.",
    beginner_friendly: true,
    sort_order: 72,
  },
  dawah: {
    category_group: "Daily Life & Finance",
    display_name: "Sharing Islam",
    tagline: "Dawah, proofs of Islam, Qur'an preservation, and Muslim identity.",
    beginner_friendly: false,
    sort_order: 80,
  },
  "halal-living-and-finance": {
    category_group: "Daily Life & Finance",
    display_name: "Halal & Haram",
    tagline: "Lawful and unlawful choices in everyday life.",
    beginner_friendly: true,
    sort_order: 81,
  },
  "islam-and-money": {
    category_group: "Daily Life & Finance",
    display_name: "Islam and Money",
    tagline: "A spiritual and practical view of wealth.",
    beginner_friendly: false,
    sort_order: 82,
  },
  "business-in-islam": {
    category_group: "Daily Life & Finance",
    display_name: "Business in Islam",
    tagline: "Ethics, fairness, and lawful dealing in commerce.",
    beginner_friendly: false,
    sort_order: 83,
  },
  "finance-in-islam": {
    category_group: "Daily Life & Finance",
    display_name: "Finance in Islam",
    tagline: "Riba, Islamic finance, and money matters.",
    beginner_friendly: false,
    sort_order: 84,
  },
  arabic: {
    category_group: "Learning & Islamic Sciences",
    display_name: "Learn Arabic",
    tagline: "Arabic reading, pronunciation, grammar, and study pathways.",
    beginner_friendly: false,
    sort_order: 90,
  },
  "islamic-history": {
    category_group: "Learning & Islamic Sciences",
    display_name: "Muslim History",
    tagline: "Muslim civilization, major eras, and lessons from the past.",
    beginner_friendly: false,
    sort_order: 91,
  },
  "books-and-study-resources": {
    category_group: "Learning & Islamic Sciences",
    display_name: "Books & Study Resources",
    tagline: "Fiqh, usul, madhhabs, and structured learning materials.",
    beginner_friendly: false,
    sort_order: 92,
  },
  "scholars-and-imams": {
    category_group: "Learning & Islamic Sciences",
    display_name: "Scholars & Imams",
    tagline: "Biographies and lessons from major scholars of Islam.",
    beginner_friendly: false,
    sort_order: 93,
  },
};

export const TOPIC_GROUP_BY_SLUG = Object.fromEntries(
  Object.entries(TOPIC_TAXONOMY).map(([slug, entry]) => [slug, entry.category_group])
) as Record<string, CategoryGroup>;
