import type { SessionOutcome } from "./starterPractice";
import type { ProblemAttempt } from "../types/progress";

const STORAGE_KEY = "fmj-amc8-quick-session-v1";
const validOutcomes = new Set(["solved", "reviewed", "attempted", "skipped"]);
const idPattern = /^amc8-\d{4}-\d{2}$/;

export interface QuickPracticeDraft {
  selectedAnswer: string;
  attemptResult: ProblemAttempt | null;
  visibleHintCount: number;
  showSolution: boolean;
  revealed: boolean;
  solvedBeforeReveal: boolean;
}

export interface QuickPracticeSession {
  version: 1;
  problemIds: string[];
  currentIndex: number;
  outcomes: SessionOutcome[];
  draft: QuickPracticeDraft | null;
}

function validDraft(value: unknown, problemId: string): value is QuickPracticeDraft {
  if (!value || typeof value !== "object") return false;
  const d = value as QuickPracticeDraft;
  const answer = (v: unknown) => typeof v === "string" && /^[A-E]?$/.test(v);
  const attempt = d.attemptResult;
  return answer(d.selectedAnswer) &&
    Number.isInteger(d.visibleHintCount) && d.visibleHintCount >= 0 && d.visibleHintCount <= 100 &&
    typeof d.showSolution === "boolean" && typeof d.revealed === "boolean" &&
    typeof d.solvedBeforeReveal === "boolean" &&
    (!d.showSolution || d.revealed) &&
    (attempt === null || (typeof attempt === "object" && Boolean(attempt) &&
      attempt.problemId === problemId && answer(attempt.selectedAnswer) &&
      answer(attempt.correctAnswer) && typeof attempt.isCorrect === "boolean" &&
      typeof attempt.attemptedAt === "string"));
}

export function readQuickPracticeSession(): QuickPracticeSession | null {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "null") as QuickPracticeSession | null;
    if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.problemIds) ||
      parsed.problemIds.length < 1 || parsed.problemIds.length > 2 ||
      !parsed.problemIds.every(id => typeof id === "string" && idPattern.test(id)) ||
      new Set(parsed.problemIds).size !== parsed.problemIds.length ||
      !Number.isInteger(parsed.currentIndex) || parsed.currentIndex < 0 ||
      parsed.currentIndex >= parsed.problemIds.length || !Array.isArray(parsed.outcomes) ||
      parsed.outcomes.length !== parsed.currentIndex || !parsed.outcomes.every(o => validOutcomes.has(o))) return null;
    return { ...parsed, draft: validDraft(parsed.draft, parsed.problemIds[parsed.currentIndex]) ? parsed.draft : null };
  } catch {
    return null;
  }
}

export function saveQuickPracticeSession(session: QuickPracticeSession | null): boolean {
  try {
    if (session) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    else window.localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
