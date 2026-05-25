# DATA_MODEL.md

# Maktabah — Data Model

**Product:** Maktabah  
**Working Description:** A curated Islamic knowledge discovery platform for organizing external Islamic lectures, khutbahs, series, reminders, courses, and related educational resources.  
**Document Type:** Data Model Specification  
**Version:** 1.0  
**Status:** Draft for MVP implementation  
**Primary Audience:** Engineering, product, database design, Claude Code, Codex, content operations, and future maintainers  

---

## 1. Purpose of This Document

This document defines the proposed data model for the Maktabah MVP and its near-future expansion.

The goal is to create a database structure that supports:

- Curated external Islamic content links
- Search and discovery
- Topic/category browsing
- Speaker browsing
- Series organization
- Admin content management
- Review and approval workflows
- Suggested link submissions
- Content governance
- Future transcript and semantic search
- Future user saves and progress tracking

This document should be used alongside:

- `BRD.md`
- `MVP_SPEC.md`
- `USER_FLOWS.md`
- `CONTENT_GOVERNANCE.md`
- `ROADMAP.md`

---

## 2. Core Data Model Philosophy

Maktabah is not just a video bookmarking app. It is a curated knowledge index.

The data model must therefore prioritize:

1. **Trust and traceability**  
   Every public item should have clear source, review, and publishing state.

2. **Curation over virality**  
   The model should support human-reviewed metadata, not engagement-first ranking.

3. **Structured discovery**  
   Topics, speakers, series, tags, levels, languages, and content types must be first-class.

4. **Future extensibility**  
   The MVP should support future transcripts, AI summaries, semantic search, study notes, user progress, and institution portals without requiring a full database rewrite.

5. **Amanah and governance**  
   Content approval, flags, reviewer notes, and audit records must be designed into the system from the beginning.

---

## 3. Entity Overview

The MVP data model includes the following primary entities:

### Public Discovery Entities

- `contents`
- `topics`
- `topic_categories`
- `speakers`
- `institutions`
- `series`
- `series_items`
- `tags`
- `content_tags`
- `content_topics`

### Source and Platform Entities

- `source_platforms`
- `external_sources`

### Governance and Review Entities

- `content_reviews`
- `content_flags`
- `content_status_history`
- `reviewer_notes`

### Submission Entities

- `resource_suggestions`

### User and Access Entities

- `users`
- `roles`
- `user_roles`

### Optional Learner Entities

- `saved_contents`
- `saved_series`
- `content_progress`
- `series_progress`

### Future Knowledge Entities

- `transcripts`
- `transcript_segments`
- `ai_summaries`
- `references`
- `content_references`
- `learning_paths`
- `learning_path_items`

---

## 4. Relationship Summary

At a high level:

- A `content` item belongs to one primary `speaker` or source/channel.
- A `content` item may belong to one `institution`.
- A `content` item belongs to one `source_platform`.
- A `content` item has one canonical `external_source`.
- A `content` item can have many `topics`.
- A `content` item can have many `tags`.
- A `content` item can belong to zero or more `series`.
- A `series` has many ordered `series_items`.
- A `speaker` can have many `contents`.
- A `speaker` can belong to or be associated with an `institution`.
- A `topic` belongs to a `topic_category` or parent `topic`.
- A `content` item can have many review records.
- A `content` item can have many flags.
- A `resource_suggestion` may later become a `content` record.
- A `user` can have one or more roles.
- A registered learner can save content and track progress.

---

## 5. Naming Conventions

Recommended conventions:

- Table names use plural snake_case.
- Column names use snake_case.
- Primary keys use `id`.
- Foreign keys use `{entity}_id`.
- Timestamp fields use `created_at`, `updated_at`, `deleted_at`.
- Public-facing slugs use `slug`.
- Status fields use explicit enum-like values.
- Soft deletion is preferred for key content records.

Example:

```text
contents
speakers
topic_categories
content_reviews
resource_suggestions
```

---

## 6. Global Fields and Patterns

Many tables should include:

| Field | Type | Purpose |
|---|---|---|
| `id` | UUID | Primary identifier |
| `created_at` | timestamp | Record creation time |
| `updated_at` | timestamp | Last update time |
| `deleted_at` | timestamp nullable | Soft deletion |
| `created_by_user_id` | UUID nullable | User who created record |
| `updated_by_user_id` | UUID nullable | User who last updated record |

For public-facing records, include:

| Field | Type | Purpose |
|---|---|---|
| `slug` | text unique | SEO/user-friendly URL |
| `is_public` | boolean | Whether visible publicly |
| `display_order` | integer nullable | Manual ordering |
| `meta_title` | text nullable | SEO title |
| `meta_description` | text nullable | SEO description |

---

## 7. Enumerations

The following enum-like values should be standardized.

They may be implemented as database enums, lookup tables, or application constants.

---

### 7.1 Content Type

`content_type`

Recommended values:

- `lecture`
- `khutbah`
- `course`
- `series_episode`
- `reminder`
- `qa`
- `podcast`
- `children`
- `scholarly_discussion`
- `clip`
- `documentary`
- `other`

---

### 7.2 Content Level

`level`

Recommended values:

- `beginner`
- `intermediate`
- `advanced`
- `general`
- `children`
- `youth`
- `unknown`

