# ROADMAP.md

# Maktabah — Product Roadmap

**Product:** Maktabah  
**Working Description:** A curated Islamic knowledge discovery platform that helps Muslims find reliable Islamic lectures, khutbahs, series, reminders, courses, and educational resources without being pulled into algorithmic distraction.  
**Document Type:** Product Roadmap  
**Version:** 1.0  
**Status:** Draft for planning and execution  
**Primary Audience:** Founder, product team, engineering, design, content operations, reviewers, advisors, and future contributors  

---

## 1. Purpose of This Document

This roadmap defines the phased path for building Maktabah from an initial curated MVP into a durable Islamic knowledge infrastructure platform.

The roadmap is designed to prevent premature complexity. Maktabah should not begin as a social network, native video platform, or AI fatwa tool. It should begin as a focused, trustworthy discovery layer for Islamic knowledge.

This document answers:

- What should be built first?
- What should wait?
- What are the milestones?
- What must be true before moving to the next phase?
- What risks should be managed at each stage?
- How does the platform grow without compromising amanah?

This roadmap should be used alongside:

- `BRD.md`
- `MVP_SPEC.md`
- `USER_FLOWS.md`
- `DATA_MODEL.md`
- `CONTENT_GOVERNANCE.md`

---

## 2. Product North Star

Maktabah should help a Muslim move from a sincere learning need to beneficial Islamic knowledge quickly, clearly, and without algorithmic distraction.

The long-term north star:

> A trusted, curated Islamic knowledge discovery and learning platform organized by topic, speaker, source, series, and learning path.

The MVP north star:

> Can a Muslim find a relevant, reviewed Islamic lecture or series in under 30 seconds without searching YouTube directly?

---

## 3. Strategic Product Positioning

Maktabah is not “Muslim YouTube.”

Maktabah is:

- A curated Islamic knowledge library
- A discovery layer over trusted external resources
- A search and taxonomy platform
- A series and learning pathway organizer
- A content governance system
- A future foundation for transcripts, study tools, and institutional publishing

Maktabah is not:

- A public upload platform at launch
- A social network
- A comment/debate platform
- A fatwa engine
- A popularity leaderboard
- A replacement for scholars
- A native video hosting business in MVP
- A short-form dopamine feed

---

## 4. Roadmap Principles

All roadmap decisions should follow these principles:

1. **Amanah before scale**  
   Do not grow faster than the content governance can handle.

2. **Curation before automation**  
   Use AI to assist, not to publish or decide religious quality.

3. **Discovery before creation**  
   Start by organizing existing content before hosting native content.

4. **Search before social**  
   Solve focused knowledge discovery before adding community features.

5. **Structure before volume**  
   A small well-organized library is better than a large chaotic library.

6. **Source attribution before platform ownership**  
   Respect creators and institutions by linking clearly to original sources.

7. **Learning paths before engagement loops**  
   Help users learn, not endlessly scroll.

8. **Governance before controversial topics**  
   Sensitive content requires review maturity.

9. **Simple MVP before ambitious ecosystem**  
   Build the core loop first.

10. **Trust before monetization**  
   Monetization should not compromise religious integrity.

---

## 5. Roadmap Overview

The roadmap is divided into phases:

| Phase | Name | Main Goal |
|---|---|---|
| Phase 0 | Concept and Governance Foundation | Define vision, scope, taxonomy, standards |
| Phase 1 | MVP Build | Build curated link library with search and admin tools |
| Phase 2 | Private Alpha | Seed content, test discovery, refine admin workflow |
| Phase 3 | Public Beta | Open to public users with reviewed library and feedback |
| Phase 4 | Learning Experience | Add accounts, saves, progress, learning paths |
| Phase 5 | Search Intelligence | Add transcripts, summaries, semantic search |
| Phase 6 | Institution and Creator Portal | Allow trusted partners to manage content under review |
| Phase 7 | Knowledge Graph | Connect content to topics, references, paths, and study tools |
| Phase 8 | Sustainable Platform | Mature governance, operations, monetization, partnerships |

---

## 6. Phase 0 — Concept and Governance Foundation

