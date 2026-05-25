# BRD.md

# Maktabah — Islamic Knowledge Discovery Platform

**Document Type:** Business Requirements Document  
**Product Codename:** Maktabah  
**Version:** 1.0  
**Status:** Working Draft  
**Prepared For:** Product planning, MVP build, Claude Code/Codex implementation guidance, and future roadmap development  
**Primary Objective:** Define the business, product, governance, functional, and non-functional requirements for a curated Islamic knowledge discovery platform.

---

## 1. Executive Summary

Maktabah is a curated Islamic knowledge discovery platform designed to help Muslims find reliable Islamic educational content without being pulled into algorithmic distraction, endless scrolling, or fragmented search across multiple platforms.

The first version of Maktabah should not attempt to become a native video-hosting platform or a "Muslim YouTube." Instead, the MVP should operate as a curated discovery layer that indexes external Islamic content from platforms such as YouTube, Vimeo, masjid websites, institute libraries, and other approved sources.

The platform should allow users to search, browse, filter, and discover Islamic content by topic, speaker, institution, content type, language, level, and series. Administrators should be able to add external content links, enrich metadata, categorize content, create speaker profiles, create series, review submissions, and publish approved resources.

The long-term opportunity is to build a trustworthy Islamic knowledge map: a structured library that helps Muslims move from scattered searching to guided learning, with strong governance, transparent sourcing, and respect for Islamic scholarly authority.

---

## 2. Strategic Framing

### 2.1 Core Promise

> Find reliable Islamic knowledge by topic, scholar, level, and format — without being dragged into the algorithm.

### 2.2 Product Positioning

Maktabah should be positioned as:

- A curated Islamic knowledge library.
- A search and discovery platform for beneficial Islamic content.
- A structured learning-pathway system.
- A metadata and taxonomy layer for Islamic educational material.
- A safe, distraction-reduced alternative to searching directly on entertainment-driven platforms.

Maktabah should not initially be positioned as:

- A replacement for scholars.
- A fatwa platform.
- A debate platform.
- A social media network.
- A public upload platform.
- A native video-hosting platform.
- A monetized entertainment feed.

### 2.3 Guiding Principle

The first milestone is not to collect the most videos. The first milestone is to help a sincere Muslim find a relevant, reliable, beneficial lecture or series in under 30 seconds.

---

## 3. Business Problem

Islamic educational content online is abundant but fragmented. Users often search across YouTube, Vimeo, masjid websites, institute pages, podcast platforms, social media, and private archives. This creates several problems:

| Problem | Description | Impact |
|---|---|---|
| Fragmented discovery | Islamic content is scattered across many platforms and channels. | Users waste time searching and may miss valuable material. |
| Algorithmic distraction | Mainstream platforms optimize for engagement, not spiritual benefit or learning clarity. | Users are pulled into unrelated videos, shorts, ads, and passive scrolling. |
| Weak topic organization | Content is often organized by channel upload order, not Islamic learning intent. | Users struggle to find material by subject, level, or learning path. |
| Trust ambiguity | Users may not know the speaker, institution, methodology, or content suitability. | Users may consume unsuitable, low-quality, or contextless material. |
| Lack of progression | Users receive random videos rather than structured pathways. | Learners struggle to move from beginner to deeper study. |
| Poor search semantics | Generic platform search does not understand Islamic terms, Arabic transliteration, or related concepts. | Users cannot easily find precise content for topics like tawakkul, riba, zakah, khushu, seerah, or tazkiyah. |

---

## 4. Business Objectives

### 4.1 MVP Objectives

The MVP should accomplish the following:

1. Provide a clean, searchable index of curated Islamic content from external sources.
2. Organize content by topic, speaker, institution, series, language, level, and format.
3. Allow users to browse and discover content without algorithmic feeds or social distractions.
4. Enable administrators to add, review, tag, and publish content efficiently.
5. Establish the governance foundation for Islamic content review, source attribution, and platform trust.
6. Validate whether users find value in a curated Islamic discovery layer before investing in native hosting, creator tools, AI study tools, or community features.

### 4.2 Long-Term Objectives

Over time, Maktabah may evolve into:

1. A comprehensive Islamic knowledge graph.
2. A structured Islamic learning pathway platform.
3. A searchable transcript and semantic knowledge system.
4. A trusted distribution layer for scholars, masajid, and Islamic institutions.
5. A platform for AI-assisted Islamic study notes, summaries, references, and learning support with strict guardrails.
6. A native publishing and institutional content management platform.

---

## 5. Success Metrics

### 5.1 MVP Success Metrics

| Metric | Target / Direction | Why It Matters |
|---|---|---|
| Search success rate | High percentage of users finding relevant content from first search | Validates discovery value |
| Time to relevant content | Under 30 seconds for common topics | Measures reduction in friction |
| Content coverage | Strong initial coverage across core Islamic categories | Ensures library usefulness |
| Admin publishing speed | Admin can add and publish a content item quickly after review | Validates operational workflow |
| Repeat usage | Users return to search or browse again | Indicates lasting value |
| Saved/bookmarked content usage | If accounts exist, users save content frequently | Indicates intent to learn, not just browse |
| Suggested links submitted | Users contribute recommendations | Indicates community demand |
| Low moderation incidents | Few inappropriate or disputed published items | Indicates governance quality |

