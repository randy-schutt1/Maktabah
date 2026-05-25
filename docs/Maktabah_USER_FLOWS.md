# USER_FLOWS.md

# Maktabah — User Flows

**Product:** Maktabah  
**Working Description:** A curated Islamic knowledge discovery platform that helps Muslims find reliable Islamic lectures, khutbahs, series, reminders, and courses without being pulled into algorithmic distraction.  
**Document Type:** User Flow Specification  
**Version:** 1.0  
**Status:** Draft for MVP planning  
**Primary Audience:** Product, design, engineering, content operations, reviewers, and future contributors  

---

## 1. Purpose of This Document

This document defines the core user flows for the Maktabah MVP.

The purpose is to make the product behavior clear before implementation. This is not a visual design file. It describes what users, admins, and reviewers need to accomplish, how they move through the product, what decisions they face, what data is required, and what successful completion looks like.

This document should be used alongside:

- `BRD.md`
- `MVP_SPEC.md`
- `DATA_MODEL.md`
- `CONTENT_GOVERNANCE.md`
- `ROADMAP.md`

---

## 2. Product Principle Behind All Flows

Maktabah should help users move from sincere need to beneficial Islamic knowledge with minimal friction and minimal distraction.

The platform should not encourage endless browsing, debate, vanity metrics, or entertainment-driven consumption.

The ideal user flow is:

> Need → Search or browse → Evaluate source and relevance → Watch/learn → Continue through a meaningful path.

The ideal admin flow is:

> Discover content → Import metadata → Classify accurately → Review responsibly → Publish with clear context.

---

## 3. User Types

### 3.1 Public Visitor

A user who visits the platform without logging in.

They can:

- Search content
- Browse topics
- Browse speakers
- Browse series
- View content detail pages
- Watch embedded external videos or open the original source
- Suggest a link if this feature is enabled

They cannot:

- Save content
- Track progress
- Submit content directly to public listings
- Edit metadata
- Moderate content

---

### 3.2 Registered Learner

Optional for MVP. If included, this user has an account.

They can:

- Do everything a public visitor can do
- Save/bookmark content
- Save series
- Track watched/completed items
- Resume learning
- Possibly follow topics or speakers in future versions

For the first MVP, registered accounts are optional and should only be included if they do not slow down the core discovery product.

---

### 3.3 Admin

An internal user responsible for managing the content library.

They can:

- Add content links
- Import metadata
- Edit content metadata
- Create and edit speakers
- Create and edit topics
- Create and edit series
- Assign tags and categories
- Set review status
- Publish/unpublish content
- View flagged content
- Manage basic platform records

---

### 3.4 Reviewer

An internal or trusted user responsible for content quality and governance review.

They can:

- Review submitted/imported content
- Approve content for publishing
- Flag content for concern
- Request metadata changes
- Reject unsuitable content
- Add reviewer notes

A reviewer may or may not have full admin privileges.

---

### 3.5 Future Institution/Creator User

Not part of MVP unless explicitly added later.

They may eventually:

- Manage an official profile
- Submit content
- Organize series
- Provide transcripts
- Update official metadata

For MVP, institutions and creators should not directly publish content without review.

---

## 4. MVP Flow Map

The MVP should support the following major flows:

1. Public search flow
2. Browse by topic flow
3. Browse by speaker flow
4. Browse by series flow
5. View content detail flow
6. Watch external content flow
7. Suggest a link flow
8. Admin add content flow
9. Admin metadata enrichment flow
10. Reviewer approval flow
11. Admin publish/unpublish flow
12. Flagged content flow
13. Empty state and no-result flow
14. Optional save/bookmark flow

---

## 5. Public Flow 1 — Search for Islamic Knowledge

### 5.1 Goal

A user wants to quickly find relevant Islamic content on a specific subject without searching YouTube directly.

Example user intent:

