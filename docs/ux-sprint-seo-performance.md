# SEO and loading audit — Dec. 27 overnight sprint

Base: `ed844480654d2cc01f4a4b3b42ec2edd7aae2ef9`. Preview-only work; no publish, original content or production configuration changes.

## Loading improvement

The old animation stage imported 676 scene modules synchronously. That produced a single 4.06 MB uncompressed asset. Even opening a lesson without reaching an animation beat fetched this entire asset. Opening one animation also fetched the entire scene catalog.

The existing scene validation/selection guards are unchanged. Custom scenes are individually lazy-loaded through stable React lazy wrappers, with the original EquationScene fallback and LineTriangleScene/parser remaining in the shared stage. Lesson stages load only when their active visual is rendered, under a scoped Suspense and error boundary, so a missing visual does not erase written lesson content. Math and animation scene sources are unchanged.

Real Vite static dependency closure sizes (JS only; individual files gzip-compressed, rounded decimal KB; CSS, lesson/problem payloads, and browser cache excluded, not measured real-user timings):

| Transfer (after shared app shell) | Before | After |
|---|---:|---:|
| Shared app shell JS (not additional) | 402.0 KB raw / 126 KB gzip | 402.0 KB / 126 KB |
| Initial lesson feature JS | 4,097.6 KB / 889 KB | 157.1 KB / 49 KB |
| Standalone question feature JS | 5.9 KB / 2.6 KB | 5.9 KB / 2.6 KB |
| Animation player core | 4,065.1 KB / 880 KB | 379.4 KB / 108 KB |

A selected custom scene adds only its own module, worst case 19.9 KB raw / 5.2 KB gzip in this build. Core and scene modules are shared/cached on later opens. The initial lesson transfer is ~94% smaller; a cold individual animation's additional JS is ~87% smaller. The file count increases by 674 small deferred scene modules; all are content-hashed, and none of them are preloaded by the public shell. Dynamic import already existed in the React/Vite application; no new library or paid service.

The full contest problem-bank bundle remains ~1.31 MB raw / 325 KB gzip and is loaded by bank-dependent interactive tools only. Home, lesson directory, individual lessons, and individual problem pages do not need it. Daily currently uses the bank synchronously for historical-record validity/streak checking; a compact validation index plus per-date content fetch is a future optimization, not bundled into this time-sensitive UX sprint.

## Catalog verification

- Complete normal static build: 768 catalog pages (675 problem pages, 50 lesson pages, 27 year archive pages, 6 topic routes, 10 other feature pages); 767 unique sitemap URLs. Private dashboard excluded.
- 18,863 static link occurrences, 2,049 fragment links, 256 diagram image occurrences including the 404 page, every title/description unique; one H1/main, metadata, canonical, diagram dimensions, asset presence, and internal targets validated. Client-only animation, workspace, and dashboard anchors explicitly recognized and checked through browser workflows.
- 725 lesson/problem interaction JSON payloads and the normal sitemap byte-for-byte identical to base.
- Preview static build: all 768 page records noindex; 0 sitemap entries; robots advertises no sitemap. Existing Vercel functional query/content noindex headers remain unchanged.
- Production sample read-only HTTP audit: canonical homepage, earliest/latest yearly archive and problems, F1 lesson, geometry hub, daily; all 200 and canonical/indexable. Historical daily/exam query variants, dashboard and JSON content noindex; lowercase F1 redirect 308; unknown URL 404; live sitemap 767. These are indexability checks, not claims of search engine indexing.

## Repeatable regression tests

- `npm run build`; `node tools/validate-seo.mjs`; `node tools/test-performance-budget.mjs`.
- `node tools/test-lazy-scenes.mjs ../ux-sprint-base`: actual streaming React SSR renders all archive animation frames. 675 problems and 2,688 frames including a synthetic invalid-data fallback (2,683 original frames), every exact per-problem markup hash matched the pre-split checkout. No math edits.
- `node tools/test-seo-animation-timeline.mjs`: 675 published payloads and all 24 changed-length written proofs retain original timelines.
- `node tools/test-topic-hubs.mjs`; `node tools/test-study-edge-cases.mjs`: passed.
- Existing `tools/qa-seo.mjs` with a built local server and Chrome: all catalog HTTP responses, redirects, indexing policy through hydration, no-script written content, failed lesson payload retry, existing progress, problem search/deep links, original archive animation steps 2022/3 and 2020/17, six lessons, responsive and nine viewport equation checks.
- `SEO_QA_BASE_URL=http://127.0.0.1:4294 CHROME_PATH=<Chrome> node tools/qa-lazy-scenes.mjs` (run `PORT=4294 node tools/serve-static.mjs` first): verifies no bank/stage/scene on home, learn, first C5 beat; no stage/scene on standalone question until user opens player; holds selected scene request 4.5s (>3.2s player tick) and confirms the first rendered stage is step zero, exactly one custom scene; on a 390px lesson, blocks selected scene after the correct response and checks written lesson still usable, no overflow, reload recovery.
- The performance budget test checks actual transitive static JS imports of core shell, lesson, standalone problem, player and stage. It also enforces every lazy scene entry is deferred and rejects any initial bank/stage/custom-scene dependency. All checks are local; preview/release must rerun integrated QA after merging UI workstreams.

Limitations: actual network transfer and CPU timings depend on device/cache/connection and have not been measured in the field. Chromium delay interception proves slow-scene timing without claiming Safari device coverage. No synthetic user traffic sent to production.
