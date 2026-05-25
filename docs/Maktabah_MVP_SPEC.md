# Maktabah MVP Specification

**Product Name:** Maktabah  
**Document Type:** MVP Specification  
**Version:** 1.0  
**Status:** Draft for Build Planning  
**Primary Purpose:** Define the minimum viable product for a curated Islamic knowledge discovery platform that consolidates high-quality external Islamic video links into one searchable, organized, and distraction-reduced experience.

---

## 1. Executive Summary

Maktabah is a curated Islamic knowledge discovery platform for Muslims seeking reliable Islamic lectures, khutbahs, series, reminders, Q&A clips, and educational content without relying on engagement-driven platforms such as YouTube as the primary discovery layer.

The MVP will not host original videos. Instead, it will aggregate and organize external links from sources such as YouTube, Vimeo, institutional websites, and other approved platforms. The first version focuses on search, topic browsing, speaker browsing, series organization, and a simple admin workflow for adding and reviewing content.

The MVP must prove one core hypothesis:

> A Muslim user can find relevant Islamic knowledge by topic, scholar/speaker, series, or learning level faster and with less distraction than searching on YouTube directly.

The product should feel clean, trustworthy, intentional, and Islamically responsible. It should avoid becoming another social media platform, debate forum, or algorithmic content feed.

---

## 2. MVP Goal

The goal of the MVP is to launch a usable, curated Islamic content library where users can:

1. Search for Islamic content by topic, title, speaker, or keyword.
2. Browse Islamic topics and categories.
3. Browse scholar/speaker profiles.
4. Browse structured series.
5. View content details and watch embedded or linked videos.
6. Suggest content links for review.
7. Allow admins to add, tag, review, publish, and manage content.

The MVP is successful if users can reliably discover meaningful Islamic content without being pulled into platform distractions, irrelevant recommendations, or low-quality search results.

---

## 3. Product Positioning

### 3.1 Product Definition

Maktabah is a curated Islamic knowledge library and discovery platform.

It is not intended to be:

- A replacement for scholars.
- A fatwa platform.
- A social media network.
- A debate forum.
- A content-hosting platform in the first version.
- A public upload platform in the first version.
- A YouTube clone.

### 3.2 MVP Tagline

> Find Islamic knowledge without the algorithm.

### 3.3 Core Value Proposition

For Muslims seeking Islamic knowledge, Maktabah provides a curated, searchable, topic-based library of Islamic video content from external sources, organized by topic, speaker, level, and series so users can learn with clarity and reduced distraction.

---

## 4. Guiding Principles

The MVP must be governed by the following principles:

### 4.1 Amanah First

Islamic content must be handled with responsibility. The platform should not casually elevate speakers, issue religious judgments, or create confusion around authority.

### 4.2 Curation Over Virality

The platform should prioritize usefulness, clarity, and reliability over engagement metrics, trending content, or attention-maximizing feeds.

### 4.3 Discovery, Not Distraction

The experience should help users find and consume beneficial knowledge without endless scrolling, autoplay traps, comments, or unrelated recommendations.

### 4.4 Lean but Durable

The MVP should be simple enough to build quickly but structured so it can grow into a larger Islamic knowledge infrastructure platform.

### 4.5 Human Review Before Publication

AI may assist with metadata, tagging, and summaries, but human review is required before content is published.

---

## 5. MVP Scope

## 5.1 In Scope

The MVP includes:

- Public homepage.
- Global search.
- Topic directory.
- Topic detail pages.
- Speaker directory.
- Speaker profile pages.
- Series directory.
- Series detail pages.
- Content detail pages.
- Embedded video or external watch link.
- Basic content suggestion form.
- Admin dashboard.
- Admin content creation/editing.
- Admin speaker management.
- Admin topic/tag management.
- Admin series management.
- Admin review and publishing workflow.
- Basic moderation statuses.
- Basic analytics for content views and searches.

## 5.2 Out of Scope for MVP

The MVP does not include:

- Native video hosting.
- Public creator uploads.
- Public comments.
- Likes/dislikes.
- Public user profiles.
- Social feeds.
- Direct messaging.
- Livestreaming.
- Paid subscriptions.
- Donations.
- Scholar verification workflow beyond admin-managed labels.
- AI fatwa functionality.
- AI religious answering.
- Mobile app.
- Offline downloads.
- Complex recommendation engine.
- Multi-tenant institution dashboards.
- Full LMS/course completion certificates.

---

## 6. Target Users

## 6.1 Primary User: Everyday Muslim Learner

### Description

A Muslim who wants to learn more about Islam but feels overwhelmed by scattered content and algorithm-driven platforms.

### Needs

- Find reliable Islamic content quickly.
- Search by topic.
- Avoid distractions.
- Understand what level a video is intended for.
- Find complete lecture series.
- Discover speakers and institutions.

### MVP Success Moment

The user searches for a topic such as “khushu in salah” and quickly finds a relevant lecture, series, or reminder from a curated source.

---

## 6.2 Secondary User: Serious Student / Structured Learner

### Description

A Muslim who wants to study Islam in a more organized way and follow structured series rather than random clips.

### Needs

- Browse by subject.
- Find ordered lecture series.
- Identify beginner/intermediate/advanced material.
- Follow reliable speakers and institutions.
- Avoid disconnected short clips.

### MVP Success Moment

The user finds a complete seerah, aqeedah, tafsir, or fiqh series organized in order.

---

## 6.3 Secondary User: Parent / Family Leader

### Description

A Muslim parent looking for beneficial Islamic content for themselves, their spouse, or their children.

### Needs

- Find family-friendly content.
- Search for parenting, marriage, youth, and children’s Islamic learning.
- Trust that content has been reviewed before appearing on the platform.

### MVP Success Moment

The user finds curated content on raising Muslim children or teaching salah to kids without browsing random YouTube results.

---

## 6.4 Admin / Curator

### Description

A trusted operator responsible for adding, reviewing, categorizing, and publishing content.

### Needs

- Add external video links quickly.
- Pull metadata when possible.
- Assign topics, tags, speakers, and series.
- Review suggested submissions.
- Publish or reject content.
- Flag sensitive content.

### MVP Success Moment

The admin can add a YouTube link, review metadata, assign categories, and publish it within a few minutes.

---

## 7. Core MVP User Journeys

## 7.1 Search for a Topic

### Flow

1. User lands on homepage.
2. User enters search query.
3. System returns relevant content results.
4. User filters by topic, speaker, level, type, language, or duration.
5. User opens a content detail page.
6. User watches embedded video or opens source link.

### Acceptance Criteria

- User can search from homepage.
- Search results return content matching title, description, tags, speaker, and topic.
- Results display useful metadata.
- User can filter results.
- User can open a detail page.
- User can watch or navigate to the source.

---

## 7.2 Browse by Topic

### Flow

1. User selects “Browse Topics.”
2. User sees a categorized topic directory.
3. User selects a topic.
4. User sees related content, series, speakers, and subtopics.
5. User opens content or series.

### Acceptance Criteria

- Topic directory is visible from main navigation.
- Topics are grouped under clear Islamic categories.
- Topic pages show relevant content.
- Topic pages may show related topics.

---

## 7.3 Browse by Speaker

### Flow

1. User selects “Speakers.”
2. User searches or browses speaker list.
3. User opens speaker profile.
4. User sees bio, affiliations, official links, topics, and content.
5. User selects content to watch.

### Acceptance Criteria

- Speaker directory is accessible.
- Speaker profile includes name, bio, labels, links, and content list.
- Speaker content can be filtered or sorted.

---

## 7.4 Browse a Series

### Flow

1. User selects “Series.”
2. User sees curated series cards.
3. User opens a series detail page.
4. User sees ordered lessons.
5. User opens an episode.

### Acceptance Criteria

- Series directory exists.
- Series pages show title, description, speaker, topic, level, and ordered content.
- Episode order is clear.
- User can navigate between episodes.

---

## 7.5 Suggest a Link

### Flow

