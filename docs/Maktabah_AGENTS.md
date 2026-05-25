# AGENTS.md

# Maktabah — Agent Operating Guide

**Product:** Maktabah  
**Working Description:** A curated Islamic knowledge discovery platform that helps Muslims find reliable Islamic lectures, khutbahs, series, reminders, courses, and educational resources without being pulled into algorithmic distraction.  
**Document Type:** Agent Instructions / Coding Agent Operating Manual  
**Version:** 1.0  
**Status:** Draft for implementation  
**Primary Audience:** Claude Code, Codex, Cursor agents, AI coding assistants, human engineers, product contributors, design contributors, and maintainers  

---

## 1. Purpose of This File

This file defines how AI coding agents and human contributors should work on the Maktabah codebase.

It exists to keep implementation aligned with the product mission, MVP scope, Islamic governance, design direction, and technical standards.

Maktabah is not a generic content app. It is a curated Islamic knowledge discovery platform. Because the product handles religious educational material, implementation decisions must preserve amanah, clarity, source attribution, restraint, and trust.

Agents working on this project should read this file before making code, design, architecture, schema, or feature decisions.

---

## 2. Core Product Mission

Maktabah helps Muslims find beneficial Islamic knowledge without being pulled into algorithmic distraction.

The product should make it easy to:

- Search Islamic knowledge by topic, speaker, series, and source
- Browse curated topics
- Browse speakers/sources carefully without overclaiming authority
- Follow structured series
- Watch or open externally hosted resources
- Suggest resources for review
- Report metadata or content issues
- Allow admins and reviewers to curate responsibly

The product should not become another social feed, debate platform, or entertainment-first video site.

---

## 3. North Star

The MVP succeeds when:

> A Muslim can find a relevant, clearly labeled, reviewed Islamic lecture or series in under 30 seconds without searching YouTube directly.

The admin experience succeeds when:

> A content admin can add an external resource, classify it, submit it for review, and publish it after approval without engineering help.

The governance experience succeeds when:

> No public content appears without proper metadata, review status, publishing status, source attribution, and the ability to flag/report concerns.

---

## 4. Project Documents

Agents should treat the following files as core source-of-truth documents:

- `BRD.md` — Business and product requirements
- `MVP_SPEC.md` — MVP scope and execution requirements
- `USER_FLOWS.md` — Public, admin, and reviewer flows
- `DATA_MODEL.md` — Entities, relationships, fields, enums, indexes
- `CONTENT_GOVERNANCE.md` — Content standards, review, publishing, AI and governance boundaries
- `ROADMAP.md` — Phased product roadmap
- `AGENTS.md` — Agent operating instructions

If files conflict, use this priority order:

1. `CONTENT_GOVERNANCE.md`
2. `MVP_SPEC.md`
3. `DATA_MODEL.md`
4. `USER_FLOWS.md`
5. `BRD.md`
6. `ROADMAP.md`
7. `AGENTS.md`

If a decision affects Islamic governance, content approval, religious trust, AI behavior, or public publishing, defer to `CONTENT_GOVERNANCE.md`.

---

## 5. Product Positioning

Maktabah is:

- A curated Islamic knowledge discovery platform
- A library/index of externally hosted content
- A structured learning discovery tool
- A topic, speaker, and series organizer
- A content governance system
- A future foundation for transcripts, learning paths, and semantic search

Maktabah is not:

- Muslim YouTube
- A public upload platform
- A social media feed
- A comments/debate platform
- A fatwa engine
- A scholar-ranking system
- A native video hosting platform in MVP
- A creator monetization marketplace
- A dopamine-driven recommendation system

Agents must preserve this distinction.

---

## 6. MVP Scope

### 6.1 Public MVP

Build and maintain:

- Landing/home search screen
- Search results screen
- Content detail/watch screen
- Topic directory
- Topic detail pages
- Speaker directory
- Speaker profile pages
- Series directory
- Series detail pages
- Suggest a resource screen/form
- Report issue modal/form
- About page
- Content policy page
- Source attribution and disclaimers

### 6.2 Admin MVP

Build and maintain:

- Admin dashboard
- Add content/import URL screen
- Content metadata editor
- Review queue
- Suggested resources queue
- Flagged content queue
- Topic management
- Speaker management
- Series management
- Institution management if included
- Publish/unpublish workflow
- Review status workflow
- Internal notes and audit history

### 6.3 Optional MVP Features

Only include if explicitly requested:

- User accounts for learners
- Save/bookmark content
- Save series
- Progress tracking
- Email newsletter capture
- Basic analytics dashboard

### 6.4 Out of Scope for MVP

Do not implement unless explicitly instructed:

- Public video uploads
- Public creator dashboards
- Comments
- Likes/dislikes
- Public ratings
- Debate forums
- Social following feeds
- Infinite scroll entertainment feed
- Native video hosting
- Livestreaming
- AI fatwa assistant
- AI religious answer engine
- Scholar ranking
- Complex gamification
- Monetization
- Paid content
- Mobile app
- Full multilingual interface
- Advanced semantic search
- Transcript generation
- Institution portal

These can be considered later according to `ROADMAP.md`.

---

## 7. Non-Negotiable Governance Rules

Agents must enforce these rules in code and product behavior.

### 7.1 Public Visibility Rule

Public users may only see content when:

```text
review_status = 'approved'
AND publish_status = 'published'
AND deleted_at IS NULL
```

This applies to:

- Search results
- Topic pages
- Speaker pages
- Series pages
- Related content
- Homepage sections
- Public API responses
- Sitemap/SEO output

Draft, rejected, flagged, unpublished, archived, or removed content must not appear publicly unless explicitly designed for admin-only views.

### 7.2 Review Status and Publish Status Must Remain Separate

Do not collapse review and publish state into one field.

A content item can be:

- Reviewed but unpublished
- Approved but scheduled
- Published but later flagged
- Rejected and never public
- Draft and not yet reviewed

Keep both states explicit.

### 7.3 User Suggestions Do Not Auto-Publish

Suggested resources must enter a review queue.

A suggestion may become public only after:

1. It is reviewed
2. It is converted into a content record
3. It receives required metadata
4. It is approved
5. It is published

### 7.4 AI Metadata Does Not Auto-Publish

If AI is used to suggest metadata, summaries, tags, levels, topics, or descriptions:

- Treat output as draft
- Store or label AI-generated status where applicable
- Require human review before public display
- Never use AI to decide religious correctness
- Never let AI publish content automatically

### 7.5 No AI Fatwa Behavior

Do not build features that answer Islamic rulings independently.

Allowed future AI behaviors:

- Summarize a specific lecture
- Extract key points from a source
- Suggest tags
- Suggest topics
- Improve search relevance
- Generate study notes from reviewed content
- Point users back to source material

Disallowed:

- “Ask anything about Islam” answer bot
- Halal/haram ruling bot
- Scholar ranking bot
- Aqeedah/manhaj judgment bot
- Automated dispute resolver
- Religious answer generation without source grounding and review

### 7.6 Source Attribution Is Required

Every public content detail page must clearly show:

- Source platform
- Original URL
- Speaker/source
- Institution if available
- Whether Maktabah hosts or only organizes the content

Use language similar to:

> This resource is hosted externally. Maktabah organizes and categorizes the resource for discovery.

### 7.7 Speaker Labels Must Be Careful

Do not use labels like:

- Approved scholar
- Authentic scholar
- Guaranteed reliable
- Correct aqeedah
- Best scholar
- Official fatwa source
- Maktabah-certified scholar

Acceptable labels:

- Official channel
- Institution verified
- Manually reviewed
- Community suggested
- Pending review
- Speaker
- Teacher
- Khateeb
- Institution-affiliated speaker

### 7.8 Sensitive Content Requires Caution

Sensitive topics include:

- Divorce
- Domestic abuse
- Mental health
- Suicide/self-harm
- Medical issues
- Financial rulings
- Riba/investing
- Takfir
- Jihad/war
- Political conflict
- Sectarian disputes
- Gender conflict
- Trauma
- Addiction
- Legal matters
- Child protection
- Family violence

If implementing related flows, support:

- Sensitive flag
- Higher review level
- Optional disclaimer
- Escalation
- Temporary unpublishing