### 5.2 Qualitative Success Indicators

- Users describe the platform as cleaner and easier than YouTube search.
- Users trust the organization and source transparency.
- Users discover structured series they would not have found otherwise.
- Parents and new Muslims feel safer browsing the platform.
- Masajid or institutions see value in having their content organized.

---

## 6. Target Users and Personas

### 6.1 General Muslim Learner

**Need:** Find clear Islamic reminders, lectures, and explanations.  
**Example:** Searches "khushu in salah" and finds beginner-friendly lectures and series.  
**Primary Value:** Fast, relevant discovery without distraction.

### 6.2 New Muslim

**Need:** Follow beginner-friendly foundations in a safe order.  
**Example:** Starts a "Basics of Islam" pathway covering salah, purification, belief, Qur'an, and daily practice.  
**Primary Value:** Structure and clarity.

### 6.3 Parent

**Need:** Find family-safe Islamic material for parenting, marriage, children, and household life.  
**Example:** Browses "raising children with iman" or "children's seerah content."  
**Primary Value:** Trust and suitability.

### 6.4 Student of Knowledge

**Need:** Find structured lectures and series on advanced Islamic sciences.  
**Example:** Browses usul al-fiqh, Arabic, hadith sciences, tafsir, or aqeedah series.  
**Primary Value:** Depth, organization, and series continuity.

### 6.5 Masjid / Islamic Institution

**Need:** Make official khutbahs, classes, and lecture recordings easier to find.  
**Example:** Submits official YouTube playlists or Vimeo recordings for inclusion.  
**Primary Value:** Distribution and discoverability.

### 6.6 Platform Administrator

**Need:** Add, review, tag, classify, and publish content efficiently.  
**Example:** Pastes a YouTube URL, imports metadata, assigns topics, verifies source, places it into a series, and publishes.  
**Primary Value:** Operational efficiency and governance control.

### 6.7 Content Reviewer

**Need:** Review submissions for source clarity, category fit, suitability, and platform policy compliance.  
**Example:** Reviews suggested content before publication and flags unclear or sensitive material.  
**Primary Value:** Amanah, quality control, and trust protection.

---

## 7. Product Scope

## 7.1 MVP Scope

The MVP should focus on external content indexing, curation, search, and browsing.

### Included in MVP

- Public home page.
- Global search.
- Topic directory.
- Speaker/scholar directory.
- Institution/source directory, if feasible.
- Series directory.
- Content detail page.
- External video embed or outbound link.
- Admin dashboard.
- Content creation and editing.
- Metadata management.
- Manual review and publish workflow.
- Suggest-a-link form.
- Basic content status management.
- Basic responsive design for desktop and mobile.

### Optional MVP Features

These may be included only if they do not delay the core release:

- User accounts.
- Bookmark/save feature.
- Recently viewed content.
- Basic user collections/playlists.
- Email capture for waitlist or updates.
- AI-assisted tagging for admins only.

### Excluded from MVP

- Native video uploads.
- Native video hosting.
- Public creator accounts.
- Public comments.
- Likes/dislikes.
- Algorithmic engagement feed.
- Live streaming.
- Paid subscriptions.
- Fatwa Q&A.
- Open public publishing.
- In-app debates or discussion boards.
- AI-generated Islamic rulings.
- Complex recommendation engine.
- Mobile apps.

---

## 8. Product Requirements Overview

### 8.1 Public User Capabilities

Users should be able to:

1. Search Islamic content.
2. Browse by topic.
3. Browse by speaker/scholar.
4. Browse by series.
5. Filter content results.
6. View content details.
7. Watch embedded videos or open original source links.
8. Discover related content.
9. Suggest a content link for review.
10. Optionally save/bookmark content if user accounts are included.

### 8.2 Admin Capabilities

Admins should be able to:

1. Add content by URL.
2. Import or manually enter metadata.
3. Edit content metadata.
4. Assign topics and tags.
5. Assign speakers and institutions.
6. Create and manage speaker profiles.
7. Create and manage topic taxonomy.
8. Create and manage series.
9. Review submitted links.
10. Publish, unpublish, flag, or archive content.
11. View content status queues.
12. Manage review notes.

### 8.3 Reviewer Capabilities

Reviewers should be able to:

1. View content pending review.
2. Assess metadata quality.
3. Confirm source attribution.
4. Flag content concerns.
5. Approve content for publication.
6. Reject or return content for revision.
7. Add internal review notes.

---

## 9. Functional Requirements

## 9.1 Home Page

### Requirement

The home page shall communicate the product purpose clearly and provide immediate search and browsing paths.

### User Stories

- As a visitor, I want to understand what Maktabah is so that I know whether it can help me find Islamic knowledge.
- As a learner, I want to search directly from the home page so that I can quickly find content.
- As a new user, I want to browse common topics so that I can explore without knowing exact search terms.

### Functional Details