1. User selects “Suggest Content.”
2. User submits a URL and optional notes.
3. System saves suggestion with pending status.
4. Admin reviews suggestion.
5. Admin approves, rejects, or requests further review.

### Acceptance Criteria

- Suggestion form accepts a URL.
- Optional fields include speaker, topic, notes, and submitter email.
- Suggested content is not published automatically.
- Admin can review suggestions.

---

## 7.6 Admin Adds Content

### Flow

1. Admin logs in.
2. Admin opens content manager.
3. Admin enters external URL.
4. System fetches metadata where available.
5. Admin edits title, description, speaker, topic, tags, language, level, and type.
6. Admin assigns content to a series if applicable.
7. Admin sets review status.
8. Admin publishes content.

### Acceptance Criteria

- Admin can create content manually.
- Admin can edit all metadata.
- Admin can assign speaker, topic, tags, type, and level.
- Content remains unpublished until explicitly published.
- Published content appears on public pages.

---

## 8. MVP Information Architecture

## 8.1 Public Navigation

Primary navigation should include:

- Home
- Topics
- Speakers
- Series
- Suggest Content

Optional footer links:

- About
- Content Policy
- Contact
- Terms
- Privacy

---

## 8.2 Admin Navigation

Admin navigation should include:

- Dashboard
- Content
- Suggestions
- Speakers
- Topics
- Tags
- Series
- Review Queue
- Analytics
- Settings

---

## 9. MVP Screens

## 9.1 Public Homepage

### Purpose

Introduce the platform and provide immediate search access.

### Key Elements

- Logo/name: Maktabah.
- Tagline: “Find Islamic knowledge without the algorithm.”
- Large search bar.
- Suggested search examples.
- Featured topics.
- Featured series.
- Recently added content.
- Beginner learning section.

### Requirements

- Search must be prominent above the fold.
- Homepage should feel calm, trustworthy, and uncluttered.
- No infinite feed.
- No autoplay.

---

## 9.2 Search Results Page

### Purpose

Display relevant content matching user query.

### Key Elements

- Search bar with query retained.
- Result count.
- Filter sidebar or filter chips.
- Sort options.
- Content result cards.
- Empty state.

### Filters

- Topic.
- Speaker.
- Content type.
- Level.
- Language.
- Duration.
- Source platform.

### Sort Options

- Most relevant.
- Recently added.
- Shortest duration.
- Longest duration.

### Result Card Fields

- Thumbnail.
- Title.
- Speaker.
- Topic tags.
- Level.
- Content type.
- Duration.
- Source platform.
- Short description.

---

## 9.3 Topic Directory Page

### Purpose

Allow users to browse Islamic knowledge by subject.

### Key Elements

- Category groups.
- Topic cards.
- Topic descriptions.
- Featured topics.

### Initial Category Groups

- Foundations.
- Qur’an & Tafsir.
- Hadith & Sunnah.
- Worship.
- Tazkiyah & Character.
- Family & Marriage.
- Youth & Parenting.
- Finance & Work.
- Muslim Identity.
- Seerah & History.
- Advanced Studies.

---

## 9.4 Topic Detail Page

### Purpose

Show all curated content for a specific topic.

### Key Elements

- Topic title.
- Topic description.
- Related topics.
- Featured series.
- Content list.
- Speakers associated with topic.
- Filters and sorting.

---

## 9.5 Speaker Directory Page

### Purpose

Allow users to browse speakers, scholars, institutions, and du‘at.

### Key Elements

- Search speakers.
- Speaker cards.
- Filter by language, institution, topic, label, or region if available.

### Speaker Card Fields

- Name.
- Short bio or role.
- Primary topics.
- Content count.
- Label/status.

---

## 9.6 Speaker Profile Page

### Purpose

Provide a central page for a speaker’s curated content.

### Key Elements

- Name.
- Bio.
- Institution or affiliation.
- Official links.
- Labels.
- Topics covered.
- Content list.
- Series list.

### Important Note

Speaker labels must be descriptive and transparent. Avoid theological endorsement language unless supported by a formal review process.

Recommended labels:

- Official channel.
- Institution verified.
- Manually reviewed.
- Community suggested.
- Pending review.