---

### 7.3 Language

`language_code`

Use ISO-style language codes where possible:

- `en`
- `ar`
- `ur`
- `fr`
- `es`
- `tr`
- `id`
- `ms`
- `other`

For MVP, language can be stored as a text field with validation.

---

### 7.4 Source Platform Type

`platform_type`

Recommended values:

- `youtube`
- `vimeo`
- `spotify`
- `apple_podcast`
- `soundcloud`
- `website`
- `archive`
- `custom`
- `other`

---

### 7.5 Review Status

`review_status`

Recommended MVP values:

- `draft`
- `needs_review`
- `changes_requested`
- `approved`
- `rejected`
- `flagged`

Do not confuse review status with publish status.

---

### 7.6 Publish Status

`publish_status`

Recommended values:

- `unpublished`
- `published`
- `scheduled`
- `archived`
- `removed`

A content item should usually require both:

- `review_status = approved`
- `publish_status = published`

before it appears publicly.

---

### 7.7 Suggestion Status

`suggestion_status`

Recommended values:

- `submitted`
- `needs_review`
- `accepted`
- `rejected`
- `duplicate`
- `converted_to_content`
- `spam`

---

### 7.8 Flag Status

`flag_status`

Recommended values:

- `open`
- `in_review`
- `resolved`
- `dismissed`
- `escalated`

---

### 7.9 Flag Type

`flag_type`

Recommended values:

- `broken_link`
- `wrong_speaker`
- `wrong_topic`
- `inaccurate_metadata`
- `embed_not_working`
- `duplicate`
- `content_concern`
- `sensitive_topic`
- `copyright_concern`
- `other`

---

### 7.10 Speaker Verification Status

`speaker_verification_status`

Recommended values:

- `unverified`
- `official_channel`
- `institution_verified`
- `manually_reviewed`
- `community_suggested`
- `pending_review`

Avoid statuses that overclaim religious authority unless a qualified governance board defines them.

---

### 7.11 User Role

`role`

Recommended values:

- `public`
- `learner`
- `admin`
- `reviewer`
- `super_admin`

---

## 8. Table: `users`

### 8.1 Purpose

Stores authenticated users.

For MVP, user accounts may be optional. However, admin/reviewer access requires a user model.

---

### 8.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `email` | text | Yes | Unique |
| `name` | text | No | Display name |
| `avatar_url` | text | No | Optional |
| `auth_provider` | text | No | e.g. email, Google |
| `auth_provider_id` | text | No | External auth ID |
| `is_active` | boolean | Yes | Default true |
| `last_login_at` | timestamp | No | Last login |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |
| `deleted_at` | timestamp | No | Soft delete |

---

### 8.3 Constraints

- `email` should be unique.
- Inactive users cannot access admin/reviewer tools.
- Soft-deleted users should not be assigned new workflow tasks.

---

## 9. Table: `roles`

### 9.1 Purpose

Defines platform roles.

---

### 9.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `name` | text | Yes | Unique role name |
| `description` | text | No | |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |

---

### 9.3 Recommended Roles

- `learner`
- `admin`
- `reviewer`
- `super_admin`

---

## 10. Table: `user_roles`

### 10.1 Purpose

Many-to-many relationship between users and roles.

---

### 10.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `user_id` | UUID | Yes | FK to `users.id` |
| `role_id` | UUID | Yes | FK to `roles.id` |
| `created_at` | timestamp | Yes | |

---

### 10.3 Constraints

- Unique combination: `user_id + role_id`.

---

## 11. Table: `source_platforms`

### 11.1 Purpose

Defines external content platforms such as YouTube, Vimeo, websites, podcasts, and other source types.

---

### 11.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `name` | text | Yes | e.g. YouTube |
| `platform_type` | text | Yes | Enum-like value |
| `base_url` | text | No | |
| `supports_embed` | boolean | Yes | Default false |
| `supports_metadata_import` | boolean | Yes | Default false |
| `metadata_api_name` | text | No | e.g. YouTube Data API |
| `is_active` | boolean | Yes | Default true |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |

---

### 11.3 Example Records

| name | platform_type | supports_embed | supports_metadata_import |
|---|---|---:|---:|
| YouTube | youtube | true | true |
| Vimeo | vimeo | true | true |
| Website | website | false | false |
| Spotify | spotify | true | partial |

---

## 12. Table: `external_sources`

### 12.1 Purpose

Stores source-specific metadata for a piece of external content.

This is separated from `contents` so the platform can later support multiple source URLs for the same content or mirrored official uploads.

---

### 12.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `source_platform_id` | UUID | Yes | FK to `source_platforms.id` |
| `original_url` | text | Yes | Canonical external URL |
| `embed_url` | text | No | If supported |
| `external_id` | text | No | YouTube video ID, Vimeo ID, etc. |
| `channel_name` | text | No | Source channel |
| `channel_url` | text | No | Source channel URL |
| `thumbnail_url` | text | No | Source thumbnail |
| `external_published_at` | timestamp | No | Publication date on source platform |
| `metadata_raw` | jsonb | No | Raw API metadata |
| `last_metadata_sync_at` | timestamp | No | |
| `is_available` | boolean | Yes | Default true |
| `availability_checked_at` | timestamp | No | |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |

---

### 12.3 Constraints

- `original_url` should be unique where possible.
- `external_id + source_platform_id` should be unique where possible.
- Raw metadata should not override reviewed Maktabah metadata automatically.

---

## 13. Table: `contents`

### 13.1 Purpose

The central content record. Represents a curated Islamic resource such as a lecture, khutbah, reminder, Q&A, course episode, podcast, or external educational item.

---

### 13.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `external_source_id` | UUID | Yes | FK to `external_sources.id` |
| `title` | text | Yes | Public title |
| `slug` | text | Yes | Unique public slug |
| `description` | text | No | Curated description |
| `short_description` | text | No | Card display |
| `speaker_id` | UUID | No | FK to `speakers.id` |
| `institution_id` | UUID | No | FK to `institutions.id` |
| `primary_topic_id` | UUID | No | FK to `topics.id` |
| `content_type` | text | Yes | Enum |
| `level` | text | Yes | Enum |
| `language_code` | text | Yes | Default `en` if known |
| `duration_seconds` | integer | No | |
| `thumbnail_url` | text | No | Can override external thumbnail |
| `review_status` | text | Yes | Default `draft` |
| `publish_status` | text | Yes | Default `unpublished` |
| `published_at` | timestamp | No | When published on Maktabah |
| `approved_at` | timestamp | No | When approved |
| `approved_by_user_id` | UUID | No | FK to `users.id` |
| `created_by_user_id` | UUID | No | FK to `users.id` |
| `updated_by_user_id` | UUID | No | FK to `users.id` |
| `is_featured` | boolean | Yes | Default false |
| `sensitive_content` | boolean | Yes | Default false |
| `requires_additional_review` | boolean | Yes | Default false |
| `internal_notes` | text | No | Admin only |
| `meta_title` | text | No | SEO |
| `meta_description` | text | No | SEO |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |
| `deleted_at` | timestamp | No | Soft delete |

---

### 13.3 Public Visibility Rule

A content item is publicly visible only when:

```text
publish_status = 'published'
AND review_status = 'approved'
AND deleted_at IS NULL
AND related external source is available
```

Depending on product decision, unavailable external sources may remain public with a broken-link notice, but they should not appear prominently.

---

### 13.4 Important Notes

- `review_status` and `publish_status` are separate.
- AI-generated metadata must not auto-approve content.
- Admin notes should never be public.
- Sensitive topics may require additional review before publishing.

---

## 14. Table: `topic_categories`

### 14.1 Purpose

Top-level grouping for topics.

Examples:

- Foundations
- Personal Development
- Family
- Society
- Finance and Work
- Advanced Studies

---

### 14.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `name` | text | Yes | |
| `slug` | text | Yes | Unique |
| `description` | text | No | |
| `display_order` | integer | No | |
| `is_public` | boolean | Yes | Default true |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |
| `deleted_at` | timestamp | No | Soft delete |

---

## 15. Table: `topics`

### 15.1 Purpose

Represents subject areas such as Salah, Seerah, Riba, Marriage, Tawbah, Parenting, and Tafsir.

---

### 15.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `topic_category_id` | UUID | No | FK to `topic_categories.id` |
| `parent_topic_id` | UUID | No | FK to `topics.id` for nesting |
| `name` | text | Yes | |
| `slug` | text | Yes | Unique |
| `description` | text | No | |
| `level_hint` | text | No | Optional |
| `display_order` | integer | No | |
| `is_public` | boolean | Yes | Default true |
| `is_sensitive` | boolean | Yes | Default false |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |
| `deleted_at` | timestamp | No | Soft delete |

---

### 15.3 Example Topics

| Category | Topic |
|---|---|
| Foundations | Salah |
| Foundations | Tawheed |
| Foundations | Seerah |
| Personal Development | Tawbah |
| Personal Development | Anxiety and Hardship |
| Family | Marriage |
| Finance and Work | Riba |
| Advanced Studies | Usul al-Fiqh |

---

## 16. Table: `content_topics`

### 16.1 Purpose

Many-to-many relationship between contents and topics.

A content item can belong to multiple topics, but should have one primary topic in `contents.primary_topic_id`.

---

### 16.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `content_id` | UUID | Yes | FK to `contents.id` |
| `topic_id` | UUID | Yes | FK to `topics.id` |
| `is_primary` | boolean | Yes | Default false |
| `created_at` | timestamp | Yes | |

---

### 16.3 Constraints

- Unique combination: `content_id + topic_id`.
- Ideally only one `is_primary = true` per content item.

---

## 17. Table: `tags`

### 17.1 Purpose

Flexible metadata labels for search and discovery.

Tags are less formal than topics.

Examples:

- `khushu`
- `dua`
- `youth`
- `business`
- `ramadan`
- `new-muslim`
- `family-night`
- `aqeedah-basics`

---

### 17.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `name` | text | Yes | |
| `slug` | text | Yes | Unique |
| `description` | text | No | |
| `is_public` | boolean | Yes | Default true |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |

---

## 18. Table: `content_tags`

### 18.1 Purpose

Many-to-many relationship between contents and tags.

---

