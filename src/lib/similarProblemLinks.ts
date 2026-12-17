import reviewedMatches from "../data/similarProblems.json";

const reviewed: Readonly<Record<string, string | null | undefined>> = reviewedMatches;

export function getSimilarProblemLink(problemId: string) {
  const target = reviewed[problemId];
  if (!target || target === problemId || !Object.hasOwn(reviewed, problemId)) return undefined;
  const match = /^amc8-(\d{4})-(\d{2})$/.exec(target);
  if (!match) return undefined;

  return {
    label: `${match[1]} AMC 8 Problem ${Number(match[2])}`,
    path: `/problems?problem=${target}#problem-workspace`,
  };
}