---

## 8. Design System Direction

The current visual direction is:

- Calm
- Minimal
- Warm
- Trustworthy
- Islamic knowledge-library feel
- Cream/off-white backgrounds
- Deep forest green primary color
- Soft sage and muted gold accents
- Rounded cards
- Gentle shadows
- Spacious layouts
- Serif headings
- Clean sans-serif body text
- Subtle Islamic geometric motifs
- Library, books, lanterns, arches, plants, and calm learning imagery

Avoid:

- Loud colors
- Social media aesthetics
- Dark dopamine feeds
- Shorts/TikTok-style layouts
- Viral/trending visual treatment
- Aggressive CTAs
- Overcrowded dashboards
- Gamified streak-heavy UI
- Scholar ranking visuals

---

## 9. Design Screens Already Explored

Public screens:

- Landing/Home Search Screen
- Search Results Screen
- Content Detail/Watch Screen
- Topic Directory Screen
- Speaker Directory Screen
- Speaker Profile Screen
- Series Directory Screen
- Series Detail Screen
- Suggest a Resource Screen
- Report Issue Modal

Admin screens:

- Admin Dashboard
- Add Content / Import URL Screen
- Content Metadata Editor
- Review Queue
- Suggested Resources Queue
- Flagged Content Queue

Agents should keep implementation visually consistent with these screen concepts.

---

## 10. Public UI Requirements

### 10.1 Header

Typical public header should include:

- Maktabah logo
- Topics
- Speakers
- Series
- About
- Suggest a Resource
- Search icon or search input
- Sign in button if accounts exist

### 10.2 Footer

Typical public footer should include:

- Maktabah logo
- Short mission statement
- Explore links
- About links
- Support links
- Suggest a Resource
- Report an Issue
- FAQ
- Privacy Policy
- Terms of Use
- Optional newsletter signup

### 10.3 Search Results

Must include:

- Search input
- Results count
- Filters:
  - Topic
  - Speaker
  - Content type
  - Level
  - Language
  - Duration
  - Source platform
- Sort:
  - Most relevant
  - Recently added
  - Beginner-friendly
  - Shortest
- Result cards:
  - Thumbnail
  - Title
  - Speaker/source
  - Duration
  - Level
  - Content type
  - Topic tags
  - Source platform
  - Short description
- Empty state for no results

### 10.4 Content Detail

Must include:

- Embedded video or watch-on-source button
- Title
- Speaker/source
- Source attribution
- Topic tags
- Content type
- Level
- Duration
- Description
- Series link if applicable
- Related content
- Report issue link
- Disclaimer for externally hosted content

The page should feel like a clearly labeled resource, not a video feed.

### 10.5 Topic Directory

Must include:

- Category groups:
  - Foundations
  - Personal Development
  - Family
  - Society
  - Finance & Work
  - Advanced Studies
- Topic cards
- Short descriptions
- Content count per topic
- Featured topic collections
- Beginner-friendly topics highlighted

### 10.6 Speaker Directory

Must include:

- Search speakers
- Speaker cards
- Name
- Short descriptor
- Institution/source
- Primary topics
- Language
- Verification/status label:
  - Official channel
  - Institution verified
  - Manually reviewed
  - Pending review

Do not visually rank speakers as better/worse.

### 10.7 Speaker Profile

Must include:

- Speaker name
- Bio
- Official links
- Institution affiliation if known
- Verification/status label
- Topics covered
- Series by speaker
- Content list
- Source attribution note

Avoid overclaiming authority.

### 10.8 Series Directory

Must include:

- Series cards
- Title
- Speaker/source
- Topic
- Level
- Number of episodes
- Total duration
- Language
- Start Series button
- Filters by topic, level, speaker

### 10.9 Series Detail

Must include:

- Series title
- Description
- Speaker/source
- Topic tags
- Level
- Language
- Episode list in order
- Episode duration
- Start with Episode 1 button
- Related series
- Optional progress later

### 10.10 Suggest a Resource

Must include:

- URL
- Suggested title
- Speaker/source
- Topic
- Language
- Why it is beneficial
- Optional email
- Confirmation message:

```text
JazakAllahu khayran. Your suggestion will be reviewed before being added.
```

Must clearly state:

- Suggestions are reviewed before being added
- Suggestions are not automatically published

### 10.11 Report Issue Modal

Must include issue types:

- Broken link
- Wrong speaker
- Wrong topic
- Inaccurate description
- Duplicate
- Content concern
- Copyright concern
- Other

Must include:

- Optional message
- Optional email
- Submit confirmation

---

## 11. Admin UI Requirements

### 11.1 Admin Layout

Admin area should have:

- Left sidebar
- Main content area
- Top bar with notifications/user menu
- Clear page title
- Summary cards where useful
- Tables for queues
- Form sections for editing
- Explicit status labels
- Clear actions
- Confirmation for destructive actions

### 11.2 Admin Dashboard

Must include:

- Total content items
- Needs review count
- Published count
- Flagged count
- Suggested resources count
- Broken links count
- Quick actions:
  - Add content
  - Review queue
  - Manage topics
  - Manage speakers
  - Manage series

### 11.3 Add Content / Import URL

Must include:

- Paste URL field
- Import metadata button
- Preview imported title
- Preview thumbnail
- Preview duration
- Preview channel/source
- Duplicate warning
- Source platform detection
- Save as draft
- Send to review

### 11.4 Content Metadata Editor

Must include:

- Title
- Description
- Thumbnail
- Speaker
- Institution
- Source URL
- Embed URL
- Content type
- Level
- Language
- Duration
- Primary topic
- Additional topics
- Tags
- Series association
- Review status
- Publish status
- Internal notes

### 11.5 Review Queue

Must support:

- Search
- Filters
- Status summary
- Content rows/cards
- Review action
- Assignment
- Review status
- Added date
- Speaker/source
- Type/topic/level/source
- Approve
- Reject
- Request changes
- Escalate/flag

### 11.6 Suggested Resources Queue

Must support:

- Search
- Filters
- Total/new/in-review/approved/rejected counts
- Submitted resource
- Submitter information if available
- Topic
- Language
- Source
- Submitted date
- Status
- Review action
- Convert to content draft
- Mark duplicate
- Reject
- Mark spam

### 11.7 Flagged Content Queue

Must support:

- Search
- Filters
- Total/new/under-review/resolved/dismissed counts
- Content item
- Flag reason
- Flagged by
- Date
- Status
- Number of reports
- Review action
- Resolve
- Dismiss
- Escalate
- Unpublish if serious

---

## 12. Data Model Requirements

Agents should follow `DATA_MODEL.md`.

Core entities:

- `users`
- `roles`
- `user_roles`
- `source_platforms`
- `external_sources`
- `contents`
- `topic_categories`
- `topics`
- `content_topics`
- `tags`
- `content_tags`
- `institutions`
- `speakers`
- `series`
- `series_items`
- `content_reviews`
- `reviewer_notes`
- `content_flags`
- `content_status_history`
- `resource_suggestions`

Optional learner entities:

- `saved_contents`
- `saved_series`
- `content_progress`
- `series_progress`

Future entities:

- `transcripts`
- `transcript_segments`
- `ai_summaries`
- `references`
- `content_references`
- `learning_paths`
- `learning_path_items`

---

## 13. Recommended Enum Values

### 13.1 Content Type

Use:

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

### 13.2 Level

Use:

- `beginner`
- `intermediate`
- `advanced`
- `general`
- `children`
- `youth`
- `unknown`

### 13.3 Review Status

Use:

- `draft`
- `needs_review`
- `changes_requested`
- `approved`
- `rejected`
- `flagged`
- `escalated`

### 13.4 Publish Status

Use:

- `unpublished`
- `published`
- `scheduled`
- `archived`
- `removed`

### 13.5 Suggestion Status

Use:

- `submitted`
- `needs_review`
- `accepted`
- `rejected`
- `duplicate`
- `converted_to_content`
- `spam`

### 13.6 Flag Status

Use:

- `open`
- `in_review`
- `resolved`
- `dismissed`
- `escalated`

### 13.7 Flag Type

Use:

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

### 13.8 Speaker Verification Status