### 6.1 Goal

Establish the strategic foundation before development begins.

This phase prevents the product from drifting into an overbuilt or under-governed platform.

---

### 6.2 Key Outcomes

By the end of Phase 0, the team should have:

- Clear product vision
- Clear MVP definition
- Defined target users
- Initial taxonomy
- Content governance policy
- Data model
- User flows
- MVP feature boundaries
- Initial review standards
- Initial seed content plan
- Product name and positioning direction

---

### 6.3 Core Documents

Phase 0 documents:

- `BRD.md`
- `MVP_SPEC.md`
- `USER_FLOWS.md`
- `DATA_MODEL.md`
- `CONTENT_GOVERNANCE.md`
- `ROADMAP.md`

Optional next documents:

- `DESIGN_SPEC.md`
- `TECHNICAL_ARCHITECTURE.md`
- `ADMIN_WORKFLOW.md`
- `SEED_CONTENT_PLAN.md`
- `LAUNCH_CHECKLIST.md`

---

### 6.4 Key Decisions

Decide:

- Product name
- Initial supported languages
- Initial source platforms
- Whether MVP includes user accounts
- Whether MVP includes saved content
- Who can approve content
- Initial topic taxonomy
- Initial speaker/institution list
- Whether videos are embedded or outbound only
- What counts as launch-ready content quality

---

### 6.5 Deliverables

- Product concept document
- BRD
- MVP spec
- Data model
- User flows
- Governance policy
- Roadmap
- Initial seed content spreadsheet or database
- Initial wireframe list

---

### 6.6 Exit Criteria

Phase 0 is complete when:

- The MVP scope is clear.
- The first build can be estimated.
- The content review standard is written.
- The data model is stable enough for implementation.
- The team knows what is intentionally out of scope.
- The first seed topics and content sources are identified.

---

### 6.7 Risks

| Risk | Mitigation |
|---|---|
| Overbuilding before clarity | Freeze MVP scope |
| Weak governance | Complete content policy before launch |
| Unclear taxonomy | Start with fewer categories |
| Product name delays | Use working name until brand phase |
| Too many features | Prioritize search, curation, admin workflow |

---

## 7. Phase 1 — MVP Build

### 7.1 Goal

Build the first working version of Maktabah: a curated external link library with search, browsing, content detail pages, and admin curation tools.

---

### 7.2 MVP Core Loop

The core loop:

1. Admin adds external Islamic content link.
2. Metadata is imported or manually entered.
3. Content is classified by topic, speaker, level, type, and language.
4. Reviewer approves content.
5. Admin publishes content.
6. Public user searches or browses.
7. Public user finds and watches content.

---

### 7.3 Public MVP Features

Public features:

- Home page
- Global search
- Search results page
- Topic directory
- Topic detail pages
- Speaker directory
- Speaker profile pages
- Series directory
- Series detail pages
- Content detail pages
- Embedded video or outbound source link
- Suggest a resource form
- Report issue form
- About page
- Basic content policy page

---

### 7.4 Admin MVP Features

Admin features:

- Admin login
- Admin dashboard
- Add content by URL
- Metadata import where possible
- Manual metadata editor
- Topic management
- Tag management
- Speaker management
- Institution management
- Series management
- Review queue
- Publish/unpublish content
- Suggested resource queue
- Flagged content queue

---

### 7.5 Reviewer MVP Features

Reviewer features:

- Review queue
- Content detail review view
- Approve content
- Reject content
- Request changes
- Flag/escalate content
- Add reviewer notes

---

### 7.6 MVP Data Features

Required:

- Content records
- External source records
- Source platforms
- Topics
- Topic categories
- Tags
- Speakers
- Institutions
- Series
- Series items
- Reviews
- Status history
- Suggestions
- Flags
- Users and roles

---

### 7.7 MVP Search Features

Search should support:

- Title search
- Description search
- Speaker search
- Topic search
- Tag search
- Series search
- Filters by topic, speaker, content type, level, language, duration, platform

Search does not need advanced AI or semantic search in MVP.

---

### 7.8 MVP Non-Functional Requirements

The MVP should be:

- Fast enough for search and browsing
- Mobile-friendly
- Accessible
- Secure for admin routes
- Simple to maintain
- Easy to seed with content
- Easy to deploy
- Built with clean database relationships
- Designed for future transcript/semantic search

---

### 7.9 Explicitly Out of Scope for Phase 1

Do not build:

- Public uploads
- Comments
- Likes/dislikes
- Social feeds
- Native video hosting
- Creator dashboards
- AI fatwa assistant
- Advanced personalization
- Livestreaming
- Complex gamification
- Public discussion boards
- Monetization features
- Mobile app
- Full multilingual interface unless required

---

### 7.10 Suggested Build Order

1. Authentication and roles
2. Database schema
3. Admin content creation
4. Topic/speaker/series management
5. Review and publish workflow
6. Public content detail page
7. Public search
8. Browse topics
9. Browse speakers
10. Browse series
11. Suggest resource flow
12. Report issue flow
13. Basic public pages
14. QA and launch prep

---

### 7.11 Exit Criteria

Phase 1 is complete when:

- Admin can add and publish reviewed content.
- Public users can search and browse published content.
- Public users can view content detail pages.
- Public users can watch embedded content or open source.
- Topic, speaker, and series pages work.
- Suggested resources enter review queue.
- Reported issues enter flag queue.
- Unpublished/rejected content is not public.
- MVP governance rules are enforced in product.

---

## 8. Phase 2 — Private Alpha

### 8.1 Goal

Test the MVP privately with a small group before public launch.

The focus is not growth. The focus is quality, clarity, search usefulness, and operational discipline.

---

### 8.2 Alpha Participants

Potential alpha users:

- Founder
- Internal team
- Trusted Muslim friends/family
- Selected students of knowledge
- Selected imams or teachers
- Selected community members
- Potential reviewers

---

### 8.3 Alpha Content Target

Recommended seed library:

- 30–50 reviewed content items
- 5–10 structured series
- 10–20 speaker/source profiles
- 5–10 major topic categories
- Strong coverage of foundational topics

Prioritize:

- Salah
- Qur’an
- Seerah
- Tawheed/Aqeedah basics
- Tazkiyah
- New Muslim basics
- Marriage/family
- Islamic finance basics
- Ramadan/Hajj if seasonally relevant

---

### 8.4 Alpha Testing Goals

Test:

- Can users find content quickly?
- Are search results relevant?
- Are categories intuitive?
- Are speaker pages helpful?
- Are series pages clear?
- Is metadata understandable?
- Are source labels clear?
- Does the product feel trustworthy?
- Does the admin workflow feel manageable?
- Are review statuses clear?
- Are any governance concerns appearing?

---

### 8.5 Alpha Feedback Questions

Ask users:

1. What were you trying to learn?
2. Did you find something useful?
3. How long did it take?
4. Was the content clearly labeled?
5. Did you trust the source information?
6. Were the topics easy to understand?
7. Did anything feel confusing?
8. Did anything feel inappropriate or risky?
9. What topic did you expect but not find?
10. Would you use this instead of searching YouTube directly?

---

### 8.6 Alpha Success Criteria

Private alpha is successful when:

- Users can find relevant content in under 30 seconds for common topics.
- Search results feel useful.
- Topic browsing is understandable.
- Admin can add content without engineering help.
- Review workflow is functioning.
- No major governance gaps are discovered.
- Users understand that Maktabah organizes external content.

---

### 8.7 Alpha Risks

| Risk | Mitigation |
|---|---|
| Users expect huge library | Communicate alpha scope |
| Search feels weak | Improve metadata and synonyms |
| Taxonomy confusion | Rename/simplify categories |
| Admin workflow too slow | Improve import/editor UX |
| Content trust concerns | Strengthen labels and policy |

---

## 9. Phase 3 — Public Beta

### 9.1 Goal

Launch Maktabah publicly with a curated library and feedback loops.

This phase tests real-world discovery value while keeping governance tight.

---

### 9.2 Public Beta Requirements

Before beta:

- Public content policy exists.
- Suggest resource flow works.
- Report issue flow works.
- Review workflow works.
- Admin can unpublish quickly.
- Content library has enough depth in core topics.
- Search no-result states are helpful.
- No public uploads.
- No comments.
- Clear external source attribution.

---

### 9.3 Beta Content Target

Recommended:

- 100–250 reviewed content items
- 15–30 series
- 25–50 speaker/source profiles
- 10–20 topic pages with useful depth
- At least 5 beginner-friendly learning clusters

---

### 9.4 Beta Features

Public beta should include:

- Search
- Browse topics
- Browse speakers
- Browse series
- Content detail pages
- Suggest resource
- Report issue
- About
- Content policy
- Basic analytics

Optional:

- Email capture for updates
- Saved content if accounts are already stable
- Featured beginner paths if review quality is strong

---

### 9.5 Beta Success Metrics

Measure:

- Searches per visitor
- Search result click-through
- No-result rate
- Topic page engagement
- Series page engagement
- Resource suggestions submitted
- Reports/flags submitted
- Broken link reports
- Percentage of complete metadata
- Percentage of content from official sources
- Return visits

Quality metrics matter more than vanity metrics.

---

### 9.6 Beta Governance Requirements

During beta:

- Review all suggested resources before publishing.
- Check flags promptly.
- Avoid sensitive content unless properly reviewed.
- Avoid public drama and debates.
- Keep content policy visible.
- Do not add social features in response to growth pressure.
- Document major governance decisions.

---

### 9.7 Exit Criteria

Phase 3 is complete when:

- Public users are finding useful resources.
- The platform has enough content depth to justify repeat use.
- Admin/reviewer workflow is sustainable.
- Governance concerns are manageable.
- There is clear evidence of product value.
- The team knows what learning features users actually need next.

---

## 10. Phase 4 — Learning Experience

### 10.1 Goal

Move from content discovery to guided learning.

This phase adds user accounts, saved content, progress tracking, and learning paths if not already included.

---

### 10.2 Features

Potential features:

- User accounts
- Save/bookmark content
- Save series
- Mark content complete
- Resume series
- Learning path pages
- Beginner pathways
- Continue learning section
- Personal library
- Recommended next resource based on path, not addiction
- Email reminders for saved series, if appropriate

---

### 10.3 Learning Paths

Initial learning paths may include:

- Start Learning Islam
- Foundations of Salah
- Beginner Seerah
- Qur’an Reflection Basics
- Tazkiyah Foundations
- Ramadan Preparation
- Islamic Finance Basics
- Marriage Preparation
- New Muslim Starter Path

---

### 10.4 Learning Path Governance

Learning paths must be reviewed.

A learning path should:

- Have a clear goal
- Be level-appropriate
- Avoid confusing contradictions for beginners
- Prefer complete series
- Use qualified sources where needed
- Avoid sensitive advanced topics unless clearly framed
- Include prerequisites if necessary

---

### 10.5 Exit Criteria

Phase 4 is complete when:

- Users can save and resume content.
- Users can follow structured learning paths.
- Series progress works.
- Learning features help users learn without becoming addictive.
- Governance process for learning paths exists.

---

## 11. Phase 5 — Search Intelligence

### 11.1 Goal

Make Maktabah more useful by enabling deeper search inside content.

This is where the platform begins to become significantly more valuable than simple link aggregation.

---

### 11.2 Features

Potential features:

- Transcript import
- Transcript generation
- Transcript review
- Search inside lectures
- Timestamped search results
- AI-assisted summaries
- Key points
- Study notes
- Related content based on transcript meaning
- Semantic search
- “Find where this topic is discussed”
- AI-assisted metadata improvement

---

### 11.3 AI Boundaries

AI may assist with:

- Summaries
- Tags
- Topic suggestions
- Search relevance
- Transcript highlights
- Study notes
- Question generation for review

AI may not:

- Issue fatwas
- Replace scholars
- Publish unreviewed religious conclusions
- Rank scholars by religious authority
- Decide what is Islamically correct
- Present generated answers as independent rulings

---

### 11.4 Transcript Governance

Transcript-related features require governance because transcription errors can distort religious meaning.

