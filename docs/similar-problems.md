# Similar problem links

`src/data/similarProblems.json` records the review of the AMC 8 bank. A value is a target problem ID; `null` means the question was reviewed without a sufficiently close match. This is a directed mapping: two questions can point to each other, but they do not have to.

Candidate search compared all current bank questions using the statement, solution text and steps, title, animation method, topic tags, and difficulty. The selected pairs were screened for a method the student can reuse (for example: grouping consecutive terms, tracking states by symmetry, or using the last two digits for divisibility by four). Topic-only matches, near-duplicate prompts, and jumps in difficulty without a clear reason were left out.

On a public solution page the link is inside the written solution. In the problem bank, practice, and archive solver, it appears only after the student opens the solution or checks a correct answer. A click opens the target without revealing its answer, skipping the filters; it doesn't change saved progress automatically. New or unmatched questions have no fallback link.

When editing the mapping, use the existing AMC problem ID for both sides, skip self-links, and check that the target has a complete solution and any necessary diagram. After a build, run `node tools/validate-similar-problems.mjs` to verify coverage and the links in generated solution pages. The ordinary build also rejects invalid targets.
