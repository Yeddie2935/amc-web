import { validateAttempt, type ExamAttempt } from "./examEngine";

export const EXAM_HISTORY_KEY = "mathinking-mock-exam-history-v1";
type ExamBank = Parameters<typeof validateAttempt>[1];
type HistoryStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

// Completed attempts are independent of the active-attempt slot. Dedupe by ID
// so migration, timeout, reload and another tab cannot create duplicate scores.
export function mergeExamHistory(...groups: readonly (readonly ExamAttempt[])[]): ExamAttempt[] {
  const byId = new Map<string, ExamAttempt>();
  for (const group of groups) {
    for (const attempt of group) {
      if (attempt.submittedAt !== null && !byId.has(attempt.attemptId)) byId.set(attempt.attemptId, attempt);
    }
  }
  return [...byId.values()].sort((a, b) => b.submittedAt! - a.submittedAt! || b.startedAt - a.startedAt || a.attemptId.localeCompare(b.attemptId));
}

export function readExamHistory(storage: HistoryStorage, bank: ExamBank): { attempts: ExamAttempt[]; warning: string | null } {
  try {
    const raw = storage.getItem(EXAM_HISTORY_KEY);
    if (raw === null) return { attempts: [], warning: null };
    const parsed = JSON.parse(raw);
    if (parsed?.version !== 1 || !Array.isArray(parsed.attempts)) throw Error("Invalid history");
    const valid: ExamAttempt[] = [];
    let invalid = false;
    for (const value of parsed.attempts) {
      const attempt = validateAttempt(value, bank);
      if (attempt && attempt.submittedAt !== null) valid.push(attempt);
      else invalid = true;
    }
    return { attempts: mergeExamHistory(valid), warning: invalid ? "Some incompatible saved exam results could not be restored." : null };
  } catch {
    return { attempts: [], warning: "Exam history could not be read on this browser." };
  }
}

export function saveExamHistory(storage: HistoryStorage, attempts: readonly ExamAttempt[]): boolean {
  try {
    if (attempts.length === 0) storage.removeItem(EXAM_HISTORY_KEY);
    else storage.setItem(EXAM_HISTORY_KEY, JSON.stringify({ version: 1, attempts: mergeExamHistory(attempts) }));
    return true;
  } catch {
    return false;
  }
}

export function archiveExam(storage: HistoryStorage, bank: ExamBank, existing: readonly ExamAttempt[], attempt: ExamAttempt) {
  const latest = readExamHistory(storage, bank);
  const attempts = mergeExamHistory(latest.attempts, existing, [attempt]);
  // Avoid needless writes on reloading an already archived result or
  // receiving a storage event from another tab.
  const changed = latest.warning !== null || attempts.length !== latest.attempts.length;
  return { attempts, saved: !changed || saveExamHistory(storage, attempts), warning: latest.warning };
}