Rules:

- Auto-generated transcripts should be labeled.
- Sensitive content transcripts should be reviewed before use in public AI summaries.
- AI summaries should cite source content and timestamps where possible.
- Arabic terms and Qur’an/hadith references require care.
- Users should be directed back to source content.

---

### 11.5 Exit Criteria

Phase 5 is complete when:

- Users can search within transcripts.
- Timestamped results are useful.
- AI summaries are reviewed or clearly labeled.
- Search quality improves measurably.
- Governance boundaries remain intact.

---

## 12. Phase 6 — Institution and Creator Portal

### 12.1 Goal

Allow trusted institutions, masajid, and creators to manage their content presence without opening the platform to uncontrolled publishing.

This phase should only happen after review workflows are mature.

---

### 12.2 Features

Potential features:

- Institution accounts
- Creator/institution profiles
- Submit content for review
- Manage official links
- Organize series
- Upload transcripts
- Suggest metadata corrections
- View content status
- Request removals or updates
- Partner dashboard

---

### 12.3 Governance Requirements

Institution/creator submissions should:

- Enter review queue
- Not auto-publish by default
- Be tied to verified accounts
- Be source-attributed
- Maintain Maktabah taxonomy standards
- Allow admin override where necessary

---

### 12.4 Partner Eligibility

Potential partners:

- Masajid
- Islamic institutes
- Educational organizations
- Official scholar/speaker teams
- Publishers
- Dawah organizations
- Podcast producers

---

### 12.5 Exit Criteria

Phase 6 is complete when:

- Verified partners can submit/manage content.
- Admin retains publishing control.
- Partner workflow reduces admin burden.
- Source quality improves.
- Governance remains manageable.

---

## 13. Phase 7 — Islamic Knowledge Graph

### 13.1 Goal

Build a connected knowledge structure across topics, content, series, references, speakers, and learning paths.

This is the long-term infrastructure opportunity.

---

### 13.2 Features

Potential features:

- Topic relationship graph
- Prerequisite mapping
- Qur’an references
- Hadith references
- Book references
- Scholar/source references
- Cross-content concept linking
- Related lectures by concept
- Learning dependency maps
- “Start here” guidance by topic
- Concept pages for Islamic terms
- Arabic term glossary

---

### 13.3 Example Knowledge Graph Connections

A topic like `Salah` may connect to:

- Wudu
- Khushu
- Fiqh of prayer
- Prayer times
- Congregational prayer
- Mistakes in salah
- Duas after salah
- Hadith references
- Beginner series
- Advanced fiqh discussions
- Children’s learning resources

---

### 13.4 Governance Requirements

Knowledge graph content needs review because it can imply religious structure and prioritization.

Rules:

- Do not connect topics carelessly.
- Be cautious with disputed matters.
- Mark advanced or sensitive areas clearly.
- Use qualified review for references.
- Avoid presenting a single pathway as the only valid path unless appropriate.

---

### 13.5 Exit Criteria

Phase 7 is complete when:

- Topics have meaningful relationships.
- Users can navigate from basic to advanced learning.
- References are connected responsibly.
- Learning paths become more intelligent.
- The platform feels like knowledge infrastructure, not a video directory.

---

## 14. Phase 8 — Sustainable Platform

### 14.1 Goal

Make Maktabah operationally, financially, and institutionally durable.

This phase focuses on sustainability without compromising trust.

---

### 14.2 Sustainability Areas

- Governance maturity
- Reviewer training
- Content operations
- Partnerships
- Technical reliability
- Legal/copyright process
- Data quality
- Community trust
- Funding model
- Ethical monetization
- Long-term maintenance

---

### 14.3 Possible Monetization Models

Monetization must be handled carefully.

Potential models:

- Donations
- Sponsorship from aligned institutions
- Grants
- Premium organizational tools
- Paid institution dashboards
- White-label libraries for masajid/institutes
- Ethical subscription for advanced study tools
- Supporter memberships

Avoid or be cautious with:

- Ads that distract from Islamic learning
- Sponsorships that influence content ranking
- Paywalling essential beginner knowledge
- Selling user attention
- Promoting controversial content for traffic
- Monetizing fatwa-like AI tools