### 18.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `content_id` | UUID | Yes | FK to `contents.id` |
| `tag_id` | UUID | Yes | FK to `tags.id` |
| `created_at` | timestamp | Yes | |

---

### 18.3 Constraints

- Unique combination: `content_id + tag_id`.

---

## 19. Table: `institutions`

### 19.1 Purpose

Represents organizations, institutes, masajid, channels, or official bodies associated with content.

Examples:

- Islamic institute
- Masjid channel
- Educational organization
- Publisher
- Da'wah organization

---

### 19.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `name` | text | Yes | |
| `slug` | text | Yes | Unique |
| `description` | text | No | |
| `website_url` | text | No | |
| `logo_url` | text | No | |
| `country_code` | text | No | |
| `verification_status` | text | Yes | Default `unverified` |
| `is_public` | boolean | Yes | Default true |
| `internal_notes` | text | No | Admin only |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |
| `deleted_at` | timestamp | No | Soft delete |

---

## 20. Table: `speakers`

### 20.1 Purpose

Represents speakers, scholars, teachers, students of knowledge, khateebs, du'at, hosts, or presenters associated with content.

The table must avoid overstating authority. It stores metadata, not theological endorsement.

---

### 20.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `name` | text | Yes | |
| `slug` | text | Yes | Unique |
| `bio` | text | No | Public bio |
| `short_bio` | text | No | Card display |
| `profile_image_url` | text | No | |
| `primary_language_code` | text | No | |
| `institution_id` | UUID | No | FK to `institutions.id` |
| `official_website_url` | text | No | |
| `official_youtube_url` | text | No | |
| `official_social_url` | text | No | |
| `verification_status` | text | Yes | Speaker status enum |
| `is_public` | boolean | Yes | Default true |
| `internal_notes` | text | No | Admin only |
| `created_by_user_id` | UUID | No | FK to `users.id` |
| `updated_by_user_id` | UUID | No | FK to `users.id` |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |
| `deleted_at` | timestamp | No | Soft delete |

---

### 20.3 Speaker Profile Rule

Public copy should use careful language.

Acceptable:

- “Speaker”
- “Teacher”
- “Khateeb”
- “Institution profile”
- “Official channel”
- “Manually reviewed”

Avoid unless governance exists:

- “Approved scholar”
- “Authentic scholar”
- “Guaranteed reliable”
- “Official fatwa source”

---

## 21. Table: `series`

### 21.1 Purpose

Represents structured collections of content items.

Examples:

- Seerah series
- Fiqh of Salah course
- Purification of the Heart lectures
- Tafsir of Surah Al-Fatihah
- Marriage preparation series

---

### 21.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `title` | text | Yes | |
| `slug` | text | Yes | Unique |
| `description` | text | No | |
| `short_description` | text | No | |
| `speaker_id` | UUID | No | FK to `speakers.id` |
| `institution_id` | UUID | No | FK to `institutions.id` |
| `primary_topic_id` | UUID | No | FK to `topics.id` |
| `level` | text | Yes | |
| `language_code` | text | Yes | |
| `thumbnail_url` | text | No | |
| `total_duration_seconds` | integer | No | Can be calculated |
| `episode_count` | integer | No | Can be calculated |
| `publish_status` | text | Yes | Default `unpublished` |
| `review_status` | text | Yes | Default `draft` |
| `is_featured` | boolean | Yes | Default false |
| `display_order` | integer | No | |
| `created_by_user_id` | UUID | No | FK to `users.id` |
| `updated_by_user_id` | UUID | No | FK to `users.id` |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |
| `deleted_at` | timestamp | No | Soft delete |

---

### 21.3 Public Visibility Rule

A series is public only when:

```text
series.publish_status = 'published'
AND series.review_status = 'approved'
AND series.deleted_at IS NULL
```

Public series pages should only show published content items.

---

## 22. Table: `series_items`

### 22.1 Purpose

Ordered relationship between a series and its content items.

---

### 22.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `series_id` | UUID | Yes | FK to `series.id` |
| `content_id` | UUID | Yes | FK to `contents.id` |
| `episode_number` | integer | No | |
| `display_order` | integer | Yes | |
| `title_override` | text | No | Optional |
| `notes` | text | No | Internal/admin |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |

---

### 22.3 Constraints

- Unique combination: `series_id + content_id`.
- Unique `series_id + episode_number` where episode number is not null.
- `display_order` should determine actual ordering.

---

## 23. Table: `content_reviews`

### 23.1 Purpose

Stores review decisions for content items.

This is important for governance and traceability.

---

### 23.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `content_id` | UUID | Yes | FK to `contents.id` |
| `reviewer_user_id` | UUID | Yes | FK to `users.id` |
| `decision` | text | Yes | approved, rejected, changes_requested, flagged |
| `review_notes` | text | No | Internal by default |
| `reviewed_at` | timestamp | Yes | |
| `created_at` | timestamp | Yes | |

---

### 23.3 Review Decision Values

- `approved`
- `rejected`
- `changes_requested`
- `flagged`
- `escalated`

---

### 23.4 Notes

- A content item can have multiple reviews over time.
- Latest approved review can update `contents.review_status`.
- Keep historical review records even if content is later unpublished.

---

## 24. Table: `reviewer_notes`

### 24.1 Purpose