- “I want to learn about tawakkul.”
- “I need a lecture on riba and business.”
- “I want a beginner series on salah.”
- “I am looking for seerah content for my family.”
- “I want a khutbah about repentance.”

---

### 5.2 Entry Points

The user may begin from:

- Home page search bar
- Header search bar
- Topic page search input
- Search results page
- Mobile search icon

---

### 5.3 Main Flow

1. User lands on home page.
2. User sees a prominent search bar.
3. User enters a query.
4. System returns search results.
5. User reviews results.
6. User filters or sorts results if needed.
7. User selects a content item.
8. User lands on content detail page.
9. User watches the embedded video or opens the original source.

---

### 5.4 Search Inputs

Search should support queries by:

- Topic
- Title keyword
- Speaker name
- Institution name
- Series name
- Arabic/Islamic term
- Content type
- Beginner-friendly phrasing

Examples:

- `salah`
- `khushu in prayer`
- `riba business`
- `seerah beginner`
- `marriage rights`
- `tawbah`
- `surah fatiha tafsir`
- `parenting teenagers`
- `halal investing`
- `death akhirah`

---

### 5.5 Search Results Requirements

Each result should show:

- Title
- Speaker name
- Thumbnail
- Duration
- Content type
- Topic tags
- Level
- Source platform
- Short description or excerpt
- Review/publish indicator if appropriate
- Watch/view action

Optional:

- Institution
- Series name
- Episode number
- Language
- Published date from source
- Date added to Maktabah

---

### 5.6 Filters

MVP filters should include:

- Topic/category
- Speaker
- Content type
- Level
- Language
- Duration
- Source platform
- Series/non-series

Recommended content types:

- Lecture
- Khutbah
- Course
- Series episode
- Reminder
- Q&A
- Podcast
- Children’s content
- Scholarly discussion

Recommended levels:

- Beginner
- Intermediate
- Advanced
- General audience

Recommended durations:

- Under 10 minutes
- 10–30 minutes
- 30–60 minutes
- Over 60 minutes

---

### 5.7 Sort Options

MVP sort options may include:

- Most relevant
- Recently added
- Shortest duration
- Longest duration
- Beginner-friendly first

Avoid “most popular” as a primary MVP ranking unless the platform has trustworthy internal usage data. Popularity from external platforms may not reflect Islamic benefit or quality.

---

### 5.8 Empty State

If no results are found, show:

- A gentle no-results message
- Suggested related topics
- Suggested spelling or alternate terms
- A link to suggest content

Example:

> No results found for “zakat inventory.” Try “zakat business,” “zakat trade goods,” or suggest a resource for review.

---

### 5.9 Acceptance Criteria

The flow is successful when:

- User can search from home page.
- User receives relevant content results.
- User can filter by at least topic, speaker, level, and content type.
- User can open a result detail page.
- User can watch or open the original source.
- No-result states provide useful next actions.
- Search does not expose unpublished or rejected content to public users.

---

## 6. Public Flow 2 — Browse by Topic

### 6.1 Goal

A user does not know exactly what to search for and wants to browse Islamic knowledge by category.

---

### 6.2 Entry Points

- Home page category cards
- Header navigation
- Topic directory page
- Content detail page topic tags
- Footer navigation

---

### 6.3 Main Flow

1. User clicks “Browse Topics.”
2. System displays topic categories.
3. User selects a category.
4. System displays subtopics.
5. User selects a topic.
6. System displays content related to that topic.
7. User filters results or selects content.
8. User views content detail page.

---

### 6.4 Recommended MVP Topic Structure

#### Foundations

- Aqeedah
- Tawheed
- Iman
- Islam Basics
- Qur’an
- Hadith
- Seerah
- Salah
- Fasting
- Zakah
- Hajj and Umrah

#### Personal Development

- Tazkiyah
- Dua
- Tawbah
- Patience
- Gratitude
- Anxiety and Hardship
- Death and Akhirah
- Character
- Time Management