Use:

- `unverified`
- `official_channel`
- `institution_verified`
- `manually_reviewed`
- `community_suggested`
- `pending_review`

---

## 14. Access Control Rules

### 14.1 Public Users

Can:

- View approved and published content
- Search approved and published content
- Browse public topics/speakers/series
- Suggest resources
- Report issues

Cannot:

- View drafts
- View rejected content
- View unpublished content
- View internal notes
- View reviewer notes
- Publish content
- Access admin routes

### 14.2 Learners

If accounts exist, learners can:

- Save content
- Save series
- Track progress
- Manage their own saved/progress data

They cannot:

- Access admin workflows
- Review content
- Publish content
- See internal notes

### 14.3 Admins

Can:

- Add content
- Edit content metadata
- Manage topics
- Manage tags
- Manage speakers
- Manage institutions
- Manage series
- View suggestions
- View flags
- Publish approved content
- Unpublish content

### 14.4 Reviewers

Can:

- View review queue
- Review content
- Approve/reject/request changes
- Add reviewer notes
- Escalate content
- Flag content

They may not necessarily manage users or platform settings.

### 14.5 Super Admins

Can:

- Manage users
- Manage roles
- Override statuses
- Access all admin functions
- Manage governance-sensitive settings

---

## 15. Security Requirements

Agents must protect against:

- Public access to admin routes
- Public access to drafts/rejected/unpublished content
- Public access to internal notes
- Public access to reviewer notes
- Unauthorized status changes
- Unauthorized publishing
- Spam resource suggestions
- Spam reports
- Malicious URLs
- XSS in imported metadata
- Unsafe embed URLs
- Privilege escalation
- Broken auth assumptions

Use server-side checks. Do not rely only on client-side hiding.

---

## 16. Validation Rules

### 16.1 Content Publishing Validation

A content item cannot be published unless it has:

- Valid external source
- Valid source URL
- Title
- Content type
- Level
- Language
- Primary topic or at least one topic
- Speaker, institution, or source/channel attribution
- Review status of `approved`
- Publish status of `published`
- No unresolved critical flags

### 16.2 Series Publishing Validation

A series cannot be published unless it has:

- Title
- Description or short description
- Level
- Language
- At least one public content item
- Review status of `approved`
- Publish status of `published`

Public series pages should only show published/approved episodes.

### 16.3 Suggestion Validation

Resource suggestions require:

- Valid URL
- Optional title
- Optional speaker/source
- Optional topic
- Optional language
- Optional submitter email
- Optional reason

Suggestions must not publish directly.

### 16.4 Report Validation

Reports require:

- Issue type
- Associated content item
- Optional message
- Optional email

Reports should create a flag/issue record.

---

## 17. Search Requirements

Public search must only search public content.

Search should index:

- Content title
- Content description
- Speaker name
- Institution name
- Topic names
- Tag names
- Series title
- Source channel name

Filters:

- Topic
- Speaker
- Content type
- Level
- Language
- Duration
- Source platform
- Series

Sorts:

- Most relevant
- Recently added
- Beginner-friendly
- Shortest

Avoid optimizing for addictive engagement.

---

## 18. Implementation Guidance

### 18.1 General

Agents should:

- Keep features simple and maintainable
- Prefer explicit states over hidden logic
- Use clear naming
- Avoid premature abstraction
- Use accessible UI components
- Preserve design system consistency
- Write code that future contributors can understand
- Add comments only where useful
- Keep public/admin concerns separated
- Treat governance as product logic, not only documentation

### 18.2 Public and Admin Separation

Recommended separation:

```text
/app
  /(public)
    page routes for public users
  /admin
    protected admin routes
/components
  /public
  /admin
  /shared
/lib
  /auth
  /db
  /search
  /validation
  /governance
```

Exact structure may vary by framework.

### 18.3 Governance Utility Functions

Consider centralizing logic:

```text
canViewContentPublicly(content)
canPublishContent(content)
canReviewContent(user)
canEditContent(user)
canAccessAdmin(user)
requiresSensitiveReview(content)
normalizeExternalUrl(url)
detectSourcePlatform(url)
detectDuplicateContent(url, externalId)
```

