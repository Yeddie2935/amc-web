# Feature analytics: implementation and release gate

## Existing infrastructure and verified entitlement

The application already imports and renders `@vercel/analytics/react` (the existing Web Analytics pageview pipeline). The owning Vercel team is on **Hobby**, confirmed by the read-only team API on December 27, 2026. [Vercel's Web Analytics pricing and limits](https://vercel.com/docs/analytics/limits-and-pricing) lists 50,000 included monthly events for Hobby, but **Custom Events is not included**. Pro custom events use billable event volume; the [custom events documentation](https://vercel.com/docs/analytics/custom-events) supports recording events from user actions.

The project metadata confirms Web Analytics is enabled. The team has an installed Upstash Marketplace integration, but the project-view integration metadata does not list a connected project or verified storage quota. The existing Daily community release notes also require live storage verification. We did not retrieve credentials, call the live community API, or repurpose its database for sitewide metrics.

No service, upgrade, database, or billable feature has been enabled. No synthetic events were sent to deployment analytics. We do not disguise feature interactions as pageviews or use community submissions as analytics. This means the new feature usage data is **not yet collected in production**; the implementation is ready for explicit future approval of entitlement/cost. Existing production pageviews continue on the canonical site.

## Event dictionary

All event names are fixed in `src/lib/featureAnalytics.ts`; payloads default to **no properties**. Only two events take a fixed enumeration. No student identity, device identifier, problem ID, lesson ID, study plan ID, exam ID, challenge ID, timestamp, exact time, answer, score, streak, free text, share text or URL is explicitly sent.

| Event | Counted when | Properties |
|---|---|---|
| `animation_opened` | An explicitly opened or deep-linked historical animation actually mounts (StrictMode uses the same ref; frames and controls don't increment). An original visual opens via its explicit button. | None |
| `lesson_started` | The first genuine lesson beat is completed. A pageview or rehydrated progress is not a start. | None |
| `lesson_completed` | Last beat completed, after previously incomplete lesson. | None |
| `daily_submitted` | A new valid, on-day submission is accepted locally (includes unsaved in-memory work, excludes archive practice or already recorded attempts). No dependence on community participation. | None |
| `exam_started` | A new exam attempt is successfully committed to the active UI. Resume or setup view does not count. | None |
| `exam_completed` | An active exam transitions to results via submit or the live timer. History, reload, or storage sync does not count. | None |
| `diagnostic_completed` | A diagnostic changes from unfinished to submitted. | None |
| `study_plan_created` | A new plan (including a confirmed replacement) is accepted. Clearing a plan is not a creation. | None |
| `study_plan_resumed` | Student opens an eligible unfinished task on a plan where at least one task previously started. Merely viewing a saved plan or starting its first task is not a resume. | None |
| `share_completed` | Browser native share or clipboard promise resolves successfully. Cancelled/failed shares and manual copy offers are not counted. | `method: native\|copy` |
| `related_learning_opened` | Explicit click on a learning resource in problem next-actions, related practice, or Daily Challenge recommendations. | `destination: lesson\|topic\|practice\|exam\|daily\|next_problem` |

These are action counts, not anonymous unique-student records or a cross-session funnel. A student can take multiple exams, complete multiple lessons, or open the same animation more than once. A user may navigate away before a browser analytics event is transmitted; ad blockers and browser shutdown can also prevent collection. In a local multi-tab race events are best effort; there is no new persistent analytics identifier. Exams timing out while the site is closed and only restored as historical results are not counted retroactively. Middle-button/context-menu navigation or manual sharing without an observable completion is not counted. Lesson starts exclude students who only read the first beat. These intentional limitations avoid false precision and privacy-invasive deduplication.

## Privacy and preview isolation

- A compile-time Vite flag is true only for a non-private **Vercel production build**. Existing pageview analytics is mounted only if the browser origin also exactly matches `https://www.mathinking.org`. Local builds, preview deployments, private original previews, and direct Vercel aliases do not load the analytics client.
- The document uses `strict-origin` referrer policy so internal navigation from a filtered/search URL does not pass its path or query through the next document’s referrer. The existing pageview/callback pipeline keeps canonical path-level reporting (including individual problems and lessons) but strips any query string and fragment from the event URL. This protects search text, local study attempt URLs, and tracking tokens. See [Vercel's beforeSend guidance](https://vercel.com/docs/analytics/redacting-sensitive-data).
- Feature analytics has a second **disabled-by-default** build-time gate. Even if a testing flag is accidentally set, only a local loopback browser can receive test events; the test flag is forcibly disabled in a Vercel build.
- Payloads are validated again at runtime, not merely by TypeScript. Unexpected values are rejected rather than coerced into strings. Feature analytics failures cannot interrupt learning. No separate cookies, browser storage, endpoint, fingerprint, or persistent logger is added. Vercel's existing anonymous Web Analytics pipeline and coarse device/referrer breakdown still follow [its privacy policy](https://vercel.com/docs/analytics/privacy-policy).
- Canonical page paths remain available; outgoing referrers are reduced to the origin (internal referrer paths will no longer be available); the feature instrumentation does not attach any additional URL, query, fragment or referrer property.

## Testing safely

- Run `node tools/test-feature-analytics.mjs` for the allowlist, enum validation, URL scrubbing and gating unit tests.
- Run `MATHINKING_FEATURE_EVENT_TEST=1 npm run build`, then `CHROME_PATH=<Chrome executable> node tools/qa-feature-analytics.mjs`. Its local-only browser event sink captures the real production-shaped event payloads in memory; browser automation tests actual UI workflows. It opts out of Daily community submission and blocks that endpoint and analytics routes. It never targets a deployed host.
- For an ordinary or simulated Vercel preview build, use `FEATURE_QA_DISABLED=1 CHROME_PATH=<Chrome executable> node tools/qa-feature-analytics.mjs` to assert the same student actions generate neither debug nor analytics events.
- Rebuild normally after local QA. The test flag is not a feature activation gate.

## Future activation (only with explicit owner approval)

1. Confirm the owning team's plan now permits Web Analytics custom events and any associated event-volume cost is accepted. Current Hobby entitlement does not. No activation or plan change was authorized in this sprint.
2. Only then set `VITE_MATHINKING_FEATURE_EVENTS=vercel-approved` in the **Production** build environment and rebuild. Leave preview/test environments unconfigured. Existing pageview analytics must remain enabled.
3. Review deployment configuration and verify the allowlisted event names in a safe test, without artificial production usage. Start by reading real, naturally occurring feature actions after release. If an unexpected cost or privacy issue arises, remove the feature flag and redeploy to turn feature events off.
4. Use aggregate metrics with the same date range and counted events, e.g. lesson completions / starts, exam completions / starts, shares / Daily submissions. Treat these as directional action ratios, not cohort/retention rates; don't attribute a causal change to a UI release solely from counts.

Until the owner approves a suitable entitlement, the existing pageviews remain useful for discovery trends at /learn, /exams, /daily, /dashboard and individual resource pages. Report those as pageviews, never inferred activity completion or retention.