#### Family

- Marriage
- Parenting
- Youth
- Rights and Responsibilities
- Divorce
- Home Environment

#### Society

- Dawah
- Community
- Masjid Life
- Leadership
- Muslim Identity
- Living as a Muslim in the West

#### Finance and Work

- Riba
- Halal Income
- Business Ethics
- Contracts
- Investing
- Zakah on Wealth
- Debt

#### Advanced Studies

- Fiqh
- Usul al-Fiqh
- Tafsir
- Hadith Sciences
- Arabic
- Islamic History
- Comparative Religion

---

### 6.5 Topic Page Requirements

Each topic page should include:

- Topic title
- Short description
- Related topics
- Featured series
- Featured content
- Search within topic
- Filters
- Content list/grid

Optional:

- Recommended beginner path
- Common questions
- Key terms
- Qur’an/hadith reference links in later versions

---

### 6.6 Acceptance Criteria

The flow is successful when:

- User can browse from broad category to specific topic.
- Topic pages show relevant published content.
- Topic pages can include related topics and featured series.
- User can filter content within a topic.
- User can move from topic page to content detail page.

---

## 7. Public Flow 3 — Browse by Speaker

### 7.1 Goal

A user wants to find content from a specific scholar, student of knowledge, da‘i, speaker, teacher, institution, or channel.

---

### 7.2 Entry Points

- Header navigation
- Home page speaker section
- Search results speaker link
- Content detail speaker link
- Series detail speaker link

---

### 7.3 Main Flow

1. User clicks “Speakers.”
2. System displays speaker directory.
3. User searches or filters speakers.
4. User selects a speaker.
5. System displays speaker profile.
6. User browses that speaker’s content, topics, and series.
7. User selects content or series.

---

### 7.4 Speaker Directory Requirements

Each speaker card should show:

- Name
- Image/avatar if available
- Short descriptor
- Primary topics
- Language
- Number of published content items
- Institution if applicable

Avoid overclaiming authority. Use neutral metadata.

---

### 7.5 Speaker Profile Requirements

Speaker profile should include:

- Name
- Short bio
- Institution/affiliation if known
- Official links where available
- Languages
- Topics covered
- Series
- Content list
- Verification/review label if applicable

---

### 7.6 Speaker Labels

Potential labels:

- Official channel
- Institution verified
- Manually reviewed
- Community suggested
- Pending review

Do not use labels such as “approved scholar,” “authentic scholar,” or “guaranteed reliable” unless a real scholarly governance board exists and has defined that standard.

---

### 7.7 Acceptance Criteria

The flow is successful when:

- User can find a speaker by name.
- User can view all published content associated with that speaker.
- User can filter speaker content by topic, level, content type, and series.
- Speaker profile uses careful, non-exaggerated language.

---

## 8. Public Flow 4 — Browse by Series

### 8.1 Goal

A user wants structured learning instead of scattered individual videos.

---

### 8.2 Entry Points

- Header navigation
- Home page featured series
- Search results
- Topic page
- Speaker profile
- Content detail page

---

### 8.3 Main Flow

1. User clicks “Series.”
2. System displays series directory.
3. User filters or searches series.
4. User selects a series.
5. System displays series detail page.
6. User reviews description, speaker, level, and lesson list.
7. User starts with first episode or selects a specific episode.

---

### 8.4 Series Directory Requirements

Each series card should include:

- Series title
- Speaker/institution
- Topic
- Level
- Number of episodes
- Total duration if known
- Language
- Short description

---

### 8.5 Series Detail Requirements

A series detail page should include:

- Series title
- Description
- Speaker/institution
- Topic tags
- Level
- Language
- Number of lessons
- Ordered episode list
- Individual lesson duration
- Source platform
- Start series action

Optional:

- Progress tracking
- Prerequisite topics
- Related series
- Recommended next series

---

