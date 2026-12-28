# UX sprint: mobile and desktop QA

Baseline: `ed844480654d2cc01f4a4b3b42ec2edd7aae2ef9` (feature discovery and learning paths).
This report documents local Chromium browser QA. It is not field telemetry and makes no claim about real students' Core Web Vitals.

## Reproducible defects repaired

In a 320 × 568 touch browser, the previous active exam's sticky timer wrapped to 218px high. The hard-coded 165px anchor offset landed the question navigator at y=165 underneath this bar. Its heading was obscured. The jump button was just 30px high. Selecting the already-active question in the navigator also did not return to the question, because the scroll handler ran only when its index changed.

- Keep the sticky timer and progress text, but fit the title and clock side-by-side in a compact grid on small screens.
- Size the question-list button to at least 44px. Measure the sticky bar through ResizeObserver and use its actual height plus 10px as the scroll offset, rather than static offsets. Also handle window resizing.
- Move focus to the navigator when requested, and return focused/visible question heading even when tapping the already-current question. Mobile next/previous navigation places the heading below the clock.
- No scoring, timers, exam data, prompts, original-papers data, storage schema or mathematical content modified.

A second hydration-related UX gap appeared at the explicit topic link: at 390 × 844, the static `#focused-practice` anchor landed at y394 after lazy workspace loading, with the actual first question much farther down and no focus. The focused-session entry now waits for the actual question to mount, then focuses and scrolls its stage once. The stage lands at y96.5 on a 390px phone. Ordinary /practice and filtered URLs without the focused hash retain their original browsing position.

After repair at 320 × 568: sticky bar 129.3px (was 218px), question navigator top 139.7px, reselected question heading top 140.1px (focused), jump target 44px, answer labels 48px, numbered grid targets 44 × 44.4px. Visually checked the navigator and question screenshots; question heading and answer choices remain readable while the clock stays visible.

## Checks and how to run

```sh
npm ci
npm run build
CHROME_PATH=/path/to/chromium MOBILE_QA_PORT=4288 node tools/qa-mobile-sprint.mjs
# Optional evidence images:
CHROME_PATH=/path/to/chromium MOBILE_QA_PORT=4288 MOBILE_QA_SCREENSHOTS=1 node tools/qa-mobile-sprint.mjs
```

The new script intercepts every nonlocal request and local analytics/API requests in this browser so QA does not send telemetry or community submissions. All attempts remain in a disposable browser profile. The daily community service is deliberately unavailable in this test; community chart functionality is covered elsewhere using mocked responses. Set `MOBILE_QA_EXAM_ONLY=1` for a fast navigation / timed-exam smoke check.

- 18 distinct route/state combinations × 7 widths (320×568, 360×800, 390×844, 430×932, 768×1024, 1024×768, 1440×950): homepage, lesson directory, two lessons, practice directory / focused geometry / quick starter, topic directory and geometry hub, archive and year, problem bank and problem deep link, two individual worked-solution pages, exams, daily, and dashboard. All 126 layout checks passed without horizontal document or visible-main-content overflow; visible diagrams loaded with alt text and fit the viewport; navigation buttons met 44px minimum; zero runtime exceptions.
- 390px cold-load local observations: the Layout Instability API reported CLS 0.0000 on each of the 18 routes before interaction or resize. This is only a local, fast-network observation; real-user CLS and slower-network conditions are not measured.
- Browser touch pointer dispatch (not DOM click) verified the More menu and topic navigation, archive question focus and back-to-list focus, year-to-exam link, timed exam start, answer selection / flag, question-list jump, same-question reselection, next question, leave/return and persisted attempt state, and absolute deadline expiry. Deep link `/problems?problem=amc8-2003-10` reached the visible, focused workspace; focused practice hash reached its target.
- Existing `qa-exam.mjs` passed both before and after repair using an isolated loopback port: all 27 archive years, timed/untimed, keyboard answer selection, edit/flag, 10 correct/5 incorrect/10 unanswered exact report, history, deep-link review, expiry and corrupt/read-only/blocked storage. Quick-practice state remained independent.
- Existing `qa-study.mjs` passed: actual diagnostic, foreground-only timing with simulated visibility events, mid-run reload, 10-minute plan, assigned interactive lesson return / completion, independent practice/reveal/skip/check, follow-up exam linkage, complete/replacement plans, history, perfect/insufficient/focused evidence fixtures, cross-tab sync, reset scope, and storage failure at 320/390/768/1024/1440.

Evidence JSON and optional screenshots are generated under `.seo-build/mobile-sprint/`. This workstream did not deploy or publish anything.
