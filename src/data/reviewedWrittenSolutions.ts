import type { Problem, SolutionStep } from "../types/amc";

// Editorial replacements for written reasoning only. Keep original statements,
// answers, diagrams, and shared animation content unchanged.
const reviewed: Partial<Record<string, SolutionStep[]>> = {
  "amc8-2026-12": [
    { title: "Start with the sum of 10", body: "The two digits on the left edge marked 10 must be 4 and 6, because each digit from 1 through 6 can be used only once." },
    { title: "Rule out one placement", body: "If the bottom-left circle contained 4, its neighbor along the base would also have to be 4 to make the sum 8. Repeating a digit is not allowed. Therefore the bottom-left circle is 6 and the circle above it on the left is 4.", equation: "8 − 4 = 4 (a repeated digit)" },
    { title: "Find the top digit", body: "The sum from the left-middle circle to the top is 9, so the top circle contains 5.", equation: "9 − 4 = 5" },
    { title: "Check all six circles", body: "Starting at the top and going down the left side, along the base, and back up the right side gives 5, 4, 6, 2, 3, 1. All six digits appear once, and the sums are 9, 10, 8, 5, 4, and 6. The answer is 5." },
  ],
  "amc8-2026-15": [
    { title: "Count the neighbors each cube needs", body: "Each cube has two gray faces that meet at an edge. To hide both, it must touch two different cubes on those two adjacent faces. With only one or two cubes, that is impossible." },
    { title: "Why three cubes do not work", body: "If there were three cubes, each would need to touch both others face-to-face. Place the other two cubes against the adjacent gray faces of one cube. Those two neighbors meet only along an edge, not a face, so they cannot hide their remaining gray faces against each other." },
    { title: "Build a four-cube square", body: "Arrange four cubes in a flat 2 by 2 square. Each cube has two neighbors on adjacent faces. Rotate each cube so that both its gray faces point inward toward its neighbors. All exposed faces are white." },
    { title: "Conclude the minimum", body: "Four cubes work, and fewer than four cannot. Thus the fewest possible cubes is 4." },
  ],
  "amc8-2026-17": [
    { title: "Identify the forbidden neighbor pairs", body: "Label the students A, B, C, D from left to right in their original seats. The unordered pairs AB, BC, and CD must not appear next to each other again." },
    { title: "Find all allowed neighbor pairs", body: "Of the six possible unordered pairs, only AC, AD, and BD are allowed. Any new row of four students needs three distinct adjacent pairs, so it has to use all three of these." },
    { title: "Connect the allowed pairs", body: "The three pairs form a single chain C–A–D–B. We can read this chain from either end, but no other order can use all three allowed pairs.", equation: "CADB or BDAC" },
    { title: "Count the rearrangements", body: "The two orders are reverses of one another and both avoid every forbidden pair. There are exactly 2 rearrangements." },
  ],
};

export function getReviewedWrittenSolution(problem: Problem): SolutionStep[] {
  return reviewed[problem.id] ?? problem.solutionSteps;
}