---

## 9.7 Series Directory Page

### Purpose

Help users find structured Islamic learning series.

### Key Elements

- Series cards.
- Topic filters.
- Speaker filters.
- Level filters.
- Language filters.

### Series Card Fields

- Title.
- Speaker.
- Topic.
- Level.
- Number of episodes.
- Estimated total duration.
- Description.

---

## 9.8 Series Detail Page

### Purpose

Display an ordered sequence of content.

### Key Elements

- Series title.
- Description.
- Speaker.
- Topic.
- Level.
- Language.
- Total episodes.
- Ordered lesson list.

### Lesson Row Fields

- Episode number.
- Title.
- Duration.
- Status/availability.

---

## 9.9 Content Detail Page

### Purpose

Allow the user to understand and watch a specific content item.

### Key Elements

- Title.
- Embedded video player or source link.
- Speaker.
- Description.
- Duration.
- Source platform.
- Original source link.
- Topics.
- Tags.
- Level.
- Content type.
- Series association if applicable.
- Related content.

### Requirements

- Show source attribution clearly.
- Do not obscure original creator/source.
- If embedding is unavailable, provide an outbound source link.

---

## 9.10 Suggest Content Page

### Purpose

Allow users to recommend useful Islamic content for review.

### Fields

Required:

- URL.

Optional:

- Suggested title.
- Speaker.
- Topic.
- Notes.
- Submitter name.
- Submitter email.

### Requirements

- Submission must go to review queue.
- User should see a confirmation message.
- Content should not publish automatically.

---

## 9.11 Admin Dashboard

### Purpose

Provide operational overview for curators.

### Key Metrics

- Total published content.
- Content pending review.
- Suggested links pending review.
- Recently added content.
- Recently published content.
- Top searched terms.
- Top viewed content.

---

## 9.12 Admin Content Manager

### Purpose

Allow admins to manage all content items.

### Key Features

- List content.
- Search content.
- Filter by status, topic, speaker, type, language, and source.
- Create content.
- Edit content.
- Publish/unpublish content.
- Flag content.
- Delete or archive content.

---

## 9.13 Admin Content Editor

### Purpose

Create or edit a content item.

### Fields

Required:

- Title.
- Source URL.
- Source platform.
- Speaker.
- Primary topic.
- Language.
- Content type.
- Review status.
- Publication status.

Optional:

- Embed URL.
- Thumbnail URL.
- Duration.
- Description.
- Tags.
- Level.
- Institution.
- Series.
- Episode number.
- Notes.
- Internal review comments.

---

## 10. Functional Requirements

## 10.1 Search

### Requirements

- Users can search from homepage and search results page.
- Search should match title, description, speaker, topics, tags, series, and institution.
- Search results should be filterable.
- Empty states should suggest browsing topics or trying different terms.

### Acceptance Criteria

- Searching “salah” returns content tagged with salah, prayer, khushu, or related worship topics.
- Searching a speaker name returns that speaker’s content.
- Searching a series title returns relevant series or episodes.

---

## 10.2 Filtering

### Requirements

Users can filter content by:

- Topic.
- Speaker.
- Series.
- Level.
- Language.
- Content type.
- Duration.
- Source platform.

---

## 10.3 Content Playback / Viewing

### Requirements

- If source allows embedding, show embedded player.
- If embedding fails or is unavailable, show a clear outbound link.
- Show source attribution.
- Do not rehost video files.

---

## 10.4 Topic Management

### Requirements

- Admins can create, edit, and deactivate topics.
- Topics can have parent categories.
- Topics can have descriptions.
- Content can be assigned to one primary topic and multiple secondary topics/tags.

---

## 10.5 Speaker Management

### Requirements

- Admins can create and edit speaker profiles.
- Speakers can have official links and affiliations.
- Speakers can have labels/statuses.
- Content can be assigned to a speaker.

---

## 10.6 Series Management

### Requirements

- Admins can create and edit series.
- Series can contain ordered content items.
- Content can belong to one series in MVP.
- Series must have a level and topic.

---

## 10.7 Content Review Workflow