The home page should include:

- Product name and tagline.
- Search bar with placeholder examples.
- Featured topics.
- Featured series.
- Beginner-friendly entry points.
- Recently added or editor-selected content.
- Clear explanation that content is curated and externally sourced.

### Acceptance Criteria

- User can perform a search from the home page.
- User can navigate to topic, speaker, and series directories.
- Page works on desktop and mobile.
- Page avoids infinite scroll or addictive feed behavior.

---

## 9.2 Search

### Requirement

The platform shall provide searchable access to Islamic content using metadata fields and keywords.

### User Stories

- As a user, I want to search for a topic so that I can find relevant lectures or series.
- As a user, I want to search by speaker so that I can find content from someone specific.
- As a user, I want to search Islamic terms with different spellings so that I can still find relevant results.

### Searchable Fields

- Title.
- Description.
- Speaker name.
- Institution/source name.
- Topic.
- Tags.
- Series title.
- Arabic transliteration variants, where available.
- Content type.
- Language.
- Level.

### Filters

- Topic/category.
- Speaker.
- Institution/source.
- Language.
- Content type.
- Level.
- Duration range.
- Series vs standalone.
- Source platform.
- Review/published status for admins.

### Sorting Options

- Relevance.
- Recently added.
- Duration.
- Most viewed internally, if analytics exist.
- Recommended/editorial order, if manually configured.

### Acceptance Criteria

- Search returns relevant results for common Islamic topics.
- Search results show key metadata.
- Search results can be filtered.
- Empty states provide helpful suggestions.
- Search does not expose unpublished content to public users.

---

## 9.3 Topic Directory

### Requirement

The platform shall organize content under a clear Islamic topic taxonomy.

### Initial Topic Groups

#### Foundations

- Aqeedah.
- Tawheed.
- Iman.
- Islam basics.
- Qur'an.
- Hadith.
- Seerah.
- Salah.
- Fasting.
- Zakah.
- Hajj and Umrah.

#### Personal Development and Tazkiyah

- Tazkiyah.
- Dua.
- Tawbah.
- Sabr.
- Shukr.
- Tawakkul.
- Anxiety and hardship.
- Death and akhirah.
- Character.
- Sins and repentance.

#### Family and Home

- Marriage.
- Parenting.
- Rights and responsibilities.
- Divorce.
- Youth.
- Children.
- Household leadership.

#### Society and Community

- Dawah.
- Community.
- Masjid life.
- Leadership.
- Muslim identity.
- Living as a Muslim in the West.

#### Finance and Work

- Riba.
- Halal income.
- Business ethics.
- Contracts.
- Investing.
- Zakah on wealth.
- Debt.

#### Advanced Islamic Studies

- Fiqh.
- Usul al-fiqh.
- Tafsir.
- Hadith sciences.
- Arabic.
- Islamic history.
- Comparative religion.

### Acceptance Criteria

- Users can browse parent categories and subtopics.
- Each topic page displays relevant content.
- Topic pages support filtering and sorting.
- Admins can create, edit, hide, merge, or archive topics.

---

## 9.4 Speaker / Scholar Directory

### Requirement

The platform shall provide organized speaker profiles for content discovery and source transparency.

### Speaker Profile Fields

- Name.
- Display title, if appropriate.
- Short bio.
- Institution or affiliation.
- Official website.
- Official channel links.
- Languages.
- Topics covered.
- Content count.
- Review/source status.
- Notes for internal reviewers.

### Public Labels

The platform should use careful, transparent labels such as:

- Official channel.
- Institution verified.
- Manually reviewed.
- Community suggested.
- Pending review.

The platform should avoid careless labels like "approved scholar" unless a formal qualified review board exists.

### Acceptance Criteria

- Users can browse speakers.
- Users can open a speaker profile and view associated content.
- Admins can create and edit speaker profiles.
- Public labels are clear and not misleading.

---

## 9.5 Series Directory

### Requirement

The platform shall support structured series pages with ordered content items.

### User Stories

- As a learner, I want to follow a lecture series in order so that I can study a subject properly.
- As a new Muslim, I want beginner pathways so that I know what to start with.
- As an admin, I want to group related content into series so that users are not left with random videos.

### Series Fields

- Title.
- Description.
- Speaker.
- Institution/source.
- Topic.
- Level.
- Language.
- Ordered lesson list.
- Total number of lessons.
- Estimated total duration.
- Source playlist URL, if applicable.
- Publication status.

### Acceptance Criteria

- Users can browse series.
- Users can view lessons in order.
- Users can open each lesson.
- Admins can reorder lessons.
- A content item can belong to a series or stand alone.

---

## 9.6 Content Detail Page

### Requirement

Each content item shall have a detail page with metadata, source attribution, and watch/open options.

### Content Page Fields

- Title.
- Embedded video or audio player, where allowed.
- Original source link.
- Speaker.
- Institution/source.
- Description.
- Topics.
- Tags.
- Language.
- Level.
- Duration.
- Content type.
- Series relationship.
- Episode number, if part of a series.
- Date originally published, if available.
- Date added to Maktabah.
- Review/source label.
- Related content.