---

### 14.4 Governance Maturity

At this stage, consider:

- Advisory board
- Formal content policy
- Public transparency reports
- Reviewer training
- Takedown process
- Copyright response process
- Sensitive-topic review panel
- AI review guidelines
- Partner verification process

---

### 14.5 Exit Criteria

Phase 8 is successful when:

- Maktabah can operate consistently.
- Content quality improves over time.
- Trust is preserved.
- Funding does not distort the mission.
- The platform has clear institutional relationships.
- Users see it as a reliable Islamic learning utility.

---

## 15. Timeline Model

This roadmap should be milestone-driven, not date-driven.

However, a possible execution model:

| Stage | Approximate Duration | Focus |
|---|---:|---|
| Phase 0 | 1–3 weeks | Documents, scope, governance |
| Phase 1 | 4–8 weeks | MVP build |
| Phase 2 | 2–4 weeks | Private alpha |
| Phase 3 | 4–12 weeks | Public beta |
| Phase 4 | 4–8 weeks | Learning features |
| Phase 5 | 8–16 weeks | Transcripts and search intelligence |
| Phase 6 | 8–16 weeks | Partner portal |
| Phase 7 | Ongoing | Knowledge graph |
| Phase 8 | Ongoing | Sustainability |

These are planning estimates only. The better standard is readiness, not speed.

---

## 16. Milestone Checklist

### 16.1 Milestone 1 — Product Foundation Complete

- [ ] Product vision written
- [ ] MVP scope written
- [ ] User flows written
- [ ] Data model written
- [ ] Governance document written
- [ ] Roadmap written
- [ ] Initial taxonomy drafted
- [ ] Out-of-scope list agreed
- [ ] Initial seed content sources identified

---

### 16.2 Milestone 2 — Admin Library System Working

- [ ] Admin login works
- [ ] Add content by URL works
- [ ] Metadata can be edited
- [ ] Topics can be assigned
- [ ] Speakers can be assigned
- [ ] Tags can be assigned
- [ ] Series can be created
- [ ] Review status can be changed
- [ ] Publish status can be changed
- [ ] Draft content is hidden publicly

---

### 16.3 Milestone 3 — Public Discovery Working

- [ ] Home page works
- [ ] Search works
- [ ] Filters work
- [ ] Topic pages work
- [ ] Speaker pages work
- [ ] Series pages work
- [ ] Content detail pages work
- [ ] Embedded or outbound playback works
- [ ] Public visibility rules work

---

### 16.4 Milestone 4 — Governance Workflow Working

- [ ] Review queue works
- [ ] Reviewer decisions are stored
- [ ] Rejected content is hidden
- [ ] Published content requires approval
- [ ] Suggested resources enter review queue
- [ ] Flag/report flow works
- [ ] Status history is recorded
- [ ] Internal notes are not public

---

### 16.5 Milestone 5 — Private Alpha Ready

- [ ] 30–50 content items reviewed
- [ ] 5–10 series created
- [ ] 10–20 speaker/source profiles created
- [ ] 5–10 topic categories created
- [ ] Search tested
- [ ] Mobile experience tested
- [ ] Admin workflow tested
- [ ] Feedback form/process ready

---

### 16.6 Milestone 6 — Public Beta Ready

- [ ] 100+ reviewed content items
- [ ] Public content policy page
- [ ] Report issue flow
- [ ] Suggest resource flow
- [ ] No unresolved critical governance issues
- [ ] Basic analytics
- [ ] Broken link handling
- [ ] Launch announcement plan
- [ ] Support/contact path

---

## 17. Team and Role Roadmap

### 17.1 MVP Roles

Minimum roles:

- Founder/product owner
- Developer or AI coding workflow
- Designer or design system owner
- Content admin
- Reviewer
- Technical maintainer

One person can hold multiple roles early, but the responsibilities should remain distinct.

---

### 17.2 Growth Roles

As the platform grows:

- Content operations lead
- Reviewer coordinator
- Scholarly advisor
- Partner/institution manager
- Search/data quality lead
- AI governance lead
- Community support
- Legal/copyright advisor