### 8.6 Acceptance Criteria

The flow is successful when:

- User can find a series.
- User can understand the series structure.
- Episodes are ordered correctly.
- User can start from episode 1.
- User can move from an episode back to the series page.

---

## 9. Public Flow 5 — View Content Detail

### 9.1 Goal

A user wants enough context to decide whether a piece of content is relevant and appropriate before watching.

---

### 9.2 Entry Points

- Search result
- Topic page
- Speaker page
- Series page
- Direct shared link

---

### 9.3 Main Flow

1. User opens a content item.
2. System displays content detail page.
3. User reviews title, speaker, description, metadata, and tags.
4. User watches embedded content or opens original source.
5. User may explore related content, same speaker, same series, or same topic.

---

### 9.4 Content Detail Page Requirements

The page should show:

- Title
- Embedded video or external watch button
- Speaker
- Institution/channel if available
- Description
- Duration
- Language
- Level
- Content type
- Topic tags
- Series link if applicable
- Episode number if applicable
- Source platform
- Original source link
- Date added
- Review label if applicable

---

### 9.5 Related Content

Related content should be based on:

- Same topic
- Same speaker
- Same series
- Same level
- Similar tags

Avoid engagement-maximizing recommendations that distract from the user’s original learning intent.

---

### 9.6 Acceptance Criteria

The flow is successful when:

- User can understand what the content is about before watching.
- User can identify the speaker/source.
- User can watch or open original source.
- User can navigate to related topic, speaker, or series.
- Page does not display unpublished/rejected metadata.

---

## 10. Public Flow 6 — Watch External Content

### 10.1 Goal

A user wants to consume the selected Islamic content.

---

### 10.2 Embedded Watch Flow

1. User opens content detail page.
2. Embedded video player loads if source allows embedding.
3. User plays video.
4. User can pause, expand, or open original source.

---

### 10.3 Outbound Watch Flow

1. User opens content detail page.
2. Embed is unavailable or disabled.
3. System shows a clear button: “Watch on YouTube,” “Watch on Vimeo,” or “Open Original Source.”
4. User clicks and is taken to source platform.

---

### 10.4 Embed Failure State

If embedded content fails, show:

- Friendly error message
- Original source button
- Option for users to report broken link

Example:

> This video cannot be embedded here, but you can still watch it on the original platform.

---

### 10.5 Acceptance Criteria

The flow is successful when:

- Embeddable content plays properly.
- Non-embeddable content has a working outbound source link.
- Broken embeds do not trap the user.
- The source platform is clearly identified.

---

## 11. Public Flow 7 — Suggest a Link

### 11.1 Goal

A user wants to recommend a beneficial Islamic resource for review.

This is useful for growing the library while protecting against open publishing risk.

---

### 11.2 Entry Points

- Footer
- No-results page
- Content detail page
- Topic page
- “Suggest a Resource” button

---

### 11.3 Main Flow

1. User clicks “Suggest a Resource.”
2. System opens submission form.
3. User enters resource URL.
4. User optionally adds topic, speaker, and note.
5. User submits.
6. System validates URL format.
7. System stores submission as `Needs Review`.
8. User sees confirmation message.

---

### 11.4 Submission Form Fields

Required:

- Resource URL

Optional:

- Suggested title
- Speaker name
- Topic/category
- Why this is beneficial
- Submitter email
- Language

---

### 11.5 Validation Rules

The system should:

- Require a valid URL.
- Detect duplicate URLs if possible.
- Accept known video platforms initially.
- Store unknown sources for admin review, not auto-publish them.
- Prevent spam through rate limiting or captcha if necessary.

---

### 11.6 Confirmation Message

Example:

> JazakAllahu khayran. Your suggestion has been received and will be reviewed before being added to Maktabah.

---

### 11.7 Acceptance Criteria

The flow is successful when:

- User can submit a link.
- Suggested content is not published automatically.
- Admin/reviewer can see the submission.
- Duplicate or invalid links are handled clearly.

---

## 12. Optional Registered Flow — Save Content

### 12.1 Goal

A logged-in user wants to save content for later.

This is optional for MVP.

---

### 12.2 Main Flow

1. User logs in.
2. User searches or browses content.
3. User clicks “Save.”
4. System adds content to saved library.
5. User can access saved content from account area.

---

### 12.3 Acceptance Criteria

The flow is successful when:

- Logged-in user can save content.
- Saved content persists across sessions.
- User can unsave content.
- Public users are prompted to log in or create an account if save is clicked.

---

## 13. Optional Registered Flow — Track Series Progress

### 13.1 Goal

A user wants to continue a series over time.

This is optional for MVP.

---

### 13.2 Main Flow

1. User opens a series.
2. User watches an episode.
3. User marks episode complete or system records completion.
4. Series progress updates.
5. User can return later and resume from next episode.

---

### 13.3 Acceptance Criteria

The flow is successful when:

- User can see completed episodes.
- User can resume a series.
- Progress does not require invasive tracking.
- User can manually update completion status.

---

## 14. Admin Flow 1 — Add New Content Link

### 14.1 Goal

An admin wants to add a new external Islamic content link to the platform.

---

### 14.2 Entry Points

- Admin dashboard
- Content management page
- Review queue
- Suggested links queue

---

### 14.3 Main Flow

1. Admin opens admin dashboard.
2. Admin clicks “Add Content.”
3. Admin pastes a URL.
4. System validates URL.
5. System fetches available metadata if supported.
6. Admin reviews imported metadata.
7. Admin adds or corrects required fields.
8. Admin saves content as draft or sends to review.

---

### 14.4 Imported Metadata

For supported sources, system should attempt to pull:

- Title
- Thumbnail
- Duration
- Channel/source name
- Description
- Published date
- Embed URL

---

### 14.5 Required Admin Fields

Before publishing, content should have:

- Title
- Source URL
- Source platform
- Speaker or source/channel
- Primary topic
- Content type
- Language
- Review status
- Publish status

Recommended:

- Description
- Level
- Tags
- Duration
- Thumbnail
- Series association if applicable

---

### 14.6 Duplicate Handling

If URL already exists:

- System warns admin.
- System links to existing content record.
- Admin can cancel or update existing record if permitted.

---

### 14.7 Acceptance Criteria

The flow is successful when:

- Admin can add a URL.
- Supported metadata is imported.
- Admin can edit metadata.
- Content is not public until published.
- Duplicate links are detected or warned against.

---

## 15. Admin Flow 2 — Enrich Metadata

### 15.1 Goal

Admin needs to classify content so users can discover it correctly.

---

### 15.2 Main Flow

1. Admin opens content draft.
2. Admin reviews imported metadata.
3. Admin assigns topic/category.
4. Admin assigns speaker.
5. Admin assigns content type.
6. Admin assigns level.
7. Admin adds tags.
8. Admin links to a series if applicable.
9. Admin writes or edits description.
10. Admin saves changes.

---

### 15.3 AI-Assisted Metadata

If AI assistance is used, the system may suggest:

- Summary
- Topic
- Tags
- Content type
- Level
- Language
- Series possibility

However, human review remains required before publishing.

---

### 15.4 Acceptance Criteria

The flow is successful when:

- Admin can update all required metadata.
- AI suggestions do not auto-publish content.
- Missing required fields are clearly identified.
- Metadata changes are saved correctly.

---

## 16. Reviewer Flow — Review Content for Publishing

### 16.1 Goal

Reviewer determines whether a content item is suitable for public listing.

---

### 16.2 Review Statuses

Recommended statuses:

- Imported
- Needs Review
- Changes Requested
- Reviewed
- Approved
- Published
- Flagged
- Rejected
- Removed

For MVP, this may be simplified to:

- Draft
- Needs Review
- Approved
- Published
- Rejected
- Flagged

---

### 16.3 Main Flow

1. Reviewer opens review queue.
2. Reviewer selects content item.
3. Reviewer reviews source, title, speaker, description, and tags.
4. Reviewer watches enough of the content or checks source context as needed.
5. Reviewer approves, rejects, flags, or requests changes.
6. System stores review decision and notes.
7. Approved content becomes eligible for publishing.

---

### 16.4 Review Criteria

Reviewer checks:

- Is the content Islamic in nature?
- Is the title/description accurate?
- Is the speaker/source clearly identified?
- Is the topic tagging appropriate?
- Is the content type accurate?
- Is the content suitable for the platform’s scope?
- Does the content raise concerns requiring escalation?
- Is the source URL working?
- Is the content from an official or acceptable source?
- Does the item need disclaimers or context?

---

### 16.5 Reviewer Notes

Reviewer notes may include:

- Reason for approval
- Reason for rejection
- Concerns found
- Requested metadata corrections
- Escalation recommendation
- Source verification comments

Reviewer notes should be internal by default.

---

### 16.6 Acceptance Criteria

The flow is successful when:

- Reviewer can see items needing review.
- Reviewer can approve/reject/flag/request changes.
- Review decision is stored.
- Rejected content is not publicly visible.
- Published content has passed minimum required review.

---

## 17. Admin Flow 3 — Publish Content

### 17.1 Goal

Admin publishes approved content to the public platform.

---

### 17.2 Main Flow

1. Admin opens approved content item.
2. Admin confirms required metadata is complete.
3. Admin sets publish status to public.
4. System publishes content.
5. Content becomes visible in search, topic pages, speaker pages, and series pages.

---

### 17.3 Publishing Rules

Content should not publish if:

- Required metadata is missing.
- Review status is not approved.
- Source URL is invalid.
- Content is flagged or rejected.
- Speaker/source is unresolved when required.
- Topic/category is missing.

---

### 17.4 Acceptance Criteria

The flow is successful when:

- Only eligible content can be published.
- Published content appears in public discovery areas.
- Admin can unpublish content if needed.
- Publishing action is auditable.

---

## 18. Admin Flow 4 — Create or Edit Speaker

### 18.1 Goal

Admin creates a speaker profile so content can be organized properly.

---

### 18.2 Main Flow

1. Admin opens speaker management.
2. Admin clicks “Create Speaker.”
3. Admin enters speaker details.
4. Admin adds official links if available.
5. Admin saves profile.
6. Admin associates content with speaker.

---

### 18.3 Required Fields

- Name
- Display status
- Language if known

Recommended:

- Bio
- Institution/affiliation
- Official website
- Official channel
- Country/region if useful
- Notes for internal use

---

### 18.4 Acceptance Criteria

The flow is successful when:

- Admin can create speaker profile.
- Admin can edit speaker profile.
- Content can be associated with speaker.
- Public profile avoids overstated authority claims.

---

## 19. Admin Flow 5 — Create or Edit Topic

### 19.1 Goal

Admin organizes the knowledge taxonomy.

---

### 19.2 Main Flow

1. Admin opens topic management.
2. Admin creates or edits topic.
3. Admin assigns parent category if applicable.
4. Admin writes topic description.
5. Admin saves topic.
6. Topic becomes available for content tagging and public browsing if published.

---

### 19.3 Required Fields

- Topic name
- Slug
- Parent category if applicable
- Visibility status

Recommended:

- Description
- Related topics
- Display order
- Featured content/series

---

### 19.4 Acceptance Criteria

The flow is successful when:

- Admin can create topics.
- Topics can be nested under categories.
- Topics can be assigned to content.
- Public topic pages only show published topics.

---

## 20. Admin Flow 6 — Create or Edit Series

### 20.1 Goal

Admin organizes related content into a structured learning sequence.