### Acceptance Criteria

- User can watch embedded content when supported.
- User can open the original source.
- Page clearly attributes the original creator/source.
- Page displays relevant metadata.
- Page suggests related content without becoming an addictive feed.

---

## 9.7 Suggest-a-Link

### Requirement

Users shall be able to suggest external Islamic content links for review.

### Form Fields

- URL.
- Suggested title, optional.
- Speaker, optional.
- Topic, optional.
- Why this should be included, optional.
- Submitter email, optional.

### Workflow

1. User submits link.
2. Link enters admin queue as "Submitted" or "Needs Review."
3. Admin/reviewer evaluates source and metadata.
4. Admin publishes, rejects, or flags the content.

### Acceptance Criteria

- Public submissions do not publish automatically.
- Admins can review submitted links.
- Duplicate link handling exists or is planned.
- Spam protection exists or is planned.

---

## 9.8 Admin Dashboard

### Requirement

The platform shall include an admin dashboard for managing content, metadata, taxonomy, speakers, series, and review workflows.

### Admin Sections

- Content library.
- Add content.
- Review queue.
- Topics/taxonomy.
- Speakers.
- Institutions/sources.
- Series.
- Suggested links.
- Flagged content.
- Basic analytics, if available.

### Content Statuses

- Draft.
- Imported.
- Submitted.
- Needs metadata.
- Needs review.
- Reviewed.
- Published.
- Flagged.
- Unpublished.
- Archived.
- Rejected.

### Acceptance Criteria

- Admins can add, edit, publish, unpublish, and archive content.
- Admins can filter by status.
- Admins can manage topics, speakers, and series.
- Reviewers can approve or reject content according to permissions.

---

## 9.9 Metadata Import

### Requirement

The platform should support metadata import from external URLs where technically feasible.

### Initial Sources

- YouTube.
- Vimeo.
- Other sources can be added later.

### Imported Fields

- Title.
- Description.
- Thumbnail.
- Duration.
- Channel/source name.
- Original URL.
- Embed URL, if supported.
- Published date, if available.

### Acceptance Criteria

- Admin can paste a URL and retrieve available metadata.
- Admin can edit imported metadata before publishing.
- Failed imports allow manual entry.
- The system stores original source attribution.

---

## 9.10 User Accounts and Bookmarks Optional MVP

### Requirement

If user accounts are included in MVP, the platform shall allow users to save content.

### Capabilities

- Sign up.
- Log in.
- Save/bookmark content.
- View saved content.
- Remove saved content.

### Deferred Account Features

- Public profiles.
- Comments.
- Following users.
- Social sharing feeds.
- Complex recommendations.

### Acceptance Criteria

- User can save and unsave content.
- Saved content appears in user library.
- Accounts do not introduce social features in MVP.

---

## 10. Content Types

The platform should classify content by type:

- Lecture.
- Khutbah.
- Reminder.
- Course.
- Series lesson.
- Q&A.
- Podcast.
- Interview.
- Children’s content.
- Scholarly discussion.
- Recitation.
- Tafsir session.
- Arabic lesson.

---

## 11. Levels

The platform should classify content by learning level:

- Beginner.
- Intermediate.
- Advanced.
- Children.
- New Muslim.
- Family-friendly.
- Scholarly/technical.

These labels should be used carefully. Level does not necessarily imply religious authority; it indicates accessibility and assumed background knowledge.

---

## 12. Governance and Amanah Requirements

## 12.1 Governance Principle

Because the platform deals with Islamic knowledge, it must be governed with amanah, humility, transparency, and restraint.

The platform should help users discover beneficial content but should not present itself as an independent authority issuing Islamic rulings.

## 12.2 Content Policy Requirements

The platform should establish and maintain a content policy that addresses:

- Source attribution.
- Content review standards.
- Public submission rules.
- Sensitive topics.
- Sectarian disputes.
- Fatwa-related content.
- Political material.
- Copyright and embedding rules.
- Removal requests.
- Correction process.
- Speaker/institution concerns.

## 12.3 Review Principles

- Public submissions must not auto-publish.
- Sensitive content should require additional review.
- Fatwa-like content should be clearly attributed to its original scholar/source.
- The platform should not generate independent rulings.
- The platform should not elevate unverified speakers without clear labeling.
- The platform should maintain humility in language and avoid overclaiming authority.

## 12.4 Content Labels

Recommended labels:

- Official source.
- Institution source.
- Manually reviewed.
- Community suggested.
- Needs review.
- Flagged for review.

Avoid labels such as:

- Approved scholar.
- Correct aqeedah.
- Official fatwa.
- Guaranteed authentic.

Unless a qualified governance board defines and owns those standards.

---

## 13. Business Rules