---

## 18. Technical Roadmap

### 18.1 MVP Technical Stack Goals

The stack should support:

- Fast web app development
- Relational data model
- Authentication
- Admin dashboard
- Public search
- External embeds
- Metadata import
- Role-based access
- Future vector search
- Future transcripts

---

### 18.2 MVP Technical Features

Required:

- Database
- Auth
- Admin UI
- Public UI
- Search
- Filtering
- External source storage
- Review workflow
- Suggestion form
- Flag form
- Deployment
- Backups

---

### 18.3 Future Technical Features

Later:

- Transcript storage
- Semantic search
- Vector embeddings
- AI summaries
- Partner portal
- API access
- Advanced analytics
- Multilingual search
- Mobile app
- Content quality scoring
- Recommendation engine with governance controls

---

## 19. Design Roadmap

### 19.1 MVP Design Goals

Design should feel:

- Calm
- Trustworthy
- Clean
- Knowledge-focused
- Non-addictive
- Respectful
- Easy to search
- Easy to browse
- Mobile-friendly

---

### 19.2 MVP Screens

Design these first:

1. Home/search page
2. Search results page
3. Content detail page
4. Topic directory
5. Topic detail page
6. Speaker directory
7. Speaker profile
8. Series directory
9. Series detail page
10. Suggest resource form
11. Report issue form
12. Admin dashboard
13. Add/edit content form
14. Review queue
15. Series editor

---

### 19.3 Future Design Screens

Later:

- User library
- Saved content
- Learning path page
- Continue learning
- Transcript view
- Study notes
- Partner dashboard
- Institution profile manager
- Advanced search
- Knowledge graph visualization

---

## 20. Content Roadmap

### 20.1 Seed Content Strategy

Do not begin by importing thousands of videos.

Begin with carefully selected content around foundational categories.

Recommended initial categories:

- Foundations of Islam
- Salah
- Qur’an
- Seerah
- Tazkiyah
- Marriage and Family
- Islamic Finance Basics
- New Muslim Resources
- Ramadan/Hajj seasonal content
- Youth and Parenting

---

### 20.2 Seed Content Targets

Private alpha:

- 30–50 reviewed content items
- 5–10 series
- 10–20 speakers/sources

Public beta:

- 100–250 reviewed content items
- 15–30 series
- 25–50 speakers/sources

Post-beta:

- 500+ reviewed content items
- 50+ series
- 100+ speakers/sources
- Multilingual expansion if operationally ready

---

### 20.3 Content Quality Focus

Prioritize:

- Foundational learning
- Series over scattered clips
- Official sources
- Beginner-friendly resources
- Clear metadata
- Durable topics
- Community utility

Avoid prioritizing:

- Viral clips
- Debate content
- Controversy
- Reaction videos
- Short-form drama
- Overly advanced disputes for general users

---

## 21. Governance Roadmap

### 21.1 MVP Governance

- Written content policy
- Review statuses
- Publish statuses
- Manual review
- Suggestion queue
- Flag queue
- No public uploads
- No comments
- No AI fatwa
- Source attribution

---

### 21.2 Beta Governance

- Public content policy
- Removal/takedown process
- Reviewer notes
- Status history
- Sensitive-topic escalation
- Basic reviewer guide
- Clear speaker labels

---

### 21.3 Mature Governance

- Advisory board
- Reviewer training
- Institutional verification
- AI review policy
- Transcript review policy
- Sensitive-topic panel
- Public transparency reporting
- Copyright workflow

---

## 22. Analytics Roadmap

### 22.1 MVP Analytics

Track:

- Searches
- Search result clicks
- No-result searches
- Content views
- Topic views
- Speaker views
- Series views
- Suggest resource submissions
- Report issue submissions
- Admin content created
- Content approved
- Content published

---

### 22.2 Quality Analytics

Track:

- Metadata completeness
- Broken links
- Duplicate records
- Flag resolution time
- Suggestion review time
- Percentage of content from official sources
- Percentage of content with series association
- Search relevance feedback

---

