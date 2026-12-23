const PREFIX = "fmj-amc8-lesson-progress-v1:";

export function readLessonProgress(lessonId: string, beatIds: readonly string[]): number {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(PREFIX + lessonId) || "null");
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

export function saveLessonProgress(lessonId: string, beatIds: readonly string[], completedThrough: number) {
  try {
    window.localStorage.setItem(PREFIX + lessonId, JSON.stringify(beatIds.slice(0, completedThrough + 1)));
  } catch { /* Lesson remains usable when storage is unavailable. */ }
}

export function clearLessonProgress() {
  try {
    for (let i = window.localStorage.length - 1; i >= 0; i--) {
      const key = window.localStorage.key(i);
      if (key?.startsWith(PREFIX)) window.localStorage.removeItem(key);
    }
  } catch { /* Storage may be unavailable. */ }
}