1. Public users can only view published content.
2. Submitted links must enter a review queue before publication.
3. Every published content item must have a title, source URL, source platform, at least one topic, and a content status.
4. Every embedded video must include a link to the original source.
5. A content item may belong to zero or one primary series in MVP; multi-series support can be added later.
6. A content item may have multiple topics and tags.
7. A speaker profile may exist before content is published.
8. A topic may be hidden from public browsing while still used internally.
9. Admins can publish and unpublish content.
10. Reviewers can approve content only if assigned permission allows it.
11. AI-assisted metadata suggestions must be reviewed by a human before publication.
12. The platform should not rehost video content in MVP.
13. Copyright removal requests must be handled promptly.
14. Sensitive religious, political, or disputed content may require elevated review.

---

## 14. Data Requirements

## 14.1 Core Entities

### ContentItem

| Field | Type | Required | Notes |
|---|---:|---:|---|
| id | UUID | Yes | Unique identifier |
| title | String | Yes | Public title |
| slug | String | Yes | URL-friendly identifier |
| description | Text | No | Public description |
| source_url | URL | Yes | Original content link |
| embed_url | URL | No | Used if embedding is allowed |
| source_platform | Enum | Yes | YouTube, Vimeo, Website, Podcast, Other |
| thumbnail_url | URL | No | Imported or manually set |
| duration_seconds | Integer | No | Duration if known |
| language | String/Enum | No | English, Arabic, etc. |
| level | Enum | No | Beginner, intermediate, advanced, etc. |
| content_type | Enum | Yes | Lecture, khutbah, course, etc. |
| speaker_id | UUID | No | Link to speaker |
| institution_id | UUID | No | Link to institution/source |
| series_id | UUID | No | Link to series |
| episode_number | Integer | No | If part of series |
| original_published_at | DateTime | No | From source platform if available |
| added_at | DateTime | Yes | Created in Maktabah |
| updated_at | DateTime | Yes | Last update |
| status | Enum | Yes | Draft, review, published, etc. |
| review_status | Enum | Yes | Review workflow status |
| reviewed_by | UUID | No | Reviewer/admin user |
| reviewed_at | DateTime | No | Review timestamp |
| internal_notes | Text | No | Admin-only |

### Topic

| Field | Type | Required | Notes |
|---|---:|---:|---|
| id | UUID | Yes | Unique identifier |
| name | String | Yes | Topic name |
| slug | String | Yes | URL-friendly identifier |
| description | Text | No | Public topic description |
| parent_topic_id | UUID | No | Enables hierarchy |
| is_public | Boolean | Yes | Public visibility |
| sort_order | Integer | No | Manual ordering |

### Tag

| Field | Type | Required | Notes |
|---|---:|---:|---|
| id | UUID | Yes | Unique identifier |
| name | String | Yes | Tag label |
| slug | String | Yes | URL-friendly identifier |

### Speaker

| Field | Type | Required | Notes |
|---|---:|---:|---|
| id | UUID | Yes | Unique identifier |
| name | String | Yes | Public display name |
| slug | String | Yes | URL-friendly identifier |
| bio | Text | No | Short biography |
| affiliation | String | No | Institution/masjid |
| website_url | URL | No | Official site |
| official_channel_url | URL | No | YouTube/Vimeo/etc. |
| languages | Array | No | Languages spoken |
| source_status | Enum | No | Official, reviewed, suggested |
| internal_notes | Text | No | Admin-only |

### Institution

| Field | Type | Required | Notes |
|---|---:|---:|---|
| id | UUID | Yes | Unique identifier |
| name | String | Yes | Institution name |
| slug | String | Yes | URL-friendly identifier |
| description | Text | No | Public description |
| website_url | URL | No | Official site |
| channel_url | URL | No | Official content channel |
| verification_status | Enum | No | Official, reviewed, suggested |

### Series

| Field | Type | Required | Notes |
|---|---:|---:|---|
| id | UUID | Yes | Unique identifier |
| title | String | Yes | Series title |
| slug | String | Yes | URL-friendly identifier |
| description | Text | No | Public summary |
| speaker_id | UUID | No | Primary speaker |
| institution_id | UUID | No | Source institution |
| topic_id | UUID | No | Primary topic |
| level | Enum | No | Learning level |
| language | String/Enum | No | Language |
| source_playlist_url | URL | No | Original playlist |
| status | Enum | Yes | Draft, published, archived |
| sort_order | Integer | No | Manual ordering |

### User Optional

| Field | Type | Required | Notes |
|---|---:|---:|---|
| id | UUID | Yes | Unique identifier |
| email | String | Yes | Login identifier |
| name | String | No | Display name |
| role | Enum | Yes | User, reviewer, admin |
| created_at | DateTime | Yes | Account creation |
| last_login_at | DateTime | No | Login tracking |

### Bookmark Optional

| Field | Type | Required | Notes |
|---|---:|---:|---|
| id | UUID | Yes | Unique identifier |
| user_id | UUID | Yes | User |
| content_item_id | UUID | Yes | Saved content |
| created_at | DateTime | Yes | Save date |

### SuggestedLink

| Field | Type | Required | Notes |
|---|---:|---:|---|
| id | UUID | Yes | Unique identifier |
| url | URL | Yes | Submitted URL |
| suggested_title | String | No | User-provided title |
| suggested_speaker | String | No | User-provided speaker |
| suggested_topic | String | No | User-provided topic |
| submitter_email | String | No | Optional |
| reason | Text | No | Why included |
| status | Enum | Yes | New, reviewed, accepted, rejected |
| reviewed_by | UUID | No | Admin/reviewer |
| reviewed_at | DateTime | No | Review timestamp |