Stores additional internal notes that may not be formal review decisions.

---

### 24.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `content_id` | UUID | No | FK to `contents.id` |
| `speaker_id` | UUID | No | FK to `speakers.id` |
| `series_id` | UUID | No | FK to `series.id` |
| `topic_id` | UUID | No | FK to `topics.id` |
| `author_user_id` | UUID | Yes | FK to `users.id` |
| `note` | text | Yes | Internal |
| `visibility` | text | Yes | internal, reviewer_only, admin_only |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |

---

## 25. Table: `content_flags`

### 25.1 Purpose

Tracks reports or concerns about content.

Flags may be submitted by users or created internally.

---

### 25.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `content_id` | UUID | Yes | FK to `contents.id` |
| `flag_type` | text | Yes | Enum |
| `status` | text | Yes | Default `open` |
| `submitted_by_user_id` | UUID | No | Nullable for anonymous |
| `submitter_email` | text | No | If anonymous and provided |
| `message` | text | No | User/admin note |
| `reviewed_by_user_id` | UUID | No | FK to `users.id` |
| `resolution_notes` | text | No | Internal |
| `resolved_at` | timestamp | No | |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |

---

### 25.3 Sensitive Flag Handling

Flags such as content concerns, copyright concerns, or sensitive issues may trigger:

- Internal review
- Temporary unpublishing
- Escalation to qualified reviewer
- Metadata correction
- Removal

---

## 26. Table: `content_status_history`

### 26.1 Purpose

Maintains audit history of review and publish status changes.

---

### 26.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `content_id` | UUID | Yes | FK to `contents.id` |
| `changed_by_user_id` | UUID | No | FK to `users.id` |
| `previous_review_status` | text | No | |
| `new_review_status` | text | No | |
| `previous_publish_status` | text | No | |
| `new_publish_status` | text | No | |
| `reason` | text | No | |
| `created_at` | timestamp | Yes | |

---

### 26.3 Notes

This table is especially important because Maktabah deals with religious educational material. Decisions to publish, unpublish, reject, or flag should be traceable.

---

## 27. Table: `resource_suggestions`

### 27.1 Purpose

Stores user-suggested external resources before they become curated content.

Suggestions should never auto-publish.

---

### 27.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `submitted_url` | text | Yes | |
| `suggested_title` | text | No | |
| `suggested_speaker_name` | text | No | |
| `suggested_topic` | text | No | |
| `suggested_language_code` | text | No | |
| `reason_for_suggestion` | text | No | |
| `submitter_email` | text | No | |
| `submitted_by_user_id` | UUID | No | FK to `users.id` |
| `status` | text | Yes | Default `submitted` |
| `duplicate_content_id` | UUID | No | FK to `contents.id` |
| `converted_content_id` | UUID | No | FK to `contents.id` |
| `reviewed_by_user_id` | UUID | No | FK to `users.id` |
| `review_notes` | text | No | Internal |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |

---

### 27.3 Suggestion Lifecycle

```text
submitted
→ needs_review
→ accepted
→ converted_to_content

or

submitted
→ duplicate

or

submitted
→ rejected

or

submitted
→ spam
```

---

## 28. Optional Table: `saved_contents`

### 28.1 Purpose

Allows registered users to save content for later.

Optional for MVP.

---

### 28.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `user_id` | UUID | Yes | FK to `users.id` |
| `content_id` | UUID | Yes | FK to `contents.id` |
| `created_at` | timestamp | Yes | |

---

### 28.3 Constraints

- Unique combination: `user_id + content_id`.

---

## 29. Optional Table: `saved_series`

### 29.1 Purpose

Allows registered users to save a series.

Optional for MVP.

---

### 29.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `user_id` | UUID | Yes | FK to `users.id` |
| `series_id` | UUID | Yes | FK to `series.id` |
| `created_at` | timestamp | Yes | |

---

### 29.3 Constraints

- Unique combination: `user_id + series_id`.

---

## 30. Optional Table: `content_progress`

### 30.1 Purpose

Tracks learner progress on individual content items.

Optional for MVP.

---

### 30.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `user_id` | UUID | Yes | FK to `users.id` |
| `content_id` | UUID | Yes | FK to `contents.id` |
| `status` | text | Yes | not_started, in_progress, completed |
| `progress_seconds` | integer | No | Optional |
| `completed_at` | timestamp | No | |
| `last_watched_at` | timestamp | No | |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |

---

### 30.3 Constraints

- Unique combination: `user_id + content_id`.

---

## 31. Optional Table: `series_progress`

### 31.1 Purpose

Tracks learner progress through a series.

Can be calculated from `content_progress`, but a separate table can improve performance and UX.

---

### 31.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `user_id` | UUID | Yes | FK to `users.id` |
| `series_id` | UUID | Yes | FK to `series.id` |
| `completed_items_count` | integer | Yes | Default 0 |
| `total_items_count` | integer | Yes | |
| `percent_complete` | numeric | No | |
| `last_content_id` | UUID | No | FK to `contents.id` |
| `started_at` | timestamp | No | |
| `completed_at` | timestamp | No | |
| `updated_at` | timestamp | Yes | |

---

## 32. Future Table: `transcripts`

### 32.1 Purpose