### Statuses

Content review statuses:

- Imported.
- Needs review.
- Reviewed.
- Published.
- Flagged.
- Rejected.
- Archived.

### Requirements

- New user suggestions default to Needs Review.
- New admin-added content can be saved as draft or published.
- Public pages only show Published content.
- Flagged content should not be prominently surfaced.

---

## 10.8 Link Suggestion Workflow

### Requirements

- Users can submit links.
- Admins can view suggested links.
- Admins can convert a suggestion into a content item.
- Admins can reject or archive suggestions.

---

## 10.9 Basic Analytics

### Requirements

Track:

- Search queries.
- Content page views.
- Outbound link clicks.
- Topic page views.
- Speaker page views.
- Suggestion submissions.

### Purpose

Analytics should inform curation priorities, not manipulate user behavior.

---

## 11. Non-Functional Requirements

## 11.1 Performance

- Homepage should load quickly.
- Search results should return within acceptable web app response time.
- Images should be optimized.
- External embeds should not block entire page load.

## 11.2 Accessibility

- Site should support keyboard navigation.
- Text contrast should be readable.
- Buttons and links should have accessible labels.
- Forms should have proper labels and validation messages.

## 11.3 Security

- Admin routes require authentication.
- Public forms require spam protection.
- User-submitted URLs must be sanitized and validated.
- Admin inputs should protect against injection attacks.
- Role-based access should protect admin functions.

## 11.4 Privacy

- Collect minimal user data.
- Suggestion form submitter email should be optional.
- Do not track more than needed for product improvement.
- Provide privacy policy before public launch.

## 11.5 Reliability

- Broken external links should be detectable.
- Content should degrade gracefully when embeds fail.
- Admins should be able to update source URLs.

## 11.6 Maintainability

- Data model should support future transcripts, accounts, playlists, and native uploads.
- Topic taxonomy should be editable by admins.
- Codebase should separate public content experience from admin workflows.

---

## 12. Suggested Data Model

## 12.1 ContentItem

Fields:

- id.
- title.
- slug.
- description.
- source_url.
- embed_url.
- source_platform.
- thumbnail_url.
- duration_seconds.
- language.
- content_type.
- level.
- primary_topic_id.
- speaker_id.
- institution_id.
- series_id.
- episode_number.
- review_status.
- publication_status.
- published_at.
- created_at.
- updated_at.
- created_by.
- reviewed_by.
- internal_notes.

---

## 12.2 Topic

Fields:

- id.
- name.
- slug.
- description.
- parent_topic_id.
- category_group.
- sort_order.
- is_active.
- created_at.
- updated_at.

---

## 12.3 Tag

Fields:

- id.
- name.
- slug.
- description.
- is_active.

---

## 12.4 ContentTag

Fields:

- content_item_id.
- tag_id.

---

## 12.5 Speaker

Fields:

- id.
- name.
- slug.
- bio.
- primary_language.
- affiliation.
- official_website_url.
- official_youtube_url.
- official_social_links.
- status_label.
- internal_notes.
- is_active.
- created_at.
- updated_at.

---

## 12.6 Institution

Fields:

- id.
- name.
- slug.
- description.
- website_url.
- official_channel_url.
- country_or_region.
- status_label.
- is_active.

---

## 12.7 Series

Fields:

- id.
- title.
- slug.
- description.
- speaker_id.
- primary_topic_id.
- language.
- level.
- total_episodes.
- estimated_total_duration_seconds.
- is_active.
- created_at.
- updated_at.

---

## 12.8 ContentSuggestion

Fields:

- id.
- url.
- suggested_title.
- suggested_speaker.
- suggested_topic.
- notes.
- submitter_name.
- submitter_email.
- status.
- reviewed_by.
- reviewed_at.
- admin_notes.
- created_at.

---

## 12.9 SearchEvent

Fields:

- id.
- query.
- filters_applied.
- result_count.
- created_at.

---

## 12.10 ContentViewEvent

Fields:

- id.
- content_item_id.
- event_type.
- created_at.

---

## 13. Initial Taxonomy

