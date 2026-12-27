import type { SkillId } from "../lib/skills";
import type { ProblemCategory } from "../types/amc";

// Editorial first-edition selection. These IDs point only to existing reviewed
// archive problems and published lessons. The server validates all references,
// difficulty bands, lesson mappings and the dependency order before building.
export type TopicId = Exclude<SkillId, "other">;
export type TopicBand = "beginner" | "intermediate" | "advanced";
export interface TopicDefinition {
  id: TopicId;
  title: string;
  category: ProblemCategory;
  heading: string;
  description: string;
  intro: string;
  startHere: string;
  strategy: { title: string; text: string }[];
  example: { title: string; question: string; steps: string[]; takeaway: string };
  lessons: string[];
  problems: Record<TopicBand, string[]>;
  adjacent: TopicId[];
}

const ids = (...suffixes: string[]) => suffixes.map(s => "amc8-" + s);

export const TOPIC_MANIFEST: TopicDefinition[] = [
  {
    id: "algebra",
    title: "Algebra",
    category: "Algebra",
    heading: "AMC 8 Algebra: Lessons & Practice",
    description: "Learn how to turn AMC 8 ratios, percents, equations, and sequences into solvable relationships. Try interactive lessons and curated past problems by difficulty.",
    intro: "Algebra helps you turn a word problem into a small number of relationships that you can actually work with. You don't need advanced formulas: a useful variable, a ratio diagram, or a carefully organized equation can make a complicated contest question much simpler.",
    startHere: "Start with fractions and ratios if the numbers in a word problem feel confusing. Then try translating relationships into equations. Once one-variable equations feel natural, move to systems, patterns, and constraints.",
    strategy: [
      { title: "Define the unknown precisely.", text: "Write what x measures, including its units. For example, x could be the number of items rather than their total price." },
      { title: "Keep the reference quantity fixed.", text: "When comparing fractions or percents, identify what each fraction or percent is taken of. In a mixture or sale problem, the reference quantity can change." },
      { title: "Check the original situation.", text: "Substitute your result into every relationship, then ask whether it has the correct sign, units, and integer constraints. This catches many tempting but impossible choices." },
    ],
    example: {
      title: "Reverse a percent change",
      question: "A $50 item is discounted by 20%. What percent increase would bring the new price back to $50?",
      steps: ["The discount is 20% of $50, or $10, so the reduced price is $40.", "The price needs to rise by $10, but this increase is measured relative to the new price, $40.", "The required increase is 10 ÷ 40 = 1/4 = 25%."],
      takeaway: "A 20% decrease and a 20% increase are not inverse operations, because their reference quantities differ.",
    },
    lessons: ["F2","F3","F4","F5","F6","F7","A1","A2","A3","A4","A5","A6","A7","A8"],
    problems: {
      beginner: ids("2026-04","2023-05","2024-12"),
      intermediate: ids("2026-14","2023-13","2025-14"),
      advanced: ids("2025-17","2024-21","2020-24"),
    },
    adjacent: ["number-theory","geometry"],
  },
  {
    id: "geometry",
    title: "Geometry",
    category: "Geometry",
    heading: "AMC 8 Geometry: Lessons & Practice",
    description: "Practice AMC 8 geometry with angles, area, similarity, circles, and spatial reasoning. Build visual intuition with interactive lessons and worked past problems.",
    intro: "Geometry questions reward noticing useful relationships rather than memorizing lots of formulas. Draw a clear figure, mark equal lengths or angles only when justified, and look for ways to break an unfamiliar shape into familiar pieces.",
    startHere: "Work on angles and perimeter/area first. The triangle, area decomposition, and similarity lessons develop the toolkit for harder figures. Finish with circles, transformations, and three-dimensional visualization.",
    strategy: [
      { title: "Separate givens from guesses.", text: "A diagram is not a measurement unless the question says it is drawn to scale. Mark exact facts from the statement and avoid inferring lengths from appearance." },
      { title: "Preserve area while changing shape.", text: "Cut a region into familiar figures or subtract an easier outside region. Triangles sharing a base or height give useful area comparisons." },
      { title: "Choose the right scale.", text: "When lengths scale by k, perimeters scale by k, areas by k², and volumes by k³. Check what the problem is measuring before applying a factor." },
    ],
    example: {
      title: "Compare areas without calculating everything",
      question: "Two triangles have bases 9 cm and 6 cm along the same straight line. Their opposite vertices lie on a line parallel to the bases. What is the ratio of their areas, larger to smaller?",
      steps: ["Both triangles have the same perpendicular height h: parallel lines are a constant distance apart.", "Their areas are (9 × h)/2 and (6 × h)/2. The factor h/2 is common, so it cancels in the ratio.", "The area ratio is 9 : 6 = 3 : 2. No particular height was needed."],
      takeaway: "Look for a shared factor before searching for missing lengths. Area ratios often need less information than individual areas.",
    },
    lessons: ["G1","G2","G3","G4","G5","G6","G7","G8","G9","G10","G11"],
    problems: {
      beginner: ids("2026-03","2024-03","2017-06"),
      intermediate: ids("2015-19","2023-17","2014-15"),
      advanced: ids("2020-18","2023-19","2026-23"),
    },
    adjacent: ["algebra","counting-probability"],
  },
  {
    id: "number-theory",
    title: "Number Theory",
    category: "Number Theory",
    heading: "AMC 8 Number Theory: Lessons & Practice",
    description: "Explore AMC 8 number theory: divisibility, prime factors, GCD and LCM, remainders, and digit cycles. Learn the techniques and solve curated contest problems.",
    intro: "Number theory is the study of whole-number structure. Instead of calculating enormous values or testing every integer, you can often use divisibility, prime factors, parity, or a repeating remainder pattern to narrow the possibilities.",
    startHere: "Learn divisibility and prime factorization, then greatest common divisors and least common multiples. Practice remainders and units-digit cycles before attempting problems that combine several integer constraints.",
    strategy: [
      { title: "Use divisibility before multiplying.", text: "Check small divisibility rules and factor numbers into primes. To count factors, choose the allowed exponent of each prime independently." },
      { title: "Work with remainders.", text: "A number that leaves remainder r when divided by m has the form mk + r. Enumerate only those candidates; for repeated powers, search for a repeating cycle." },
      { title: "Distinguish a common divisor from a common multiple.", text: "Use the smaller prime exponents for a GCD and the larger exponents for an LCM. A repeated schedule usually asks when periods line up, not how large a group you can split off." },
    ],
    example: {
      title: "Combine two integer clues",
      question: "A whole number is strictly between 30 and 50, leaves remainder 2 when divided by 5, and is divisible by 3. Find it.",
      steps: ["Numbers with remainder 2 modulo 5 in the given interval are 32, 37, 42, and 47.", "Their digit sums are 5, 10, 6, and 11. Only 6 is divisible by 3, so only 42 passes the second test.", "Check: 42 = 5 × 8 + 2 and 42 = 3 × 14."],
      takeaway: "A remainder condition creates a short arithmetic sequence. Another divisibility clue can filter that sequence without trial-and-error on every integer.",
    },
    lessons: ["N1","N2","N3","N4","N5","N6","N7"],
    problems: {
      beginner: ids("2024-05","2023-04","2017-12"),
      intermediate: ids("2025-13","2018-18","2019-13"),
      advanced: ids("2018-21","2022-17","2026-24"),
    },
    adjacent: ["algebra","logic"],
  },
  {
    id: "counting-probability",
    title: "Counting & Probability",
    category: "Counting & Probability",
    heading: "AMC 8 Counting & Probability: Lessons & Practice",
    description: "Master systematic counting, ordered arrangements, combinations, and probability with AMC 8 lessons, visual explanations, and selected past problems.",
    intro: "Counting and probability are about organizing possibilities so every valid case appears exactly once. When a list becomes too long, look for independent choices, disjoint cases, symmetry, or the smaller set of outcomes you do not want.",
    startHere: "Learn the addition and multiplication principles and draw small trees before working with order and overcounting. Then develop complementary counting, set diagrams, paths, and probability.",
    strategy: [
      { title: "Decide whether to add or multiply.", text: "Add the sizes of disjoint cases; multiply the numbers of choices across stages only when the choice counts stay valid for each earlier selection." },
      { title: "Ask whether order matters.", text: "Ordering objects and choosing an unordered group are different operations. If the same final group is counted multiple times, divide only when every group is counted equally often." },
      { title: "Count the complement when 'at least one' is complicated.", text: "It can be easier to count all possibilities and subtract those with none of the required feature. In probability, also check that the outcomes counted in the denominator are equally likely." },
    ],
    example: {
      title: "Use a complement to avoid overlapping cases",
      question: "Two fair four-sector spinners, each numbered 1 through 4, are independently spun once. What is the probability that at least one spin is 4?",
      steps: ["There are 4 × 4 = 16 equally likely ordered pairs.", "The complement is that neither spin is 4. Each spinner then has three possible values, giving 3 × 3 = 9 pairs.", "The desired event has 16 − 9 = 7 pairs, so its probability is 7/16."],
      takeaway: "The events 'first spinner is 4' and 'second spinner is 4' overlap at (4,4). Counting the complement avoids double-counting that outcome.",
    },
    lessons: ["C1","C2","C3","C4","C5","C6","C7","C8","C9","C10","P1","P2","P3"],
    problems: {
      beginner: ids("2015-07","2015-04","2020-10"),
      intermediate: ids("2024-13","2019-11","2017-15"),
      advanced: ids("2019-18","2025-25","2024-25"),
    },
    adjacent: ["logic","number-theory"],
  },
  {
    id: "logic",
    title: "Logic & Reasoning",
    category: "Logic",
    heading: "AMC 8 Logic & Reasoning: Lessons & Practice",
    description: "Practice AMC 8 logical deductions, constraints, ordering, and invariants. Learn systematic problem-solving methods with interactive lessons and past questions.",
    intro: "Reasoning questions often have no formula that immediately gives an answer. A small table, a list of possible cases, a clever invariant, or a contradiction can turn many clues into a single justified conclusion.",
    startHere: "Try working backwards and eliminating possibilities first. Then learn parity and invariants, and the pigeonhole principle for conclusions that must hold regardless of the arrangement.",
    strategy: [
      { title: "Track possibilities instead of making a guess.", text: "Use a table or short list and cross out options only when a clue eliminates them. Combine the most restrictive clues first." },
      { title: "Distinguish can from must.", text: "One valid example proves something can happen. To prove a conclusion must happen, eliminate every counterexample or find an invariant that forces it." },
      { title: "Show why the surviving answer works.", text: "After ruling out alternatives, check every original clue against the remaining option. A chain of deductions is only as useful as its weakest step." },
    ],
    example: {
      title: "Spot an invariant in a moving puzzle",
      question: "Nine counters begin black-side-up. Each move flips exactly two different counters. Is it possible to make all nine white-side-up?",
      steps: ["If both flipped counters are black, the number of black counters drops by 2. If both are white, it rises by 2. If one is each color, it is unchanged.", "Every move changes the black count by an even number, so its parity stays the same.", "We start at the odd count 9, whereas all white requires the even count 0. Therefore the goal is impossible."],
      takeaway: "When a process has many possible routes, search for something that every move preserves. An invariant can rule out an entire set of outcomes at once.",
    },
    lessons: ["S1","S2","S3","S4"],
    problems: {
      beginner: ids("2008-02","2026-10","2020-06"),
      intermediate: ids("2026-12","2017-08","2004-11"),
      advanced: ids("2020-20","2025-21","2009-24"),
    },
    adjacent: ["counting-probability","number-theory"],
  },
];