Do not scatter public visibility logic across many components.

### 18.4 Database

Recommended if using Supabase/Postgres:

- Use UUID primary keys
- Use `timestamptz`
- Use `jsonb` for raw external metadata
- Use Row Level Security where appropriate
- Use full-text search for MVP
- Consider `pgvector` later, not MVP
- Use indexes from `DATA_MODEL.md`
- Keep audit fields

### 18.5 Forms

Forms should:

- Use clear labels
- Show required fields
- Validate before submit
- Show helpful errors
- Preserve user input on error
- Avoid accidental publish
- Confirm destructive actions
- Keep internal notes private

### 18.6 Tables and Queues

Admin tables should:

- Support search
- Support filters
- Support sorting
- Show statuses clearly
- Provide row actions
- Avoid overwhelming density
- Show empty states
- Use pagination

### 18.7 Empty States

Use calm, helpful empty states.

Examples:

- No search results: suggest related topics or resource suggestion
- Empty review queue: “No content awaiting review”
- No suggestions: “No suggested resources yet”
- No flagged content: “No flagged content requiring attention”
- No series: “No series published yet”

---

## 19. Accessibility Requirements

Agents must preserve:

- Semantic HTML
- Keyboard navigation
- Visible focus states
- Accessible form labels
- Button labels that describe action
- Sufficient color contrast
- Alt text for meaningful images
- Screen-reader-friendly status messages
- Proper modal focus trap
- Escape key closes modals where appropriate
- Error messages associated with fields

---

## 20. Performance Requirements

MVP should be:

- Fast to load
- Fast to search
- Efficient for admin workflows
- Usable on mobile for public screens
- Desktop-first but responsive for admin screens
- Optimized images/thumbnails
- Paginated for large lists
- Cached where safe
- Protected from expensive unbounded queries

---

## 21. Mobile Requirements

Public screens should be mobile-friendly:

- Header collapses cleanly
- Search remains prominent
- Cards stack properly
- Filters use drawer/accordion
- Video/detail pages are readable
- Forms are easy to complete
- Topic browsing is simple

Admin screens may be desktop-prioritized but should not break completely on smaller screens.

---

## 22. Content Import Rules

When importing metadata from YouTube, Vimeo, or another source:

- Store raw external metadata separately
- Do not blindly trust imported title/description
- Allow admin to edit metadata
- Detect platform
- Detect external ID
- Store original URL
- Store embed URL if allowed
- Store channel/source information
- Detect possible duplicates
- Do not publish after import
- Save as draft or send to review

Imported data is input, not approval.

---

## 23. Duplicate Handling

Detect duplicates by:

- Exact URL
- Normalized URL
- Platform + external ID
- Same title + same speaker + same duration
- Same series episode if applicable

Duplicate UX should:

- Warn admin
- Show possible existing item
- Link to existing item
- Allow cancel/update
- Prevent accidental duplicate publishing

---

## 24. Audit Requirements

For important actions, preserve traceability:

- Content created
- Content edited
- Review status changed
- Publish status changed
- Content approved
- Content rejected
- Content published
- Content unpublished
- Content flagged
- Flag resolved
- Suggestion reviewed
- Suggestion converted
- Duplicate detected
- AI metadata generated if applicable

Use `content_status_history`, review records, flags, and internal notes according to `DATA_MODEL.md`.

---

## 25. Testing Requirements

Agents should create or maintain tests for:

### 25.1 Governance Logic

- Draft content not publicly visible
- Approved but unpublished content not public
- Published but not approved content not public
- Rejected content not public
- Public content visible only when approved + published
- Suggestions do not auto-publish
- Series hides unpublished episodes
- Related content excludes unpublished items

### 25.2 Admin Logic

- Admin can add content
- Admin can save draft
- Admin can send to review
- Reviewer can approve/reject/request changes
- Admin can publish approved content
- Admin cannot publish incomplete/unapproved content
- Flagged content appears in flagged queue
- Suggested resource appears in suggestion queue

### 25.3 Public UI

- Search results render
- Filters work
- Empty state appears
- Content detail shows attribution
- Report issue submits
- Suggest resource submits
- Topic pages show public content only
- Speaker pages show public content only
- Series pages show public episodes only

