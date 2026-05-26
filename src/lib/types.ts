export type Topic = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  parent_topic_id: string | null;
  category_group: string | null;
  icon: string | null;
  sort_order: number;
  is_active: boolean;
  is_featured: boolean;
  beginner_friendly: boolean;
  content_count: number;
  display_name: string | null;
  tagline: string | null;
};

/** New-Muslim friendly display name with fallback to legacy name. */
export function topicLabel(t: Pick<Topic, "name" | "display_name">): string {
  return (t.display_name && t.display_name.trim()) || t.name;
}

/**
 * Canonical ordering of category buckets on the topics page, optimised for
 * new Muslims navigating from "where do I begin" outward.
 */
export { CATEGORY_GROUP_ORDER } from "@/lib/topic-taxonomy";

export type Institution = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  website_url: string | null;
  official_channel_url: string | null;
  country_or_region: string | null;
  status_label: string | null;
  is_active: boolean;
};

export type Speaker = {
  id: string;
  name: string;
  slug: string;
  bio: string | null;
  short_role: string | null;
  avatar_url: string | null;
  banner_url: string | null;
  primary_language: string | null;
  affiliation: string | null;
  institution_id: string | null;
  official_website_url: string | null;
  official_youtube_url: string | null;
  official_social_links: Record<string, string> | null;
  status_label: string | null;
  topics: string[];
  internal_notes: string | null;
  is_active: boolean;
};

export type Series = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  thumbnail_url: string | null;
  speaker_id: string | null;
  primary_topic_id: string | null;
  language: string | null;
  level: string | null;
  total_episodes: number;
  estimated_total_duration_seconds: number | null;
  is_active: boolean;
  is_featured: boolean;
  featured_order: number | null;
};

export type ContentItem = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  source_url: string;
  embed_url: string | null;
  source_platform: string | null;
  thumbnail_url: string | null;
  duration_seconds: number | null;
  language: string | null;
  content_type: string | null;
  level: string | null;
  primary_topic_id: string | null;
  secondary_topics: string[];
  tags: string[];
  speaker_id: string | null;
  institution_id: string | null;
  series_id: string | null;
  episode_number: number | null;
  is_home_featured: boolean;
  home_featured_order: number | null;
  video_id: string | null;
  source_type: string | null;
  format: string | null;
  subject: string | null;
  priority: string | null;
  sensitive_topic: boolean;
  resource_variant: string | null;
  review_status: string;
  publication_status: string;
  published_at: string | null;
  views: number;
  internal_notes: string | null;
  created_at: string;
  updated_at: string;
};

export type ContentSuggestion = {
  id: string;
  url: string;
  suggested_title: string | null;
  suggested_speaker: string | null;
  suggested_topic: string | null;
  language: string | null;
  notes: string | null;
  submitter_name: string | null;
  submitter_email: string | null;
  submitter_user_id: string | null;
  status: string;
  reviewed_by: string | null;
  reviewed_at: string | null;
  admin_notes: string | null;
  created_at: string;
};

export type ContentFlag = {
  id: string;
  content_item_id: string;
  issue_type: string;
  details: string | null;
  reporter_email: string | null;
  submitter_user_id: string | null;
  status: string;
  reviewed_by: string | null;
  reviewed_at: string | null;
  created_at: string;
};

export type UserProfile = {
  id: string;
  display_name: string | null;
  email: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
};

export const SPEAKER_LABELS: Record<string, { label: string; tone: "green" | "blue" | "amber" | "gray" }> = {
  official_channel: { label: "Official Channel", tone: "green" },
  institution_verified: { label: "Institution Verified", tone: "green" },
  manually_reviewed: { label: "Manually Reviewed", tone: "blue" },
  community_suggested: { label: "Community Suggested", tone: "amber" },
  pending_review: { label: "Pending Review", tone: "gray" },
};

export const CONTENT_TYPES = [
  "Lecture",
  "Khutbah",
  "Reminder",
  "Course Lesson",
  "Q&A",
  "Panel Discussion",
  "Podcast",
  "Children's Content",
  "Short Clip",
  "Series Episode",
] as const;

export const LEVELS = [
  "Beginner",
  "Intermediate",
  "Advanced",
  "General Audience",
  "Children",
  "Youth",
] as const;

export const SOURCE_PLATFORMS = [
  "YouTube",
  "Vimeo",
  "Institution Website",
  "Podcast",
  "Other",
] as const;

export const LANGUAGES = ["English", "Arabic", "Urdu", "French", "Spanish", "Bengali", "Turkish"] as const;
