import reviewedMatches from "../data/similarProblems.json";

const reviewed: Readonly<Record<string, string | null | undefined>> = reviewedMatches;

export type FollowUpOrigin = "practice" | "archive" | "bank" | "solution";
export interface FollowUpTrail {
  seen: readonly string[];
  origin: FollowUpOrigin;
}

export function readFollowUpTrail(params: URLSearchParams, problemId: string): FollowUpTrail | undefined {
  const chain = params.get("trail");
  const origin = params.get("from");
  if (!chain || chain.length > 12000 || params.get("problem") !== problemId) return;
  if (origin !== "practice" && origin !== "archive" && origin !== "bank" && origin !== "solution") return;
  const seen = chain.split(".");
  // Ignore bad or unrelated trail parameters, including hand-edited repeats.
  if (new Set(seen).size !== seen.length ||
      seen.includes(problemId) ||
      !seen.every((id, index) => reviewed[id] === (seen[index + 1] ?? problemId))) return;
  return { seen, origin };
}

export function getSimilarProblemLink(problemId: string, origin: FollowUpOrigin = "solution", trail?: FollowUpTrail) {
  const target = reviewed[problemId];
  if (!target || target === problemId || !Object.hasOwn(reviewed, problemId)) return undefined;
  const match = /^amc8-(\d{4})-(\d{2})$/.exec(target);
  if (!match) return undefined;

  if (trail?.seen.includes(target)) {
    const destination = trail.origin === "archive"
      ? { path: "/archive", label: "Back to the archive" }
      : trail.origin === "bank"
        ? { path: "/problems", label: "Back to the problem bank" }
        : { path: "/practice", label: trail.origin === "practice" ? "Back to practice" : "Browse more practice" };
    return { ...destination, isRepeat: true as const };
  }
  const query = new URLSearchParams({
    problem: target,
    trail: [...(trail?.seen ?? []), problemId].join("."),
    from: trail?.origin ?? origin,
  });
  return {
    label: `${match[1]} AMC 8 Problem ${Number(match[2])}`,
    path: `/problems?${query}#problem-workspace`,
  };
}