Stores transcript-level metadata for content.

This enables future search within lectures.

---

### 32.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `content_id` | UUID | Yes | FK to `contents.id` |
| `language_code` | text | Yes | |
| `source` | text | Yes | manual, imported, auto_generated |
| `full_text` | text | No | Full transcript |
| `confidence_score` | numeric | No | For auto-generated transcripts |
| `review_status` | text | Yes | draft, reviewed, approved |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |

---

### 32.3 Notes

Auto-generated transcripts should be clearly labeled and reviewed before being relied on for religious reference extraction.

---

## 33. Future Table: `transcript_segments`

### 33.1 Purpose

Stores timestamped transcript segments for search and navigation.

---

### 33.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `transcript_id` | UUID | Yes | FK to `transcripts.id` |
| `content_id` | UUID | Yes | FK to `contents.id` |
| `start_seconds` | integer | Yes | |
| `end_seconds` | integer | No | |
| `text` | text | Yes | |
| `embedding` | vector | No | If using vector search |
| `created_at` | timestamp | Yes | |

---

### 33.3 Notes

This table becomes valuable for:

- Searching inside lectures
- Jumping to relevant moments
- AI summaries with citation anchors
- Study note generation
- Thematic clustering

---

## 34. Future Table: `ai_summaries`

### 34.1 Purpose

Stores AI-assisted summaries, study notes, and extracted key points.

AI outputs should be reviewed or clearly labeled.

---

### 34.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `content_id` | UUID | Yes | FK to `contents.id` |
| `summary_type` | text | Yes | short, detailed, bullet_points, study_notes |
| `summary_text` | text | Yes | |
| `model_name` | text | No | |
| `prompt_version` | text | No | |
| `review_status` | text | Yes | draft, needs_review, approved |
| `reviewed_by_user_id` | UUID | No | FK to `users.id` |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |

---

### 34.3 Governance Note

AI summaries must not become independent religious authority. They should point back to source content and should be reviewed where needed.

---

## 35. Future Table: `references`

### 35.1 Purpose

Stores Qur’an, hadith, book, or scholarly references.

This should be designed carefully and may require scholarly input.

---

### 35.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `reference_type` | text | Yes | quran, hadith, book, scholar_quote, other |
| `title` | text | No | |
| `source_name` | text | No | |
| `reference_key` | text | No | e.g. 2:255, Bukhari 1 |
| `text_arabic` | text | No | |
| `text_translation` | text | No | |
| `translation_source` | text | No | |
| `metadata` | jsonb | No | |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |

---

## 36. Future Table: `content_references`

### 36.1 Purpose

Connects content to Islamic references.

---

### 36.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `content_id` | UUID | Yes | FK to `contents.id` |
| `reference_id` | UUID | Yes | FK to `references.id` |
| `transcript_segment_id` | UUID | No | FK to `transcript_segments.id` |
| `timestamp_seconds` | integer | No | |
| `extraction_method` | text | Yes | manual, ai_assisted |
| `review_status` | text | Yes | draft, reviewed, approved |
| `created_at` | timestamp | Yes | |

---

## 37. Future Table: `learning_paths`

### 37.1 Purpose

Represents curated learning journeys.

Examples:

- Start Learning Islam
- Foundations of Salah
- Beginner Seerah Path
- Islamic Finance Basics
- Marriage Preparation
- Tazkiyah Foundations

---

### 37.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `title` | text | Yes | |
| `slug` | text | Yes | Unique |
| `description` | text | No | |
| `level` | text | Yes | |
| `primary_topic_id` | UUID | No | FK to `topics.id` |
| `language_code` | text | Yes | |
| `publish_status` | text | Yes | Default unpublished |
| `review_status` | text | Yes | Default draft |
| `created_by_user_id` | UUID | No | FK to `users.id` |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |
| `deleted_at` | timestamp | No | Soft delete |

---

## 38. Future Table: `learning_path_items`

### 38.1 Purpose

Ordered items inside a learning path.

Items may be content, series, topic pages, or future resources.

---

### 38.2 Fields

| Field | Type | Required | Notes |
|---|---:|---:|---|
| `id` | UUID | Yes | Primary key |
| `learning_path_id` | UUID | Yes | FK to `learning_paths.id` |
| `item_type` | text | Yes | content, series, topic, external |
| `content_id` | UUID | No | FK to `contents.id` |
| `series_id` | UUID | No | FK to `series.id` |
| `topic_id` | UUID | No | FK to `topics.id` |
| `external_url` | text | No | |
| `display_order` | integer | Yes | |
| `title_override` | text | No | |
| `description_override` | text | No | |
| `created_at` | timestamp | Yes | |
| `updated_at` | timestamp | Yes | |

---

## 39. Search Model

### 39.1 MVP Search Fields

Search should index:

From `contents`:

- `title`
- `description`
- `short_description`
- `content_type`
- `level`
- `language_code`

From related entities:

- Speaker name
- Institution name
- Topic names
- Tag names
- Series title
- Source channel name

---

### 39.2 Recommended Search Filters

- Topic
- Topic category
- Speaker
- Institution
- Content type
- Level
- Language
- Duration
- Source platform
- Series
- Publish status for admin
- Review status for admin

---

