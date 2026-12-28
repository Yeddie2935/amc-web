export const LESSON_PROGRESS_PREFIX = "fmj-amc8-lesson-progress-v1:";
const RECENT_LESSON_KEY = LESSON_PROGRESS_PREFIX + "recent";
export const LESSON_PROGRESS_EVENT = "mathinking:lesson-progress";

export function readLessonProgress(lessonId: string, beatIds: readonly string[]): number {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(LESSON_PROGRESS_PREFIX + lessonId) || "null");
    if (!Array.isArray(saved)) return -1;
    // Only resume the unchanged, consecutive prefix. Inserting or reordering
    // a beat must not cause a student to skip new material.
    let count = 0;
    while (count < beatIds.length && saved[count] === beatIds[count]) count++;
    return count - 1;
  } catch {
    return -1;
  }
}

export function readRecentLesson(): string | null {
  try { return window.localStorage.getItem(RECENT_LESSON_KEY); }
  catch { return null; }
}

export function saveLessonProgress(lessonId: string, beatIds: readonly string[], completedThrough: number): boolean {
  try {
    // A second tab finishing an earlier step must not overwrite newer progress.
    const through = Math.max(readLessonProgress(lessonId, beatIds), completedThrough);
    window.localStorage.setItem(LESSON_PROGRESS_PREFIX + lessonId, JSON.stringify(beatIds.slice(0, through + 1)));
    // This pointer is optional; legacy progress works without it.
    try { window.localStorage.setItem(RECENT_LESSON_KEY, lessonId); } catch {}
    window.dispatchEvent(new Event(LESSON_PROGRESS_EVENT));
    return true;
  } catch { return false; }
}

export function clearLessonProgress() {
  try {
    for (let i = window.localStorage.length - 1; i >= 0; i--) {
      const key = window.localStorage.key(i);
      if (key?.startsWith(LESSON_PROGRESS_PREFIX)) window.localStorage.removeItem(key);
    }
    window.dispatchEvent(new Event(LESSON_PROGRESS_EVENT));
  } catch { /* Storage may be unavailable. */ }
}