### 25.4 Security

- Public cannot access admin pages
- Learner cannot access admin pages
- Internal notes are not exposed publicly
- Reviewer notes are not exposed publicly
- Unauthorized users cannot change statuses

---

## 26. Copywriting Guidelines

Use clear, humble, restrained language.

Preferred terms:

- Curated
- Organized
- Reviewed
- Source
- Learning
- Beneficial
- Educational
- Explore
- Beginner-friendly
- Structured series
- Externally hosted
- Source attribution

Avoid terms:

- Viral
- Trending
- Destroyed
- Exposed
- Guaranteed correct
- Best scholars
- Only authentic
- Certified scholar
- Official ruling
- Fatwa answer
- Debate winner

---

## 27. Standard Public Copy Snippets

### 27.1 Source Attribution

```text
This resource is hosted externally. Maktabah organizes and categorizes it for discovery.
```

### 27.2 Disclaimer

```text
Maktabah is a curated discovery platform for Islamic educational resources. Content is hosted by external sources and organized for easier discovery. Maktabah does not replace qualified scholars, local imams, or formal Islamic study.
```

### 27.3 Suggestion Confirmation

```text
JazakAllahu khayran. Your suggestion will be reviewed before being added.
```

### 27.4 Report Confirmation

```text
JazakAllahu khayran. Your report has been received. Our team will review it and take appropriate action if needed.
```

### 27.5 No Results

```text
No results found. Try a related topic, check your spelling, or suggest a resource for review.
```

---

## 28. Error Handling

Errors should be:

- Calm
- Clear
- Actionable
- Non-technical for public users
- More detailed for admins where appropriate

Examples:

```text
We could not import metadata from this URL. You can still add the content manually.
```

```text
This content cannot be published yet. Please complete the required metadata and ensure it has been approved.
```

```text
This resource appears to already exist in the library.
```

```text
This video cannot be embedded here, but you can still watch it on the original platform.
```

---

## 29. Recommended Initial Routes

Exact framework may differ, but recommended route model:

```text
/
/search
/topics
/topics/[slug]
/speakers
/speakers/[slug]
/series
/series/[slug]
/content/[slug]
/suggest
/about
/content-policy
/privacy
/terms

/admin
/admin/dashboard
/admin/content
/admin/content/new
/admin/content/[id]/edit
/admin/review-queue
/admin/suggestions
/admin/flagged
/admin/topics
/admin/speakers
/admin/series
/admin/institutions
/admin/settings
```

---

## 30. Recommended Initial Components

Public:

```text
PublicHeader
PublicFooter
SearchBar
SearchFilters
ResultCard
ContentCard
TopicCard
SpeakerCard
SeriesCard
ContentDetail
SourceAttributionBox
ExternalDisclaimer
ReportIssueModal
SuggestResourceForm
EmptyState
StatusBadge
MetadataPill
```

Admin:

```text
AdminSidebar
AdminTopbar
AdminStatCard
AdminQueueTable
AdminDataTable
ContentImportForm
MetadataPreviewCard
DuplicateWarning
ContentMetadataForm
ReviewActionPanel
SuggestionReviewPanel
FlagReviewPanel
StatusBadge
InternalNotesField
AuditHistory
```

Shared:

```text
Button
Input
Textarea
Select
Checkbox
RadioGroup
Badge
Card
Modal
Tabs
Dropdown
Pagination
Toast
Avatar
Thumbnail
```

---

## 31. Recommended Initial User Stories

### Public

- As a visitor, I can search for Islamic content by topic.
- As a visitor, I can filter results by speaker, level, type, language, and duration.
- As a visitor, I can view a content detail page.
- As a visitor, I can see where a resource is hosted.
- As a visitor, I can browse topics.
- As a visitor, I can browse speakers.
- As a visitor, I can browse series.
- As a visitor, I can suggest a resource.
- As a visitor, I can report an issue.

### Admin

