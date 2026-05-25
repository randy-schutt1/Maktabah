# Topics Taxonomy: Balanced Library

## Goal

Make the Topics page feel like a clear Islamic knowledge library instead of a mixed beginner path, topic list, and one-off import bucket. The New Muslim list remains unchanged.

## Current Problem

The database currently mixes multiple category systems:

- `The Qur'an` and `Qur'an & Tafsir`
- `Family` and `Family Life`
- `Foundations` and `Belief & Faith`
- `Daily Life`, `Finance & Work`, and `Advanced Studies`

Some newer topics also have videos assigned but stale `content_count` values of `0`, which makes the page look broken even when the topic page has content.

## Approved Direction

Use a balanced library taxonomy for all users, while keeping the New Muslim path as a prominent entry point.

## Canonical Category Groups

1. `Start Here`
2. `Qur'an & Tafsir`
3. `Prophet, Hadith & Companions`
4. `Belief & Creed`
5. `Worship & Practice`
6. `Character & Spiritual Growth`
7. `Family & Society`
8. `Daily Life & Finance`
9. `Learning & Islamic Sciences`

## Topic Mapping

### Start Here

- `new-muslim` -> `Start Here`

Do not alter the curated New Muslim series or reorder its videos.

### Qur'an & Tafsir

- `quran`
- `juz-tabarak`
- `surah-mulk`
- `surah-baqarah`
- `full-quran`
- `surah-ya-seen`
- `surah-waqiah`
- `surah-rahman`
- `surah-yusuf`
- `numbers-in-the-quran`

### Prophet, Hadith & Companions

- `seerah`
- `hadiths`
- `early-muslims`
- `women`

`women` currently contains Mothers of the Believers content, so it belongs with Prophet-era biography until there is a broader women-focused content set.

### Belief & Creed

- `aqeedah`
- `aqidah-tahawiyyah`

### Worship & Practice

- `ibadah`
- `dua`
- `arafah-and-dhul-hijjah`
- `slaughter-and-qurbani`

### Character & Spiritual Growth

- `family-and-character`
- `against-the-shaytan`
- `sins-and-repentance`

`family-and-character` contains marriage and parenting, but it also contains many tazkiyah, patience, gratitude, sincerity, and heart-disease resources. Until those are split into smaller topics, this group is more honest than keeping all of it under Family.

### Family & Society

- `islam-for-kids`
- `islam-for-teens`
- `for-women`

### Daily Life & Finance

- `dawah`
- `halal-living-and-finance`
- `islam-and-money`
- `business-in-islam`
- `finance-in-islam`

### Learning & Islamic Sciences

- `arabic`
- `islamic-history`
- `books-and-study-resources`
- `scholars-and-imams`

## Display Copy Guidelines

- Use learner-friendly labels without flattening serious subjects.
- Prefer stable library nouns over vague progression labels.
- Keep topic descriptions concrete: what the user will find there, not abstract marketing language.
- Avoid showing empty-looking categories when content exists.

## Verification Criteria

- Topics page shows the canonical groups in the approved order.
- The New Muslim list remains unchanged.
- No category group names outside the canonical list appear on the public Topics page.
- Topic resource counts match published content assigned to each topic.
- Every topic link on `/topics` resolves to a non-404 topic page.
- Search by topic still finds the same topic pages after regrouping.