## 13.1 Foundations

- Islam Basics.
- Iman.
- Tawheed.
- Aqeedah.
- Shahadah.
- Introduction to Worship.

## 13.2 Qur’an & Tafsir

- Qur’an Recitation.
- Tafsir.
- Surah Reflections.
- Qur’an Memorization.
- Qur’an Study Methods.

## 13.3 Hadith & Sunnah

- Hadith Explanation.
- Sunnah.
- Forty Hadith.
- Riyad as-Salihin.
- Hadith Sciences.

## 13.4 Worship

- Salah.
- Wudu.
- Fasting.
- Zakah.
- Hajj.
- Umrah.
- Dua.
- Dhikr.

## 13.5 Tazkiyah & Character

- Purification of the Heart.
- Sincerity.
- Tawbah.
- Patience.
- Gratitude.
- Trust in Allah.
- Good Character.

## 13.6 Family & Marriage

- Marriage.
- Spousal Rights.
- Parenting.
- Children.
- Divorce.
- Family Leadership.

## 13.7 Youth & Identity

- Muslim Youth.
- Identity.
- Peer Pressure.
- Social Media.
- School and University Life.

## 13.8 Finance & Work

- Riba.
- Halal Income.
- Business Ethics.
- Debt.
- Investing.
- Zakah on Wealth.
- Contracts.

## 13.9 Dawah & Community

- Dawah.
- Masjid Life.
- Community Leadership.
- Converts.
- Interfaith Discussions.

## 13.10 Seerah & History

- Seerah.
- Prophets.
- Companions.
- Islamic Civilization.
- Lessons from History.

## 13.11 Advanced Studies

- Fiqh.
- Usul al-Fiqh.
- Arabic.
- Tafsir Sciences.
- Hadith Sciences.
- Islamic Legal Theory.

---

## 14. Content Types

Allowed MVP content types:

- Lecture.
- Khutbah.
- Reminder.
- Course Lesson.
- Q&A.
- Panel Discussion.
- Podcast.
- Children’s Content.
- Short Clip.
- Series Episode.

---

## 15. Learning Levels

Allowed MVP levels:

- Beginner.
- Intermediate.
- Advanced.
- General Audience.
- Children.
- Youth.

---

## 16. Source Platforms

Supported MVP source platforms:

- YouTube.
- Vimeo.
- Institution website.
- Podcast/video platform link.
- Other approved external URL.

For MVP, YouTube and Vimeo should be prioritized because metadata and embeds are easier to support.

---

## 17. Roles and Permissions

## 17.1 Public User

Can:

- Search.
- Browse.
- View published content.
- Suggest links.

Cannot:

- Publish content.
- Edit content.
- Comment publicly.
- Upload videos.

---

## 17.2 Admin

Can:

- Manage content.
- Manage topics.
- Manage speakers.
- Manage series.
- Review suggestions.
- Publish/unpublish content.
- View analytics.

---

## 17.3 Future Role: Reviewer

Not required for MVP but should be considered later.

Can:

- Review content.
- Add notes.
- Recommend approval/rejection.

Cannot:

- Change platform settings.
- Manage users.

---

## 18. Governance Requirements

## 18.1 Content Policy Requirements

The MVP must include an internal content policy before public launch.

Policy should cover:

- What content is acceptable.
- What content is not acceptable.
- How speakers are labeled.
- How flagged content is handled.
- How user suggestions are reviewed.
- How disputed or sensitive content is handled.
- How source attribution is handled.

---

## 18.2 Prohibited MVP Content Categories

The platform should avoid publishing:

- Explicit sectarian attacks.
- Debate bait.
- Takfir content.
- Unverified fatwa clips presented without context.
- Political agitation unrelated to Islamic learning goals.
- Content attacking named scholars or communities.
- Content with unclear source or attribution.
- Edited clips that materially change meaning.

---

## 18.3 Required Disclaimers

The platform should include a statement such as:

> Maktabah is a curated discovery library for Islamic educational content. It does not issue fatwas and is not a replacement for qualified scholars. Users should consult qualified people of knowledge for personal religious rulings.

