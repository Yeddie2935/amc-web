# Mathinking Original exams: release and preview workflow

## Identity and storage

Historical AMC attempts and year-based links are unchanged (27 years, version 1 archive records). Original attempts use a separate slot `mathinking-original-exam-v1` and history `mathinking-original-exam-history-v1`, with `paper: { kind:"original", id:"mathinking-mock-001", version:1 }`; the shared exam action/score core uses the exact ordered IDs. Original attempts don't replace historical attempts. Starting while a historical attempt exists requires confirming that its clock will continue; switching original attempts requires explicit discard. Original versions remain available to preserve historical scores. Version 1 IDs are `mathinking-mock-001-q01`; material revisions must increment the paper version, give each new problem `mathinking-mock-001-v2-q01` IDs, and retain the prior immutable registry entry. No fake contest year.

Use `/exams?original=browse` or `/exams?original=mathinking-mock-001&version=1&mode=timed`. Links select, never start. Invalid/missing versions and modes fail closed. The query is noindex with canonical `/exams`. The UI only advertises actual available original papers. The original report labels source and version and is not a calibrated official AMC score.

The dashboard's source selector reads both local histories. Original evidence preserves exact source paper/version and question IDs, identifies misses separately from skips, and prioritizes curated question-specific lesson matches and uses exact category/subcategory matching only as fallback. The optional paper-level `lessonMatches` map ties each versioned problem ID to one or two distinct existing lesson IDs and an explicit instructional reason. Runtime and file validation reject unknown source IDs, unknown lessons, missing reasons and duplicate/oversized arrays. These mappings are metadata covered by the canonical paper digest; changing them on an approved paper requires fresh approval. Original exam results and adaptive plans display curated match provenance. Targeted recommendations use approved archive exemplars from the matched lesson or exact topic/subtopic matches; no unrelated broad-category practice is assigned after original-exam errors. Archive recommendations preserve their prior behavior. Original questions are never in the generic adaptive diagnostic or fresh practice pool, so future exams remain unseen. The learner gets archive follow-up practice and an archive exam, with distinct source/lesson/check reservations. Original source questions are reviewable inline using their actual written solutions and diagrams.

## Draft and approved registries

Draft paper JSON and SVGs live outside the public source tree, in private candidate work. `src/data/original-private-preview.json` is an empty sentinel. `src/data/original-approved-papers.json` is empty until Eddie approves specific complete papers. Never approve a paper on the user's behalf. The validator requires distinct IDs, 25 ordered five-choice problems, nondecreasing difficulty, exact source/rights metadata, hints, worked solution, unique option text, one keyed choice, and local diagrams with alt text and dimensions. It rejects unreviewed generic animation scenes. An optional digest-gated visualExplanations object supports 2–10 local image frames, with unique image paths distinct from prompt assets and nonempty alt/narration; the exam review renders these only after submission with play/pause, back/next and reduced-motion support. Without such an approved visual, only written review is exposed.

`npm run validate:originals` checks the approved registry and diagram assets. The SHA-256 content digest includes canonical JSON except `reviewState` and `humanSignoff`, plus diagram bytes. Human-approved entries must carry `humanSignoff:{reviewer,approvedAt,contentDigest}`; the build fails if approved content changes without new approval. Retain older paper versions instead of rewriting them. The build also fails on unapproved files in public/original-diagrams.

To validate the private candidate and print the prospective digest:

```sh
MATHINKING_PRIVATE_ORIGINAL_PREVIEW=/absolute/path/registry.json \
MATHINKING_PRIVATE_ORIGINAL_DIAGRAMS=/absolute/path/diagrams \
node tools/validate-original-papers.mjs --private-original
```

Registry JSON is an array of paper objects. The diagram root contains relative paths after `/original-diagrams/`. Private development requires explicitly setting the path variables and invoking `npx vite --host 127.0.0.1`. The separate static private build:

```sh
MATHINKING_PRIVATE_ORIGINAL_PREVIEW=/absolute/path/registry.json \
MATHINKING_PRIVATE_ORIGINAL_DIAGRAMS=/absolute/path/diagrams \
npm run build -- --private-original
node tools/serve-static.mjs --private-original
```

This build explicitly rejects Vercel, writes `private-original-dist` and `.private-original-seo-build` rather than production directories, emits no indexable pages or sitemap entries, embeds the candidate registry in the private bundle, disables analytics, and copies only referenced candidate diagrams. Server binds loopback, not a public deployment. Do not share the resulting bundle publicly; the answers are present client-side for local scoring, not exam proctoring. Ordinary `npm run build` rejects the private environment and imports only the empty sentinel and approved registry.

## Verification

Run `node tools/test-original-exams.mjs` for fail-closed structural validation, version/link checks, timeout and scoped storage; use the same explicit private environment to test actual candidate adaptive evidence. Build the private static preview and run `CHROME_PATH=/path/to/chrome node tools/qa-original-exam.mjs /absolute/path/registry.json` for actual 25-question interaction. Never generate test attempts on production.