### 22.3 Avoided Analytics Goals

Avoid optimizing primarily for:

- Infinite scroll depth
- Rage clicks
- Controversial shares
- Autoplay watch time
- Vanity popularity
- Addictive return loops

---

## 23. Risk Roadmap

### 23.1 Early Risks

| Risk | Phase | Mitigation |
|---|---|---|
| Overbuilding | 0–1 | Freeze MVP scope |
| Weak taxonomy | 0–2 | Start small and revise |
| Poor search | 1–3 | Improve metadata and synonyms |
| Admin burden | 1–3 | Streamline import workflow |
| Trust concerns | 1–3 | Clear source labels and governance |

---

### 23.2 Growth Risks

| Risk | Phase | Mitigation |
|---|---|---|
| Too much user-submitted content | 3–6 | Review queue and prioritization |
| Sensitive content issues | 3–7 | Escalation process |
| Speaker controversy | 3–7 | Careful labels, no debate features |
| Copyright complaints | 3–8 | Takedown process |
| AI overreach | 5–8 | Strict AI boundaries |
| Monetization pressure | 8 | Mission-aligned funding rules |

---

## 24. Decision Gates

Before moving from one phase to the next, answer the gate questions.

### 24.1 Gate: MVP Build → Private Alpha

- Can admins add content without engineering help?
- Are public pages working?
- Is unpublished content hidden?
- Does search return useful results?
- Is review workflow functioning?

### 24.2 Gate: Private Alpha → Public Beta

- Did users find relevant content?
- Are common searches covered?
- Is taxonomy understandable?
- Are governance issues manageable?
- Is there enough content depth?

### 24.3 Gate: Public Beta → Learning Features

- Are users returning?
- Are users asking to save/resume?
- Are series being used?
- Do users want guided pathways?
- Is the core discovery loop proven?

### 24.4 Gate: Learning Features → Search Intelligence

- Is there enough content to justify deeper search?
- Are transcripts available or feasible?
- Is AI governance ready?
- Can summaries be reviewed?
- Will semantic search solve real user problems?

### 24.5 Gate: Search Intelligence → Partner Portal

- Is content workflow mature?
- Are partner requests real?
- Can submissions be reviewed reliably?
- Can verification be managed?
- Will partners improve quality?

---

## 25. Explicit Parking Lot

These ideas may be valuable later but should not distract MVP.

- Native video hosting
- Public creator uploads
- Comments
- User discussion boards
- Livestreams
- Social following feeds
- Mobile app
- AI fatwa assistant
- Public scholar ranking
- Gamified streaks
- Public likes/dislikes
- Monetization
- Marketplace
- Paid courses
- Certificates
- Community groups
- Advanced recommendations
- Full multilingual expansion
- Native podcast hosting
- Children-only app

Keep these parked until the core library, governance, and discovery value are proven.

---

## 26. Recommended Immediate Next Steps

After this roadmap, the next best documents/actions are:

1. Create `TECHNICAL_ARCHITECTURE.md`
2. Create `DESIGN_SPEC.md`
3. Create `ADMIN_WORKFLOW.md`
4. Create `SEED_CONTENT_PLAN.md`
5. Create `LAUNCH_CHECKLIST.md`
6. Build initial database schema
7. Design MVP screens
8. Seed first 30–50 content records
9. Test admin workflow
10. Run private alpha

---

## 27. Roadmap Summary

Maktabah should be built in this order:

1. Define governance and scope.
2. Build curated library infrastructure.
3. Seed a small high-quality content base.
4. Test discovery privately.
5. Launch publicly with restraint.
6. Add learning features only after discovery works.
7. Add transcripts and AI only after governance matures.
8. Add institution/creator tools only after review operations are stable.
9. Build knowledge graph over time.
10. Sustain the platform without compromising trust.

---

## 28. Final Roadmap Guidance

The platform’s long-term value will not come from having the most content. It will come from helping Muslims find the right knowledge, at the right level, from clearly attributed sources, with less distraction and more trust.

Move slowly where trust is at stake. Move quickly where the work is reversible.

Build the foundation with amanah, and let scale follow clarity.
