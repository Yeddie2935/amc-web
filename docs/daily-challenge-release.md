# Daily Challenge V1

## Scope and scheduling

The initial release uses the existing, source-reviewed AMC 8 bank only. Launch epoch: **December 26, 2026, Eastern time**. The same Eastern civil date selects the same question on every device. The cycle has 675 unique archive IDs, with 383 level 2–3 problems. Adjacent questions (including the cycle boundary) differ in category and exam year, and are not reviewed similar-problem pairs. The first 180 days and the entire first cycle are unique. After day 675, repeat the frozen cycle rather than depending on redeployments or the current ordered problem bank. All 675 records were checked against the published catalog, valid choices and answer, written proof, attribution and applicable diagram asset/description.

**Do not regenerate, reorder, shorten, or append to the frozen V1 array.** Day numbers and IDs include the date and exact source ID. The same archived question in a later cycle is a separate daily challenge. Future archive additions do not modify the frozen cycle.

## Future originals or editorial overrides

1. Prepare an independently reviewed original with a unique ID, complete choices, valid answer, worked reasoning, meaningful diagram alts, original content attribution and a canonical review path. Add it to the typed empty `DAILY_ORIGINALS` registry; do not repurpose an existing original ID or edit the content of a released challenge.
2. Add one entry in `DAILY_OVERRIDES` with `date`, `addedOn` (the actual Eastern editorial date), and `ref: {source:"original",originalId:"..." }`. Date must be strictly future at publication. Do not replace or remove any existing override. An archive override is also supported with `ref:{source:"archive",problemId:"..."}`; avoid near-repeat problems and preserve neighbors.
3. Validate the old/new override lists using `validOverrides(newList, archiveIds, originalRegistry, priorList, easternDate())`. Check the candidate against the actual latest main, test the new future date and immediately adjacent dates, and confirm historical mappings are byte-for-byte unchanged. Add original canonical pages only in a separately approved original-content release.
4. Run the schedule, state, sharing, architecture and browser tests listed below. Original example fixture exists only in tests; no original question ships in this V1.

## Local-only state

One scored submission is immutable per date; a late practice attempt counts as a completion but never as timely streak participation. Streak survives until the end of the next available day; it resets if a day is missed. History is isolated from lessons, quick practice, exam attempts and exam history. Storage is versioned and validated; storage denied or read-only degrades to current-tab memory with warning. Cross-tab merge is best effort and earliest recorded submission wins. No accounts, cross-device synchronization, leaderboard, server persistence, competitive security, or assessment of mastery. Device clock is the input; a manipulated clock/storage is not an authenticated record.

Share text contains date, solved/attempted status if applicable, and stable date URL; no answer or identifying fields. The preview never shares a public daily URL. Review destinations are existing published written/animation links, approved lesson mapping or reviewed similar problem links where available.

## SEO and release

Canonical route `/daily`; dated query variants use canonical `/daily` and noindex via functional query metadata and Vercel header. Preview builds noindex with empty sitemap. Only one new canonical/sitemap entry. Daily data is lazy loaded; homepage does not eagerly import the bank or daily manifest. No source question or lesson payload changes and no new analytics instrumentation. Optional future aggregate measurement, only with separate approval: `daily_view`, `daily_submit`, `daily_share`, `daily_review` with non-identifying fields and no selected answers.

Local checks: `node tools/test-daily-schedule.mjs`, `node tools/test-daily-progress.mjs`, `node tools/test-daily-share.mjs`, `npm run build`, `node tools/test-daily-architecture.mjs`, `CHROME_PATH=... node tools/qa-daily.mjs`, `npm run qa:seo:preview`, exam/history and curriculum regression checks. Working standalone preview: `node tools/build-daily-preview.mjs` (actual component with embedded diagrams, no analytics; real date or explicit simulated first-week review). No merge, remote branch, preview deployment or production release without Eddie's explicit approval.