- As an admin, I can import content by URL.
- As an admin, I can preview imported metadata.
- As an admin, I can edit metadata.
- As an admin, I can save content as draft.
- As an admin, I can send content to review.
- As an admin, I can publish approved content.
- As an admin, I can manage topics.
- As an admin, I can manage speakers.
- As an admin, I can manage series.
- As an admin, I can review suggested resources.
- As an admin, I can review flagged content.

### Reviewer

- As a reviewer, I can see content needing review.
- As a reviewer, I can approve content.
- As a reviewer, I can reject content.
- As a reviewer, I can request changes.
- As a reviewer, I can escalate sensitive content.
- As a reviewer, I can add reviewer notes.

---

## 32. Definition of Done

A feature is done only when:

- It matches the relevant product document
- It respects content governance rules
- It handles empty/loading/error states
- It is accessible
- It is responsive enough for intended use
- Public data is properly filtered
- Admin permissions are enforced
- No internal notes leak publicly
- Status transitions are valid
- Tests exist for critical logic
- UI matches the Maktabah design tone
- Copy is clear and restrained

---

## 33. Agent Behavior Rules

When working on this project, agents should:

1. Read relevant project docs first.
2. Preserve MVP boundaries.
3. Implement governance logic explicitly.
4. Avoid adding unrequested features.
5. Prefer simple maintainable code.
6. Ask only when truly blocked; otherwise make a reasonable MVP-aligned choice.
7. Do not create social/viral mechanics.
8. Do not create AI fatwa behavior.
9. Do not publicly expose draft/unapproved content.
10. Do not overclaim speaker authority.
11. Keep source attribution visible.
12. Use calm, trustworthy UI and copy.
13. Add tests for governance-sensitive logic.
14. Document important implementation decisions.
15. Keep the platform aligned with beneficial Islamic learning.

---

## 34. Things Agents Must Not Do

Do not:

- Build public uploads in MVP
- Add comments
- Add likes/dislikes
- Add public ratings of scholars or content
- Add “trending” based on controversy
- Build infinite scroll feeds
- Auto-publish imported links
- Auto-publish user suggestions
- Auto-publish AI metadata
- Build an AI fatwa bot
- Use labels like “approved scholar” without governance
- Expose internal notes publicly
- Expose reviewer notes publicly
- Show unapproved content publicly
- Ignore source attribution
- Remove review/publish separation
- Use external view counts as trust indicators
- Treat popularity as reliability
- Add monetization before asked
- Add native video hosting before asked

---

## 35. Suggested Development Sequence

Build in this order:

1. Project setup
2. Design system components
3. Authentication and roles
4. Database schema
5. Admin layout
6. Add content/import URL flow
7. Content metadata editor
8. Review queue
9. Publish/unpublish workflow
10. Public content detail page
11. Public search
12. Topic directory/detail
13. Speaker directory/profile
14. Series directory/detail
15. Suggest resource flow
16. Report issue flow
17. Suggested resources queue
18. Flagged content queue
19. Content policy/about pages
20. Tests and launch polish

Reason: the public experience depends on clean curated content. Build the library engine first.

---

## 36. Launch Readiness Checklist

Before launch:

- [ ] Public visibility rules are enforced
- [ ] Admin routes are protected
- [ ] Review workflow works
- [ ] Publish workflow works
- [ ] Suggest resource flow works
- [ ] Report issue flow works
- [ ] Source attribution appears on content pages
- [ ] Public content policy exists
- [ ] Draft/rejected content is hidden
- [ ] Search excludes unpublished content
- [ ] Topic/speaker/series pages exclude unpublished content
- [ ] Internal notes are private
- [ ] Reviewer notes are private
- [ ] Basic seed content is reviewed
- [ ] Empty/error states are handled
- [ ] Mobile public screens are usable
- [ ] Core governance tests pass

---

## 37. Final Instruction to Agents

Build Maktabah with restraint.

The goal is not to maximize content consumption. The goal is to help Muslims find beneficial knowledge clearly, safely, and without unnecessary distraction.

Every implementation choice should preserve:

- Amanah
- Source attribution
- Review before publication
- Clear metadata
- Islamic adab
- Trust
- Simplicity
- Long-term maintainability

When uncertain, choose the option that is more cautious, more transparent, and more aligned with beneficial learning.
