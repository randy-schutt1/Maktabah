**Maktabah**

Islamic Knowledge Discovery Platform

*Brainstorming & Product Concept Document*

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<thead>
<tr class="header">
<th><p><strong>Core Promise</strong></p>
<p>Find reliable Islamic knowledge by topic, scholar, level, and format
— without being dragged into the algorithm.</p></th>
</tr>
</thead>
<tbody>
</tbody>
</table>

Prepared as a working document for product strategy, MVP planning, and
future roadmap development.

# 1. Executive Summary

Maktabah is envisioned as a curated Islamic knowledge discovery
platform. In its first iteration, it will consolidate external Islamic
video and audio content from platforms such as YouTube and Vimeo into a
searchable, topic-based library. The goal is not to replace scholars,
host all media, or become another social platform. The goal is to help
Muslims find reliable Islamic knowledge quickly, cleanly, and without
algorithmic distraction.

The MVP should focus on discovery, curation, taxonomy, and trust. Users
should be able to search by topic, scholar or speaker, series, language,
level, and content type. Admins should be able to add external links,
enrich metadata, tag content, create series, and publish reviewed
resources.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<thead>
<tr class="header">
<th><p><strong>Strategic Framing</strong></p>
<p>Do not build “Muslim YouTube” first. Build the trusted discovery
layer for Islamic learning.</p></th>
</tr>
</thead>
<tbody>
</tbody>
</table>

# 2. Problem Statement

Islamic knowledge online is abundant but fragmented. Sincere Muslims
looking for beneficial material often face scattered links, poor search
results, algorithmic distractions, shorts, irrelevant recommendations,
ads, mixed speaker credibility, and a lack of structured learning
pathways.

| **Problem**                   | **User Impact**                                                                                                | **Product Opportunity**                                                                       |
|-------------------------------|----------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------|
| Discovery is fragmented       | Users jump between YouTube, Vimeo, institute websites, masjid archives, and podcasts.                          | Create one searchable index for Islamic content.                                              |
| Search is shallow             | Generic platforms optimize for engagement, not Islamic learning intent.                                        | Build Islamic-specific search filters, topics, levels, and series structure.                  |
| Trust is unclear              | Users may not know who is qualified, what institution produced the content, or what level the material serves. | Add speaker profiles, institutional source labels, review statuses, and transparent metadata. |
| Learning pathways are missing | Users get random videos instead of guided progression.                                                         | Organize content into beginner paths, structured series, and related topics.                  |

# 3. Product Vision

Maktabah should become a clean, trustworthy library for Islamic
knowledge. It should help users move from curiosity to clarity, from
scattered searching to structured learning, and from passive consumption
to disciplined beneficial study.

- A curated library, not an entertainment feed.

- A discovery and learning-pathway system, not a fatwa engine.

- A metadata and taxonomy asset, not merely a collection of embedded
  videos.

- A platform that can later support institutions and scholars without
  compromising governance.

# 4. Target Users

| **User Type**          | **Need**                                         | **Example Use Case**                                            |
|------------------------|--------------------------------------------------|-----------------------------------------------------------------|
| General Muslim learner | Find clear Islamic reminders and explanations.   | Search “khushu in salah” and find beginner-friendly lectures.   |
| New Muslim             | Follow foundational learning paths.              | Start a “Basics of Islam” pathway.                              |
| Parent                 | Find family and child-friendly Islamic material. | Browse parenting, children, and household topics.               |
| Student of knowledge   | Find structured series and advanced topics.      | Browse usul al-fiqh, Arabic, hadith sciences, or tafsir series. |
| Masjid or institution  | Organize and share beneficial content.           | Submit official khutbahs or class recordings for review.        |

# 5. MVP Scope

The first version should be intentionally lean. The product should index
and organize external links rather than host native video. This avoids
heavy infrastructure, moderation, storage costs, and copyright
complexity while validating the core value proposition.

## Included in MVP

- Home page with search and core topic browsing.

- Topic directory with parent categories and subtopics.

- Speaker/scholar directory with basic profiles and source links.

- Series directory with ordered lessons.

- Content detail pages with embedded or outbound video links.

- Admin dashboard to add, tag, review, and publish content.

- Suggest-a-link form routed to admin review.

## Excluded from MVP