---

## 15. Roles and Permissions

| Role | Permissions |
|---|---|
| Public Visitor | Search, browse, view published content, suggest links |
| Registered User | Public permissions plus save/bookmark content, if accounts exist |
| Reviewer | View review queue, edit review notes, approve/reject if permitted |
| Admin | Full content, taxonomy, speaker, institution, series, and user management |
| Super Admin | Full admin plus role management, platform settings, deletion controls |

---

## 16. User Journeys

## 16.1 Search Journey

1. User lands on home page.
2. User enters a topic such as "riba," "salah," or "marriage."
3. Platform returns relevant content results.
4. User filters by level, speaker, content type, or duration.
5. User opens a content detail page.
6. User watches embedded content or opens original source.
7. User explores related content or series.

## 16.2 Browse Topic Journey

1. User opens topic directory.
2. User selects "Family" then "Parenting."
3. Platform displays relevant lectures, khutbahs, series, and reminders.
4. User filters beginner-friendly content.
5. User opens a recommended series.

## 16.3 Series Journey

1. User opens series directory.
2. User selects "Seerah of the Prophet ﷺ."
3. User sees ordered lessons.
4. User starts lesson one.
5. Optional future: user tracks progress.

## 16.4 Admin Add Content Journey

1. Admin opens dashboard.
2. Admin selects "Add Content."
3. Admin pastes YouTube/Vimeo URL.
4. System imports metadata if available.
5. Admin reviews and edits metadata.
6. Admin assigns speaker, topic, tags, level, language, and type.
7. Admin assigns series if relevant.
8. Admin sets status to "Needs Review" or "Published" depending on permissions.
9. Content becomes publicly available only after publish.

## 16.5 Suggested Link Journey

1. User submits external link.
2. Link enters review queue.
3. Reviewer checks source, metadata, and platform fit.
4. Reviewer accepts, rejects, or requests admin review.
5. Accepted content becomes a draft or published item after metadata completion.

---

## 17. Non-Functional Requirements

## 17.1 Performance

- Public pages should load quickly on mobile and desktop.
- Search results should return within an acceptable response time for MVP scale.
- Images/thumbnails should be optimized.
- Embedded videos should not block initial page rendering when possible.

## 17.2 Security

- Admin routes must require authentication.
- Role-based access control must protect admin and reviewer actions.
- Public forms must include spam and abuse protection.
- User input must be validated and sanitized.
- Sensitive admin notes must never be exposed publicly.

## 17.3 Privacy

- Collect minimal personal data.
- User accounts should require only necessary information.
- Optional submitter emails should be handled carefully.
- Analytics should avoid unnecessary invasive tracking.

## 17.4 Accessibility

- Platform should support keyboard navigation.
- Text should have sufficient contrast.
- Images should include alt text where appropriate.
- Forms should be labeled clearly.
- Layout should work on mobile devices.

## 17.5 Reliability

- Broken external links should be detectable or easy to flag.
- Admins should be able to unpublish content quickly.
- The system should handle external embed failures gracefully.

## 17.6 Maintainability

- Taxonomy should be editable without code changes.
- Content metadata should be structured and normalized.
- Admin workflows should be simple and auditable.
- Codebase should separate public experience, admin workflows, and data services.

## 17.7 Scalability

The MVP should support growth in:

- Number of content items.
- Topics and tags.
- Speaker profiles.
- Series.
- Search queries.
- Review queue volume.

Native video hosting, large-scale transcript processing, and advanced recommendations should be deferred until the discovery model is validated.

---

## 18. UX and Design Requirements

### 18.1 Design Principles

- Calm, clean, and spiritually respectful.
- No addictive infinite-feed design.
- No sensational thumbnails or clickbait emphasis.
- Search-first and topic-first navigation.
- Mobile-friendly.
- Clear source attribution.
- Reduced visual noise.
- Trustworthy and library-like, not social-media-like.

### 18.2 Key Screens

- Home/search page.
- Search results page.
- Topic directory page.
- Topic detail page.
- Speaker directory page.
- Speaker profile page.
- Series directory page.
- Series detail page.
- Content detail/watch page.
- Suggest-a-link page.
- Admin dashboard.
- Admin content editor.
- Admin review queue.
- Admin taxonomy manager.
- Admin speaker manager.
- Admin series manager.

---

## 19. MVP Technical Assumptions

These are not strict technology requirements, but practical assumptions for a lean build.

### 19.1 Suggested Architecture

- Web application with responsive UI.
- Backend API or server actions.
- Relational database for structured metadata.
- Search layer using database full-text search initially, with option to upgrade later.
- External metadata fetchers for YouTube/Vimeo where supported.
- Role-based admin access.

### 19.2 Possible Stack

