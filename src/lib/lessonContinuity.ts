// Lazy-loaded by the Home/Learn/Dashboard progress hook, with no problem bank.
import manifest from "../data/studyLessonManifest.json";
import {readLessonProgress, readRecentLesson} from "./lessonProgressStorage";

export type LessonProgressSummary = {id: string; title: string; completed: number; total: number};

export function readLessonContinuity() {
  const lessons: LessonProgressSummary[] = Object.entries(manifest).map(([id, lesson]) => ({
    id, title: lesson.title, completed: readLessonProgress(id, lesson.beatIds) + 1, total: lesson.beatIds.length,
  }));
  const recent = readRecentLesson();
  const unfinished = lessons.filter(l => l.completed > 0 && l.completed < l.total);
  return {
    lessons,
    completed: lessons.filter(l => l.completed === l.total).length,
    unfinished,
    // New records have an explicit last-progress pointer; older records have
    // no reliable timestamp. Choose the first unfinished curriculum lesson.
    resume: unfinished.find(l => l.id === recent) ?? unfinished[0] ?? null,
  };
}