### 39.3 Search Visibility Filter

Public search query should always include:

```text
contents.publish_status = 'published'
AND contents.review_status = 'approved'
AND contents.deleted_at IS NULL
```

---

### 39.4 Future Semantic Search

Future semantic search may use:

- Content descriptions
- Transcript segments
- AI summaries
- Topic descriptions
- Tags
- Learning path metadata

Potential vector fields:

- `contents.embedding`
- `transcript_segments.embedding`
- `topics.embedding`
- `series.embedding`

For MVP, do not require vector search.

---

## 40. Suggested Indexes

Recommended indexes for MVP:

### `contents`

- `idx_contents_slug`
- `idx_contents_review_status`
- `idx_contents_publish_status`
- `idx_contents_content_type`
- `idx_contents_level`
- `idx_contents_language_code`
- `idx_contents_speaker_id`
- `idx_contents_institution_id`
- `idx_contents_primary_topic_id`
- `idx_contents_created_at`
- `idx_contents_published_at`
- Full-text index on `title`, `description`, `short_description`

### `external_sources`

- `idx_external_sources_original_url`
- `idx_external_sources_external_id`
- `idx_external_sources_source_platform_id`
- Unique index on `source_platform_id + external_id` where external_id is not null

### `topics`

- `idx_topics_slug`
- `idx_topics_topic_category_id`
- `idx_topics_parent_topic_id`

### `speakers`

- `idx_speakers_slug`
- `idx_speakers_name`
- `idx_speakers_institution_id`

### `series`

- `idx_series_slug`
- `idx_series_speaker_id`
- `idx_series_primary_topic_id`
- `idx_series_publish_status`
- `idx_series_review_status`

### `series_items`

- `idx_series_items_series_id`
- `idx_series_items_content_id`
- Unique index on `series_id + content_id`

### `content_topics`

- `idx_content_topics_content_id`
- `idx_content_topics_topic_id`
- Unique index on `content_id + topic_id`

### `content_tags`

- `idx_content_tags_content_id`
- `idx_content_tags_tag_id`
- Unique index on `content_id + tag_id`

### `resource_suggestions`

- `idx_resource_suggestions_status`
- `idx_resource_suggestions_submitted_url`

---

## 41. Validation Rules

### 41.1 Content Validation Before Publishing

A content item cannot be published unless it has:

- Valid `external_source_id`
- Valid source URL
- Title
- Content type
- Language
- Level
- Primary topic or at least one topic
- Speaker, institution, or source/channel attribution
- Review status of `approved`
- Publish status set to `published`

---

### 41.2 Series Validation Before Publishing

A series cannot be published unless it has:

- Title
- Description or short description
- Level
- Language
- At least one public content item
- Review status of `approved`
- Publish status of `published`

---

### 41.3 Speaker Validation Before Public Display

A speaker profile should have:

- Name
- Slug
- Public visibility true
- Verification/status label
- Bio or short description if possible

---

### 41.4 Topic Validation Before Public Display

A topic should have:

- Name
- Slug
- Public visibility true
- Category or parent topic if applicable

---

## 42. Audit and Governance Requirements

Maktabah should store enough history to answer:

- Who added this content?
- Who edited this content?
- Who reviewed this content?
- Why was it approved?
- Why was it rejected?
- When was it published?
- Who unpublished it?
- Was it flagged?
- How was the flag resolved?
- Was AI used to generate metadata?
- Was AI-generated metadata reviewed?

Recommended audit patterns:

- Use `created_by_user_id` and `updated_by_user_id`.
- Use `content_reviews` for review decisions.
- Use `content_status_history` for status changes.
- Use `content_flags` for issue reporting.
- Store `metadata_raw` from external APIs separately from curated fields.

---

## 43. Privacy Considerations

For MVP:

- Do not collect unnecessary user data.
- Allow anonymous browsing.
- Require login only for admin/reviewer tools and optional saves.
- Store suggestion submitter email only if voluntarily provided.
- Do not expose internal notes publicly.
- Do not expose reviewer notes publicly.
- Do not expose private user progress publicly.
- Do not track invasive learning behavior.

---

## 44. Security Considerations

Access controls:

- Public users can only read published/approved content.
- Learners can manage only their own saved content and progress.
- Admins can create/edit content and metadata.
- Reviewers can review content but may not need full admin rights.
- Super admins can manage users and roles.

Protect against:

- Unauthorized publishing
- Public access to draft/rejected content
- Public access to internal notes
- Spam suggestions
- Malicious URLs
- XSS through descriptions or imported metadata
- Broken embed injection
- Privilege escalation

---

## 45. External Metadata Import

When importing from YouTube, Vimeo, or other sources:

### 45.1 Store Raw Metadata

Use `external_sources.metadata_raw` to store original API response.

### 45.2 Store Curated Metadata Separately

Do not rely on raw external metadata for public display without review.

Example:

- External title may be clickbait.
- External description may contain irrelevant links.
- External tags may not match Maktabah taxonomy.
- External thumbnail may not be suitable.

### 45.3 Manual Override

Maktabah should allow admins to override:

- Title
- Description
- Thumbnail
- Speaker
- Topic
- Tags
- Level
- Content type

---

## 46. Duplicate Handling