- Frontend: Next.js / React.
- Styling: Tailwind CSS.
- Backend: Next.js API routes/server actions or equivalent.
- Database: PostgreSQL/Supabase.
- Auth: Supabase Auth, Clerk, Auth.js, or equivalent.
- Search MVP: PostgreSQL full-text search.
- Future Search: Meilisearch, Typesense, Algolia, or vector/semantic search.
- Deployment: Vercel, Supabase, or similar.

### 19.3 AI Usage Boundary

AI may assist admins with:

- Tag suggestions.
- Summary suggestions.
- Level suggestions.
- Topic classification.
- Duplicate detection.
- Transcript summarization later.

AI must not independently:

- Issue fatwas.
- Declare theological correctness.
- Publish content without human review.
- Replace qualified scholarly review.

---

## 20. Integrations

### 20.1 MVP Integrations

- YouTube metadata and embed support.
- Vimeo metadata and embed support, if available.
- Basic website URL preview, if feasible.

### 20.2 Future Integrations

- Podcast feeds.
- Masjid/institution RSS feeds.
- Transcript APIs.
- Search indexing service.
- Email notifications.
- User authentication provider.
- Analytics.
- Content moderation tools.

---

## 21. Analytics Requirements

MVP analytics should be modest and purposeful.

### Track Public Usage

- Searches performed.
- Search terms with no results.
- Content detail views.
- Topic page views.
- Series page views.
- Outbound source clicks.
- Embedded video starts, if feasible.
- Suggested links submitted.

### Track Admin Operations

- Content added.
- Content published.
- Content rejected.
- Average review time.
- Content by source platform.
- Content by topic.

### Avoid

- Excessively invasive behavioral tracking.
- Engagement optimization that encourages addictive consumption.
- Ranking purely by watch time or click volume.

---

## 22. Risk Assessment

| Risk | Description | Mitigation |
|---|---|---|
| Content trust risk | Users may assume all content is officially endorsed. | Use transparent labels and avoid overclaiming. |
| Sectarian conflict | Islamic content can become disputed or inflammatory. | Establish content policy and review workflow. |
| Copyright risk | External creators may object to embedding or indexing. | Link to original source, respect removals, avoid rehosting. |
| Overbuilding | Team may build social/video platform too early. | Keep MVP limited to discovery and curation. |
| Poor taxonomy | Bad categorization reduces usefulness. | Start simple, revise taxonomy through usage. |
| Review bottleneck | Manual review may slow content growth. | Use AI-assisted metadata suggestions with human approval. |
| Algorithmic drift | Recommendations may become engagement-driven. | Prioritize beneficial discovery and editorial structure. |
| Reputation risk | One bad content item can harm trust. | Strong review, flagging, and unpublish workflows. |
| Technical dependency | External embeds may break or change. | Store source links and handle embed failures gracefully. |

---

## 23. Dependencies

### Business Dependencies

- Clear content policy.
- Initial content sourcing plan.
- Initial taxonomy.
- Reviewer/admin role definition.
- Decision on user accounts for MVP.
- Decision on whether to include AI-assisted tagging in MVP.

### Technical Dependencies

- Database schema.
- Authentication and roles.
- External metadata import feasibility.
- Search implementation.
- Admin dashboard.
- Hosting and deployment environment.

### Governance Dependencies

- Review principles.
- Source labeling standard.
- Copyright/removal process.
- Sensitive content escalation path.
- Future scholarly advisory model.

---

## 24. MVP Release Criteria

The MVP should be considered ready for private beta when:

1. Public users can search, browse topics, browse speakers, browse series, and open content detail pages.
2. Admins can add and publish content with required metadata.
3. Suggested links enter a review queue and do not auto-publish.
4. At least a small but meaningful seed library exists.
5. Core topics have enough content to demonstrate value.
6. Review statuses and content labels are implemented.
7. Public pages clearly attribute original sources.
8. Admin-only content and notes are not publicly exposed.
9. Mobile experience is usable.
10. The product clearly avoids social feed and public upload complexity.

---

## 25. Suggested Seed Library Strategy

To validate the product, seed the MVP with a limited but high-quality library rather than a massive unreviewed archive.

### Recommended Seed Targets

- 10–15 core topics.
- 5–10 speakers/institutions.
- 5–10 structured series.
- 100–300 content items.
- Strong coverage of beginner foundations.
- A few advanced topics to demonstrate depth.

### Priority Seed Categories

1. Basics of Islam.
2. Salah and purification.
3. Qur'an and tafsir basics.
4. Seerah.
5. Tazkiyah and character.
6. Marriage and family.
7. Parenting.
8. Riba and halal income.
9. New Muslim pathway.
10. Death, akhirah, and repentance.

---

## 26. Future Roadmap

## Phase 1 — Curated Discovery MVP

- External link indexing.
- Search and filters.
- Topics.
- Speakers.
- Series.
- Admin content workflow.
- Suggest-a-link.

## Phase 2 — Personal Learning

- User accounts.
- Bookmarks.
- Progress tracking.
- Continue watching/studying.
- Personal collections.
- Beginner learning paths.

## Phase 3 — Transcripts and Better Search

- Transcript ingestion.
- Search inside lectures.
- Semantic search.
- Qur'an/hadith/reference extraction.
- Improved transliteration handling.

