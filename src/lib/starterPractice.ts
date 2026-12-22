import type { Problem } from "../types/amc";
import matches from "../data/similarProblems.json";

const reviewed = matches as Readonly<Record<string, string | undefined>>;

export type SessionOutcome = "solved" | "reviewed" | "attempted" | "skipped";

export function buildStarterSet(problems: Problem[], solvedIds: readonly string[], avoidIds: readonly string[] = []): Problem[] {
  const solved = new Set(solvedIds);
  const avoid = new Set(avoidIds);
  const playable = problems.filter(p => p.sourceType === "AMC" && Boolean(p.choices?.length));
  const byId = new Map(playable.map(p => [p.id, p]));
  const ordered = [...playable].sort((a, b) => Number(b.id === "amc8-2026-01") - Number(a.id === "amc8-2026-01"));
  const fresh = ordered.filter(p => !solved.has(p.id));
  const available = fresh.filter(p => !avoid.has(p.id));
  const pool = available.length >= 2 ? available : fresh;
  const ids = new Set(pool.map(p => p.id));
  const warmups = pool.filter(p => p.difficulty === 1);
  for (const first of warmups) {
    const second = byId.get(reviewed[first.id] ?? "");
    if (second && second.id !== first.id && ids.has(second.id) && second.difficulty <= 3) {
      return [first, second];
    }
  }
  // When no fresh warmup pair exists, keep the set playable and bounded.
  const sorted = [...pool].sort((a, b) => a.difficulty - b.difficulty);
  return sorted.slice(0, 2);
}