---

## 19. MVP Success Metrics

## 19.1 Product Metrics

- Number of published content items.
- Number of searchable topics.
- Number of speaker profiles.
- Number of curated series.
- Search-to-content-click rate.
- Top searched topics.
- Zero-result searches.
- Content suggestion submissions.

---

## 19.2 User Value Metrics

- Users can find relevant content in under 30 seconds.
- Users use topic and series browsing.
- Users return to search again.
- Users submit useful content suggestions.

---

## 19.3 Quality Metrics

- Percentage of content reviewed before publication.
- Number of flagged content items.
- Number of broken links.
- Number of rejected suggestions.
- Number of metadata corrections needed.

---

## 20. MVP Build Phases

## 20.1 Phase 0: Foundation

Deliverables:

- Confirm product name.
- Define content policy.
- Define taxonomy.
- Define initial source list.
- Create data model.
- Create design direction.

---

## 20.2 Phase 1: Public Discovery Experience

Deliverables:

- Homepage.
- Search results.
- Topic directory.
- Topic detail.
- Speaker directory.
- Speaker profile.
- Series directory.
- Series detail.
- Content detail.

---

## 20.3 Phase 2: Admin Curation System

Deliverables:

- Admin authentication.
- Admin dashboard.
- Content manager.
- Content editor.
- Topic manager.
- Speaker manager.
- Series manager.
- Suggestion review queue.

---

## 20.4 Phase 3: Metadata and Search Enhancements

Deliverables:

- External metadata fetch for YouTube/Vimeo where possible.
- Improved tagging workflow.
- Search filters.
- Basic analytics.
- Broken link detection if feasible.

---

## 20.5 Phase 4: Seed Content and Launch Readiness

Deliverables:

- Seed initial content library.
- Review metadata quality.
- Test search quality.
- Test admin workflows.
- Prepare public content policy.
- Launch private beta.

---

## 21. Seed Content Strategy

The MVP should launch with a focused, high-quality content set rather than a large, messy library.

Recommended initial seed target:

- 100 to 300 content items.
- 20 to 40 topics.
- 20 to 50 speakers/institutions.
- 10 to 25 structured series.

Priority content areas:

- Salah.
- Tawheed/Aqeedah basics.
- Seerah.
- Qur’an/Tafsir basics.
- Tazkiyah.
- Marriage and family.
- Parenting.
- Islamic finance basics.
- Youth identity.
- Dua and dhikr.

---

## 22. Design Requirements

## 22.1 Visual Tone

The product should feel:

- Calm.
- Trustworthy.
- Clean.
- Respectful.
- Modern.
- Focused.
- Non-addictive.

## 22.2 UX Principles

- Search-first.
- No infinite scroll by default.
- No autoplay.
- No comments in MVP.
- Clear source attribution.
- Clear topic structure.
- Minimal visual noise.

## 22.3 Suggested UI Sections

- Hero search area.
- Topic cards.
- Series cards.
- Speaker cards.
- Content cards.
- Review status chips for admin.
- Filter chips.
- Empty states.

---

## 23. Technical Considerations

## 23.1 Recommended Stack Direction

The MVP can be built with a modern full-stack web framework.

Possible stack:

- Frontend: Next.js.
- Backend: Next.js API routes or server actions.
- Database: PostgreSQL/Supabase.
- Auth: Supabase Auth, Clerk, or Auth.js.
- Search: PostgreSQL full-text search initially; Algolia/Meilisearch later if needed.
- Hosting: Vercel.
- Storage: Not required for video MVP; optional image caching later.

## 23.2 Search Strategy

Start with database-backed search:

- Title.
- Description.
- Speaker name.
- Topic names.
- Tags.
- Series title.

Future improvement:

- Transcript search.
- Semantic search.
- AI-assisted discovery.

---

## 24. AI Usage in MVP

AI may be used internally to assist admins with:

- Suggested tags.
- Suggested summaries.
- Suggested content type.
- Suggested level.
- Suggested related topics.

AI must not be used in MVP to:

- Issue fatwas.
- Answer religious questions directly.
- Replace scholarly judgment.
- Publish content without review.

---

## 25. Acceptance Criteria Summary

The MVP is acceptable when:

1. Public users can search and browse published Islamic content.
2. Users can browse topics, speakers, and series.
3. Users can view content detail pages with source attribution.
4. Users can suggest external content links.
5. Admins can add and manage content.
6. Admins can manage topics, speakers, tags, and series.
7. Admins can review suggestions before publication.
8. Only published content appears publicly.
9. Basic analytics are captured.
10. The platform avoids public comments, uploads, and social-feed mechanics.
11. Content policy and disclaimer are available before launch.

---

## 26. MVP Launch Checklist

## 26.1 Product

- [ ] Product name confirmed.
- [ ] Tagline confirmed.
- [ ] MVP scope approved.
- [ ] Out-of-scope list approved.
- [ ] Initial taxonomy approved.
- [ ] Content policy drafted.
- [ ] Disclaimer drafted.

## 26.2 Design

- [ ] Homepage design complete.
- [ ] Search results design complete.
- [ ] Topic page design complete.
- [ ] Speaker page design complete.
- [ ] Series page design complete.
- [ ] Content detail page design complete.
- [ ] Admin dashboard design complete.
- [ ] Admin editor design complete.

## 26.3 Engineering

- [ ] Database schema implemented.
- [ ] Public routes implemented.
- [ ] Search implemented.
- [ ] Filters implemented.
- [ ] Admin authentication implemented.
- [ ] Admin CRUD implemented.
- [ ] Suggestion workflow implemented.
- [ ] Analytics implemented.
- [ ] Source URL validation implemented.

## 26.4 Content

- [ ] Initial topics created.
- [ ] Initial speaker profiles created.
- [ ] Initial series created.
- [ ] Initial content imported.
- [ ] Metadata reviewed.
- [ ] Broken links checked.
- [ ] Sensitive content reviewed.

## 26.5 Launch

- [ ] Private beta users identified.
- [ ] Feedback process defined.
- [ ] Error monitoring enabled.
- [ ] Analytics reviewed.
- [ ] Privacy policy published.
- [ ] Terms published.
- [ ] Content policy published.

---

## 27. Future Enhancements After MVP

Potential post-MVP features:

- User accounts.
- Save/bookmark content.
- Watch history.
- Progress tracking.
- Personal playlists.
- Learning paths.
- Transcript ingestion.
- Search inside videos.
- AI-generated study notes with citations.
- Institution portals.
- Reviewer role.
- Mobile app.
- Native hosting with permissions.
- Multilingual content expansion.
- Children’s mode.
- Family learning dashboard.
- Scholar/reviewer governance board.

---

## 28. Key Product Decisions

The following decisions define the MVP:

1. Maktabah begins as a curated discovery layer, not a hosting platform.
2. Public uploads are excluded from MVP.
3. Human review is required before publication.
4. Search, topics, speakers, and series are the core product pillars.
5. No comments, likes, or social feeds in MVP.
6. Content authority must be handled carefully through transparent labels.
7. AI is allowed only as an internal admin assistant in MVP.
8. The platform must prioritize amanah over growth mechanics.

---

## 29. Open Questions

These questions should be resolved before or during MVP planning:

1. What is the final product name?
2. Who will be the initial content reviewers?
3. What standards determine whether content is approved?
4. Which scholars, speakers, and institutions are in the initial seed list?
5. Should MVP include user accounts or remain fully public?
6. Should content be embedded or should users be sent to original platforms?
7. What languages are supported at launch?
8. How broad should the first taxonomy be?
9. What is the process for handling flagged content?
10. What is the long-term governance model?

---

## 30. Final MVP Statement

The Maktabah MVP should launch as a focused, curated Islamic knowledge discovery platform that helps Muslims find reliable lectures, khutbahs, series, and reminders by topic, speaker, and learning level.

The first version should prove the usefulness of organized discovery before expanding into accounts, learning paths, transcripts, AI-assisted study, or native publishing.

The platform should be simple, trustworthy, and governed with amanah from the beginning.