- Native video uploads.

- Public creator accounts.

- Comments, likes, reactions, and debate threads.

- Open public publishing without review.

- AI fatwa generation or unsupervised religious answers.

- Complex recommendation algorithms.

# 6. Core Feature Set

| **Feature**           | **Description**                                                  | **Priority** |
|-----------------------|------------------------------------------------------------------|--------------|
| Search                | Search title, speaker, topic, tags, language, level, and format. | High         |
| Topic Directory       | Browse Islamic subjects through a clear taxonomy.                | High         |
| Speaker Profiles      | View content by scholar, speaker, institution, or channel.       | High         |
| Series Pages          | Organize multi-part lessons in the intended order.               | High         |
| Content Detail Page   | Show video, metadata, related topics, and source attribution.    | High         |
| Admin Content Manager | Add links, enrich metadata, assign tags, approve content.        | High         |
| Suggest a Link        | Allow users to recommend content for admin review.               | Medium       |
| Bookmarks / Saves     | Allow users to save content if accounts are enabled.             | Medium       |

# 7. Suggested Information Architecture

## Primary Navigation

- Home

- Topics

- Speakers

- Series

- Learning Paths

- Suggest Content

## Initial Topic Taxonomy

| **Category**     | **Example Topics**                                                                          |
|------------------|---------------------------------------------------------------------------------------------|
| Foundations      | Aqeedah, tawheed, iman, Islam basics, Qur’an, hadith, seerah, salah, fasting, zakah, hajj.  |
| Personal Life    | Tazkiyah, dua, tawbah, anxiety and hardship, death and akhirah, character, time management. |
| Family           | Marriage, parenting, rights and responsibilities, divorce, youth, home environment.         |
| Society          | Dawah, community, masjid life, leadership, Muslim identity, living in the West.             |
| Finance and Work | Riba, halal income, business ethics, investing, zakah on wealth, debt.                      |
| Advanced Studies | Fiqh, usul al-fiqh, tafsir, hadith sciences, Arabic, Islamic history, comparative religion. |

# 8. Example User Flows

## Flow A: Search by Topic

1\. User lands on home page.

2\. User searches “riba in business.”

3\. Results show relevant lectures, series, Q&A clips, and Islamic
finance basics.

4\. User filters by beginner level and English language.

5\. User opens a series or watches a lecture.

## Flow B: Browse by Speaker

1\. User opens the speaker directory.

2\. User searches for a known scholar, speaker, institute, or masjid.

3\. User views the profile, official links, content library, and common
topics.

4\. User selects a full series or individual content item.

## Flow C: Admin Adds Content

1\. Admin pastes a YouTube or Vimeo URL.

2\. System pulls title, thumbnail, duration, channel, and description
when available.

3\. AI suggests tags, category, level, summary, and content type.

4\. Admin reviews suggestions and edits metadata.

5\. Admin marks the content as reviewed and publishes it.

# 9. MVP Data Model

| **Entity**   | **Core Fields**                                                                                                                                                                                                          |
|--------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Content Item | Title, source URL, source platform, embed URL, thumbnail, duration, description, speaker, institution, language, category, tags, level, content type, series, episode number, review status, publish status, date added. |
| Speaker      | Name, bio, affiliation, official website, official channel links, language, status, topics covered.                                                                                                                      |
| Topic        | Name, parent category, description, related topics.                                                                                                                                                                      |
| Series       | Title, description, speaker, topic, level, ordered content list, total duration.                                                                                                                                         |
| Submission   | Suggested URL, submitted by, notes, review status, admin decision.                                                                                                                                                       |
| User         | Name, email, role, saved items, progress state if enabled.                                                                                                                                                               |

# 10. Governance and Amanah Considerations

Because this platform deals with Islamic knowledge, governance must be
designed from the beginning. The platform should avoid acting as a
scholarly authority beyond its mandate. It should transparently label
sources, preserve attribution, and route questionable material through
review.

## Content Policy Principles

- No public publishing without review.

- No content framed as an official fatwa unless it comes from qualified
  and clearly attributed sources.

- No inflammatory sectarian content or debate bait.

- No disrespectful treatment of scholars or institutions.

- Clear source attribution and links back to original channels.

- Content can be flagged, reviewed, corrected, or removed.