The system should detect duplicates by:

- Exact URL match
- Normalized URL match
- Source platform + external ID
- Same title + same speaker + same duration
- Same series episode link

When duplicate is found:

- Warn admin
- Link to existing content
- Allow update if user has permission
- Prevent accidental duplicate publishing

---

## 47. Slug Rules

Slugs should be:

- Lowercase
- URL-safe
- Human-readable
- Unique per entity type
- Generated from title/name
- Stable after publication when possible

Examples:

```text
/contents/fiqh-of-salah-introduction
/topics/salah
/speakers/example-speaker
/series/seerah-of-the-prophet
```

If title changes, avoid changing slug unless necessary.

---

## 48. Recommended MVP Schema Priority

Build tables in this order:

1. `users`
2. `roles`
3. `user_roles`
4. `source_platforms`
5. `external_sources`
6. `topic_categories`
7. `topics`
8. `institutions`
9. `speakers`
10. `contents`
11. `content_topics`
12. `tags`
13. `content_tags`
14. `series`
15. `series_items`
16. `content_reviews`
17. `content_status_history`
18. `resource_suggestions`
19. `content_flags`

Optional after MVP core:

20. `saved_contents`
21. `saved_series`
22. `content_progress`
23. `series_progress`

Future:

24. `transcripts`
25. `transcript_segments`
26. `ai_summaries`
27. `references`
28. `content_references`
29. `learning_paths`
30. `learning_path_items`

---

## 49. Example MVP Content Record

Example conceptual content record:

```json
{
  "title": "How to Develop Khushu in Salah",
  "slug": "how-to-develop-khushu-in-salah",
  "content_type": "lecture",
  "level": "beginner",
  "language_code": "en",
  "duration_seconds": 1820,
  "speaker": "Example Speaker",
  "primary_topic": "Salah",
  "topics": ["Salah", "Khushu", "Tazkiyah"],
  "tags": ["prayer", "focus", "heart", "worship"],
  "source_platform": "YouTube",
  "source_url": "https://youtube.com/example",
  "review_status": "approved",
  "publish_status": "published"
}
```

---

## 50. Example Series Record

```json
{
  "title": "Seerah of the Prophet ﷺ",
  "slug": "seerah-of-the-prophet",
  "speaker": "Example Speaker",
  "primary_topic": "Seerah",
  "level": "beginner",
  "language_code": "en",
  "episode_count": 30,
  "publish_status": "published",
  "review_status": "approved"
}
```

---

## 51. Recommended Supabase/Postgres Notes

If using Supabase/Postgres:

- Use `uuid` primary keys.
- Use `gen_random_uuid()` for IDs.
- Use `timestamptz` for timestamps.
- Use `jsonb` for raw external metadata.
- Use Postgres full-text search for MVP search.
- Use Row Level Security for user-specific saved/progress data.
- Use role-based access for admin/reviewer features.
- Consider `pgvector` later for semantic search.
- Use database constraints for uniqueness.
- Use application-level validation for review/publish workflows.

---

## 52. Row Level Security Recommendations

If using Supabase RLS:

### Public Read

Allow public read only for:

```text
publish_status = 'published'
AND review_status = 'approved'
AND deleted_at IS NULL
```

Apply to:

- `contents`
- `series`
- `topics`
- `topic_categories`
- `speakers`
- `institutions`
- `tags`

### User-Owned Data

For saved/progress tables:

```text
user_id = auth.uid()
```

### Admin/Reviewer Access

Admin and reviewer policies should use roles from `user_roles`.

Admins can:

- Insert/update content
- Manage metadata
- Publish/unpublish content

Reviewers can:

- Read review queues
- Create review records
- Update review status where permitted

Super admins can:

- Manage roles
- Manage users
- Override workflow states

---

## 53. Minimal MVP ERD in Text Form

```text
users
  └── user_roles
        └── roles

source_platforms
  └── external_sources
        └── contents
              ├── speakers
              ├── institutions
              ├── topics via content_topics
              ├── tags via content_tags
              ├── series via series_items
              ├── content_reviews
              ├── content_flags
              └── content_status_history

topic_categories
  └── topics
        └── content_topics
              └── contents

speakers
  └── contents
  └── series

series
  └── series_items
        └── contents

resource_suggestions
  └── optional converted_content_id → contents
```

---

## 54. Minimum Viable Data Model

If the build must be extremely lean, the absolute minimum MVP tables are:

1. `users`
2. `source_platforms`
3. `external_sources`
4. `topics`
5. `speakers`
6. `contents`
7. `content_topics`
8. `tags`
9. `content_tags`
10. `series`
11. `series_items`
12. `content_reviews`
13. `resource_suggestions`

However, for proper governance, add:

14. `content_flags`
15. `content_status_history`

Do not cut governance tables unless the MVP is strictly internal-only.

---

## 55. Final Data Model Guidance

The most important design decision is to separate:

- External source metadata from curated platform metadata
- Review status from publish status
- Topics from tags
- Speakers from institutions
- Series from individual content
- User suggestions from published content
- AI-generated metadata from human-approved metadata

This separation protects the platform’s amanah, keeps the MVP clean, and allows Maktabah to grow from a curated link library into a serious Islamic knowledge infrastructure over time.
