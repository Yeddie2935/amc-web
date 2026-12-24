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
  "amc8-2025-05": [
    { title: "Measure the shortest route on the grid", body: "Every horizontal or vertical grid edge is one block. To get between two intersections, count the necessary horizontal and vertical moves. Any detour adds distance, while a path that makes only those moves achieves the minimum." },
    { title: "Travel from F to A", body: "Move one block right and two blocks down.", equation: "1 + 2 = 3" },
    { title: "Travel from A to B", body: "From A move seven blocks left and three down.", equation: "7 + 3 = 10" },
    { title: "Travel from B to C", body: "From B move two blocks right and four up.", equation: "2 + 4 = 6" },
    { title: "Return to the factory", body: "C to F takes four blocks right and one up. Add the four shortest legs; each can be achieved without a detour.", equation: "3 + 10 + 6 + 5 = 24" },
  ],
  "amc8-2025-11": [
    { title: "Use exactly twelve squares", body: "Three tetrominoes cover 12 cells, just enough for the 3 by 4 rectangle. We need a tiling that includes an S." },
    { title: "Make a concrete arrangement", body: "Put S in columns two and three of the middle row and columns three and four of the bottom row. Label the other tiles X and Y. Read the finished rows from top to bottom: X Y Y Y; X S S Y; X X S S." },
    { title: "Fit the first L tile", body: "X occupies the entire left column and one extra square at its bottom. It is an L tetromino." },
    { title: "Fit the second L tile", body: "Y occupies the last three cells of the top row and one cell below its right end. It is another L tetromino. This arrangement fills every cell exactly once, with one S and two Ls, so the matching choice is C." },
  ],
  "amc8-2025-12": [
    { title: "Build a circle at the center", body: "The rows contain 2, 4, 6, 6, 4, and 2 squares. Take the middle of the region as the origin. A nearest inward corner is two units right and one unit up; the other seven such corners are its reflections and quarter-turns.", equation: "r = √(2² + 1²) = √5" },
    { title: "Check that the centered circle fits", body: "The boundary steps run along coordinates 1, 2, or 3 units from the center. The nearest point on each step is an inward corner at distance √5, or an outer edge at distance 3. Thus a radius of √5 fits." },
    { title: "Prove no off-center circle is larger", body: "By reflecting, any candidate center can be placed in the upper-right quarter. If its coordinates x and y are both between 0 and 2, the boundary corner (2, 1) is at most √5 away, since 2 − x is at most 2 and |1 − y| at most 1. If either coordinate exceeds 2, the center lies in an outer tip, at most one unit from an outer edge. A circle cannot extend past the boundary.", equation: "(2 − x)² + (1 − y)² ≤ 5" },
    { title: "Calculate the maximum area", body: "The centered circle reaches the upper bound, so no larger circle fits. Its area is π times the square of its radius.", equation: "π(√5)² = 5π" },
  ],
  "amc8-2025-14": [
    { title: "Locate the middle two entries", body: "The six-number list has median equal to the average of entries three and four. If N is at least 7, those entries are both 7." },
    { title: "Rule out a smaller N", body: "If N is less than 7, the middle entries are 6 and 7, or N and 7 with 6 < N < 7. Their average is at least 6.5. But the mean would be less than (50 + 7)/6 = 9.5, which is less than twice 6.5. So N cannot be smaller than 7." },
    { title: "Use the required mean", body: "The median is therefore 7 and the mean must be 14. The six numbers must add to 84.", equation: "6 × 14 = 84" },
    { title: "Find the missing entry", body: "The original five numbers add to 50. Subtract from the required total, and check that the resulting N is indeed at least 7.", equation: "84 − 50 = 34" },
  ],
  "amc8-2025-20": [
    { title: "Follow one full round", body: "Sarika eats 1/2 of the original block, Dev eats 1/4, Rajiv eats 1/8. After three turns, 1/8 of the original block remains." },
    { title: "Recognize a smaller copy of the same process", body: "The remaining 1/8 is shared in exactly the same order and proportions, so the amounts in each new round are one eighth of the previous round." },
    { title: "Collect Sarika’s bites", body: "Sarika eats first in every round. Her total s, if the process kept going indefinitely, is 1/2 + 1/16 + 1/128 + … . After the first bite, her later bites together equal one eighth of s.", equation: "s = 1/2 + s/8" },
    { title: "Solve and interpret the approximation", body: "Subtract s/8 from both sides and solve. The actual process stops with only a tiny bit left over, so this value is an excellent approximation.", equation: "(7/8)s = 1/2; s = 4/7" },
  ],
  "amc8-2025-21": [
    { title: "Join consecutive grades only across non-walkways", body: "Imagine listing the pods from grade 1 through grade 7. Every consecutive pair must be a pair without a walkway. Pod C has walkways to A, B, D, E, and F, leaving only G as a possible consecutive-grade neighbor. Pod F has walkways to A, B, C, E, and G, leaving only D." },
    { title: "Force the endpoints", body: "Grades 2 through 6 each need two distinct consecutive-grade neighbors, so C and F must have grades 1 and 7 in either order. Choose C = 1 and F = 7, which forces G = 2 and D = 6. Reversing every grade gives the other case." },
    { title: "Fill the three middle positions", body: "A can have consecutive grades only with D and E. Since A is an internal pod, both must be its consecutive-grade neighbors. Therefore A = 5 and E = 4. B takes grade 3; the entire order C, G, B, E, A, D, F uses only pairs without walkways." },
    { title: "Add the requested grades", body: "C and F add to 8 because they are the endpoints, and E is always the middle grade 4, even if the order is reversed.", equation: "1 + 4 + 7 = 12" },
  ],
  "amc8-2025-22": [
    { title: "Count coats and gaps", body: "With n coats there are n + 1 gaps, including the gaps before the first coat and after the last. Each gap has g empty hooks. Both n and g are positive integers.", equation: "n + (n + 1)g = 35" },
    { title: "Factor after adding one", body: "Add one to both sides of the equation, then combine n + 1 with the common factor in the second term.", equation: "(n + 1) + (n + 1)g = 36;  (n + 1)(g + 1) = 36" },
    { title: "Find the possible factors", body: "Since n and g are at least 1, both factors are at least 2. The allowed values of n + 1 are exactly the divisors of 36 strictly between 1 and 36.", equation: "2, 3, 4, 6, 9, 12, 18" },
    { title: "Read off the number of coat counts", body: "Each factor determines one possible gap size and one coat count. Subtract 1 from each listed factor to get the distinct coat counts.", equation: "1, 2, 3, 5, 8, 11, 17: seven possibilities" },
  ],
  "amc8-2025-23": [
    { title: "Factor the number", body: "Write a candidate as k² − 1. Because the candidate has four digits, the factors k − 1 and k + 1 both exceed 1. By unique prime factorization, the candidate is a product of exactly two primes precisely when both of these factors are prime.", equation: "k² − 1 = (k − 1)(k + 1)" },
    { title: "Use the final two digits", body: "A number ending in 99 has its successor ending in 00. Thus 100 divides k², and k must be divisible by both 2 and 5, so 10 divides k. The allowed positive roots are 40 through 100 by tens.", equation: "k = 40, 50, 60, 70, 80, 90, 100" },
    { title: "Eliminate roots with composite neighbors", body: "For k = 40, 50, 70, 80, 90, or 100, at least one of k − 1 and k + 1 is composite: 39 = 3 × 13; 49 = 7 × 7; 69 = 3 × 23; 81 = 9 × 9; 91 = 7 × 13; or 99 = 9 × 11." },
    { title: "Check the remaining candidate", body: "For k = 60, both 59 and 61 are prime: neither is divisible by 2, 3, 5, or 7, the only primes below their square roots. The number 3599 meets all three requirements. There is exactly one.", equation: "60² − 1 = 3599 = 59 × 61" },
  ],
};

export function getReviewedWrittenSolution(problem: Problem): SolutionStep[] {
  return reviewed[problem.id] ?? problem.solutionSteps;
}

// Text transcription of the words in the existing licensed #2 diagram.
export function getReviewedStatement(problem: Problem): string {
  return problem.id === "amc8-2025-02" ? "The table below shows the ancient Egyptian hieroglyphs that were used to represent different numbers. For example, the number 32 is represented by three arches and two strokes. What number is represented by the combination of hieroglyphs shown below?" : problem.statement;
}