- The platform is a discovery library, not a replacement for qualified
  scholarship.

## Suggested Review Statuses

- Imported

- Needs Review

- Reviewed

- Published

- Flagged

- Removed

## Suggested Source Labels

- Official channel

- Institution verified

- Manually reviewed

- Community suggested

- Pending review

# 11. Product Differentiation

The platform should not compete with YouTube on entertainment, scale, or
social engagement. It should win on clarity, curation, trust, and
Islamic learning intent.

| **Generic Video Platform**         | **Maktabah**                                        |
|------------------------------------|-----------------------------------------------------|
| Optimized for engagement.          | Optimized for beneficial discovery.                 |
| Algorithmic feed and distractions. | Search, topics, series, and pathways.               |
| Mixed quality and unclear context. | Transparent metadata and review status.             |
| Random recommendations.            | Related topics and structured learning progression. |
| Comments and virality.             | Curation and clean knowledge access.                |

# 12. Roadmap

| **Phase** | **Focus**                           | **Capabilities**                                                                                  |
|-----------|-------------------------------------|---------------------------------------------------------------------------------------------------|
| Phase 1   | Curated external-link index         | Search, topics, speakers, series, admin curation.                                                 |
| Phase 2   | User accounts and learning journeys | Bookmarks, progress tracking, followed topics, playlists.                                         |
| Phase 3   | Transcript and semantic search      | Search inside lectures, extracted key points, references, and timestamps.                         |
| Phase 4   | AI-assisted study with guardrails   | Lecture summaries, study notes, prerequisite suggestions, review questions, source-cited answers. |
| Phase 5   | Institution portal                  | Verified institutions manage series, upload metadata, submit content directly for review.         |
| Phase 6   | Islamic knowledge graph             | Connect topics, ayat, hadith, books, scholars, courses, and learning paths.                       |

# 13. Risks and Mitigations

| **Risk**                             | **Why It Matters**                                             | **Mitigation**                                                              |
|--------------------------------------|----------------------------------------------------------------|-----------------------------------------------------------------------------|
| Becoming a content dump              | Large volume without structure weakens usefulness.             | Prioritize taxonomy, metadata quality, and curated pathways.                |
| Trust and scholarly authority issues | Users may assume platform endorsement.                         | Use transparent labels, review statuses, and eventually qualified advisors. |
| Copyright and platform compliance    | Rehosting or improper use can create legal and ethical issues. | Embed or link externally first; respect source terms and attribution.       |
| Sectarian disputes                   | Public Islamic platforms can attract conflict.                 | No comments in MVP; clear content policy; careful review workflow.          |
| Overbuilding early                   | Too many features can delay validation.                        | Keep MVP focused on search, browse, content pages, and admin curation.      |

# 14. Recommended Next Step

The next practical step is to convert this brainstorming document into a
lean product requirements document. That should define the first version
screens, user stories, data model, admin workflows, review rules, and
build milestones.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<thead>
<tr class="header">
<th><p><strong>MVP Success Question</strong></p>
<p>Can a Muslim find a relevant, reliable Islamic lecture or series in
under 30 seconds without falling into algorithmic distraction?</p></th>
</tr>
</thead>
<tbody>
</tbody>
</table>

## Potential First Build Milestones

1\. Finalize name, positioning, and homepage message.

2\. Define MVP taxonomy and metadata fields.

3\. Design the core screens: home/search, topic page, speaker page,
series page, content detail, admin content manager.

4\. Build the database schema and admin link-import workflow.

5\. Seed 100 to 300 high-quality pieces of content across foundational
categories.

6\. Test search quality with real user prompts.

7\. Refine filters, tags, and series organization before expanding
volume.

# 15. Open Questions for Future Sessions

- What name should be used publicly: Maktabah, IlmHub, Deen Library, or
  another option?

- Who determines the initial content review standards?

- Should the MVP require user accounts or remain fully open?

- Which scholars, institutions, and channels should be seeded first?

- Should the first release focus on English only or support multiple
  languages?

- What is the minimum governance structure before launch?

- Should the product eventually support audio, articles, books, courses,
  and transcripts?

# Working Notes

Use this section to capture new ideas, concerns, and decisions as the
concept evolves.

|     |
|-----|
|     |
|     |
|     |
|     |