---

### 20.2 Main Flow

1. Admin opens series management.
2. Admin creates new series.
3. Admin enters title, description, speaker, topic, level, and language.
4. Admin adds episodes.
5. Admin orders episodes.
6. Admin saves series.
7. Series becomes public when published.

---

### 20.3 Episode Ordering

Admin should be able to:

- Add content item to series
- Remove content item from series
- Reorder episodes
- Set episode number
- Mark missing episodes if needed

---

### 20.4 Acceptance Criteria

The flow is successful when:

- Admin can create a series.
- Admin can add existing content to series.
- Admin can order episodes.
- Public users can view series and episodes in order.
- Series does not show unpublished episodes publicly.

---

## 21. Flagged Content Flow

### 21.1 Goal

Users or internal reviewers identify content that may need correction, removal, or review.

---

### 21.2 User-Reported Flow

1. User clicks “Report issue” on content page.
2. System opens report form.
3. User selects issue type.
4. User optionally adds note.
5. System submits report.
6. Content remains public unless severity requires auto-unpublish.
7. Admin/reviewer reviews report.

---

### 21.3 Issue Types

- Broken link
- Wrong speaker
- Wrong topic
- Inaccurate title/description
- Embed not working
- Concern about content
- Duplicate content
- Other

---

### 21.4 Admin Review Flow

1. Admin opens flagged content queue.
2. Admin reviews issue.
3. Admin updates metadata, dismisses report, unpublishes, or escalates.
4. System stores action taken.

---

### 21.5 Acceptance Criteria

The flow is successful when:

- Users can report issues.
- Reports do not automatically create public accusations.
- Admins can review and resolve reports.
- Serious concerns can lead to unpublishing.

---

## 22. Error and Edge Case Flows

### 22.1 Invalid URL

If admin or user submits invalid URL:

- Show validation message.
- Do not save as content.
- Allow correction.

---

### 22.2 Duplicate URL

If URL already exists:

- Show duplicate warning.
- Link to existing record.
- Prevent accidental duplicate publishing.

---

### 22.3 Removed External Video

If source video is deleted or private:

- Embedded player fails.
- System should show fallback message.
- Admin should be able to mark content as broken.
- Public page may remain hidden until fixed.

---

### 22.4 Speaker Unknown

If speaker is unclear:

- Content can remain draft.
- Admin can use source/channel temporarily.
- Content should not imply a named scholar incorrectly.

---

### 22.5 Topic Unclear

If topic is unclear:

- Admin should assign broad category.
- Reviewer may request metadata changes.
- Avoid over-tagging.

---

### 22.6 Sensitive Content

Some topics may need special handling, such as:

- Marriage conflict
- Divorce
- Abuse
- Mental health
- Takfir
- Political conflict
- Sectarian disputes
- Financial rulings
- Medical issues
- Legal issues

For MVP, such content may be included only with careful review and clear framing.

---

## 23. Navigation Flow

### 23.1 Primary Navigation

Recommended MVP navigation:

- Home
- Topics
- Speakers
- Series
- Suggest a Resource
- Search

Optional:

- Saved
- Login
- Admin

---

### 23.2 Footer Navigation

Recommended footer:

- About Maktabah
- Content Policy
- Suggest a Resource
- Contact
- Terms
- Privacy
- Source Attribution

---

## 24. Mobile Flow Considerations

Maktabah should be mobile-friendly from MVP.

Mobile requirements:

- Search bar remains easy to access.
- Cards are readable.
- Filters collapse into drawer or accordion.
- Video embed fits screen.
- Topic browsing is simple.
- Admin flows may be desktop-prioritized, but should not be unusable on tablet.

---

## 25. Accessibility Flow Considerations

MVP should support:

- Keyboard navigation
- Clear focus states
- Sufficient contrast
- Readable font sizes
- Descriptive button labels
- Alt text for thumbnails where appropriate
- Semantic headings
- Screen-reader-friendly forms