## Phase 4 — AI-Assisted Study Tools

- Lecture summaries.
- Key takeaways.
- Study notes.
- Review questions.
- Prerequisite recommendations.
- Strict citation back to source content.

## Phase 5 — Institution Portal

- Verified institution accounts.
- Content submission dashboards.
- Playlist imports.
- Official series management.
- Analytics for institutions.

## Phase 6 — Islamic Knowledge Graph

- Connected topics.
- Related Qur'an ayat.
- Related hadith references.
- Scholar/institution/source relationships.
- Books, articles, lectures, and courses connected into one map.

---

## 27. Open Questions

### Product Questions

1. Should MVP require user accounts, or should accounts be deferred?
2. Should embedded playback happen on-site, or should users be sent to original sources?
3. What is the first seed content scope?
4. Which speakers/institutions should be included first?
5. Should the platform initially support only English, or include Arabic and other languages?
6. How should content level be determined?
7. Should there be curated learning paths in MVP or only series?

### Governance Questions

1. Who has final authority to publish content?
2. What content should be excluded from the platform?
3. How should disputed or sensitive topics be handled?
4. What is the process for removal requests?
5. When is a scholarly advisory board needed?
6. What labels are safe and accurate for speaker/source status?

### Technical Questions

1. What technology stack will be used?
2. What search implementation is sufficient for MVP?
3. Which metadata APIs are reliable enough for import?
4. How will duplicate links be detected?
5. How will broken links be monitored?
6. How will admin review activity be audited?

---

## 28. Recommended MVP Build Sequence

### Step 1 — Foundation

- Define database schema.
- Build authentication and roles.
- Build public layout and navigation.
- Build admin shell.

### Step 2 — Content Management

- Add content item CRUD.
- Add speaker CRUD.
- Add topic CRUD.
- Add series CRUD.
- Add publish/unpublish workflow.

### Step 3 — Public Discovery

- Build home page.
- Build search page.
- Build topic directory and topic detail pages.
- Build speaker directory and speaker profiles.
- Build series directory and series detail pages.
- Build content detail page.

### Step 4 — Review Workflow

- Build suggested link form.
- Build review queue.
- Add content statuses.
- Add reviewer notes.
- Add approve/reject actions.

### Step 5 — Metadata Import

- Add URL metadata fetcher.
- Add YouTube support.
- Add Vimeo support if feasible.
- Allow manual fallback.

### Step 6 — Polish and Beta

- Seed initial content.
- Test search quality.
- Test mobile usability.
- Review governance labels.
- Conduct private beta.
- Gather feedback.

---

## 29. Out-of-Scope Decisions for MVP

The following decisions should be intentionally delayed:

- Native video hosting.
- Creator monetization.
- Public creator portals.
- Comments and public discussion.
- Advanced AI Islamic assistant.
- Mobile applications.
- Paid subscription model.
- Complex recommendation algorithms.
- Full multilingual expansion.
- Formal fatwa workflows.

Delaying these protects the platform from complexity, governance risk, and misaligned incentives.

---

## 30. Final Product Direction

Maktabah should begin as a curated Islamic knowledge discovery platform, not a social media platform and not a video-hosting competitor.

The most valuable early asset is the structured metadata layer: topics, speakers, series, levels, content types, source attribution, and review status. This metadata turns scattered Islamic content into an organized knowledge library.

The platform should grow only after proving that users value clean discovery, trusted organization, and structured learning pathways.

The central question for the MVP is:

> Can a Muslim find relevant, reliable Islamic knowledge in less than 30 seconds without being pulled into algorithmic distraction?

If the answer is yes, Maktabah has a strong foundation for long-term value.

---

## 31. Appendix — Initial Requirement Checklist

### Public Experience

- [ ] Home page.
- [ ] Search bar.
- [ ] Search results page.
- [ ] Filters.
- [ ] Topic directory.
- [ ] Topic detail page.
- [ ] Speaker directory.
- [ ] Speaker profile page.
- [ ] Series directory.
- [ ] Series detail page.
- [ ] Content detail page.
- [ ] Source attribution.
- [ ] Suggest-a-link form.

### Admin Experience

- [ ] Admin login.
- [ ] Role-based permissions.
- [ ] Content list.
- [ ] Add content.
- [ ] Edit content.
- [ ] Publish/unpublish content.
- [ ] Review queue.
- [ ] Suggested link management.
- [ ] Topic manager.
- [ ] Speaker manager.
- [ ] Institution manager.
- [ ] Series manager.
- [ ] Internal notes.

### Governance

- [ ] Content policy drafted.
- [ ] Review statuses defined.
- [ ] Public source labels defined.
- [ ] Removal request process defined.
- [ ] Sensitive content escalation defined.
- [ ] AI usage boundaries defined.

### Technical

- [ ] Database schema.
- [ ] Auth system.
- [ ] Public routes.
- [ ] Admin routes.
- [ ] Search implementation.
- [ ] Metadata import service.
- [ ] Responsive UI.
- [ ] Basic analytics.
- [ ] Deployment pipeline.