---

## 26. Analytics Events

Analytics should measure whether the product helps users find beneficial content, not just whether it maximizes engagement.

Recommended events:

- Search performed
- Search result clicked
- Filter applied
- Topic viewed
- Speaker viewed
- Series viewed
- Content viewed
- Original source opened
- Suggest resource submitted
- No results returned
- Broken link reported
- Admin content added
- Content approved
- Content published

Avoid optimizing for addictive metrics such as infinite scroll depth or autoplay continuation.

---

## 27. MVP Success Metrics by Flow

### Search Flow

- Users can find relevant content in under 30 seconds.
- Search result click-through rate indicates relevance.
- No-result rate decreases over time as taxonomy improves.

### Topic Flow

- Users can move from broad category to specific topic easily.
- Topic pages lead to content views.

### Speaker Flow

- Users can find known speakers quickly.
- Speaker pages help users discover organized content.

### Series Flow

- Users can start structured learning paths.
- Series pages reduce random browsing.

### Admin Flow

- Admin can add and classify content quickly.
- Content can move from URL to published record without engineering help.

### Review Flow

- Content is not public until reviewed.
- Flagged or concerning items can be handled responsibly.

---

## 28. Out of Scope for MVP User Flows

The following should not be included in MVP unless explicitly approved:

- Public video uploads
- Public creator dashboards
- Comments
- Likes/dislikes
- Public ratings
- Debate forums
- Livestreaming
- Native video hosting
- AI fatwa assistant
- Open public publishing
- Complex gamification
- Social following feeds
- Autoplay recommendation engine
- Direct monetization features
- In-app messaging

These features may create moderation, governance, spiritual, legal, or product complexity before the core discovery value is proven.

---

## 29. Recommended First Build Flow Priority

Build flows in this order:

1. Admin add content
2. Admin metadata enrichment
3. Reviewer approval
4. Publish content
5. Public search
6. Content detail page
7. Browse topics
8. Browse speakers
9. Browse series
10. Suggest a link
11. Flag/report issue
12. Optional saved content

The reason admin flows come first is simple: the public experience depends on a clean, searchable, well-tagged content library.

---

## 30. Implementation Notes for Claude Code / Codex

When implementing from this document:

- Do not create public upload features.
- Do not create comments or social features.
- Do not auto-publish AI-generated metadata.
- Keep content states explicit.
- Keep public discovery focused and clean.
- Make admin curation efficient.
- Use clear database relationships between content, topics, speakers, series, and reviews.
- Treat review status and publish status as separate concepts.
- Public users should only see published content.
- Build search and filters around structured metadata first.
- Design for future transcripts and semantic search, but do not require them in MVP.

---

## 31. Open Questions

These should be answered before or during MVP build:

1. Will MVP require user accounts?
2. Will save/bookmark be included in MVP?
3. Who has authority to approve content?
4. What is the first approved speaker/institution list?
5. What platforms are supported at launch?
6. Will embedded playback be default, or outbound links only?
7. Will the platform support only English at launch?
8. How will duplicate content be handled across multiple uploads?
9. What is the minimum review standard before publishing?
10. What is the initial taxonomy size?
11. Will there be a public content policy page at launch?
12. Who receives suggested resource submissions?
13. Will reviewer notes be auditable?
14. Will sensitive topics require additional review?
15. What is the policy for disputed content?

---

## 32. Final MVP Flow Statement

The Maktabah MVP succeeds when a Muslim can arrive with a sincere learning need, search or browse without distraction, evaluate the source and topic clearly, and reach beneficial Islamic content quickly — while admins and reviewers can responsibly curate the library with amanah.

The platform should begin as a curated discovery layer, not a social platform, not a debate arena, and not a replacement for qualified scholarship.

Its first duty is to organize access to beneficial knowledge with clarity, restraint, and trust.
