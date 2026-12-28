import { useEffect, useMemo, useRef, useState } from "react";
import { clearLessonProgress } from "../lib/lessonProgressStorage";
import { saveQuickPracticeSession } from "../lib/quickPracticeStorage";
import type { Problem } from "../types/amc";
import type { ProblemAttempt, ProblemProgress } from "../types/progress";

const STORAGE_KEY = "fmj-amc8-progress-v2";
const PROGRESS_EVENT = "mathinking:bank-progress";

const EMPTY_PROGRESS: ProblemProgress = {
  solvedIds: [],
  missedIds: [],
  bookmarkedIds: [],
  attempts: [],
};

function readProgress(): { value: ProblemProgress; raw: string | null } | null {
  let raw: string|null;
  try { raw = window.localStorage.getItem(STORAGE_KEY); }
  catch { return null; }
  if (!raw) return {value:EMPTY_PROGRESS,raw};
  try {
    const parsed = JSON.parse(raw) as Partial<ProblemProgress>;
    return {raw,value:{
      solvedIds: Array.isArray(parsed?.solvedIds) ? parsed.solvedIds.filter(id=>typeof id==="string") : [],
      missedIds: Array.isArray(parsed?.missedIds) ? parsed.missedIds.filter(id=>typeof id==="string") : [],
      bookmarkedIds: Array.isArray(parsed?.bookmarkedIds) ? parsed.bookmarkedIds.filter(id=>typeof id==="string") : [],
      attempts: Array.isArray(parsed?.attempts) ? parsed.attempts.filter(a=>a&&typeof a.problemId==="string"&&typeof a.selectedAnswer==="string"&&typeof a.correctAnswer==="string"&&typeof a.isCorrect==="boolean"&&typeof a.attemptedAt==="string") : [],
    }};
  } catch {
    return {value:EMPTY_PROGRESS,raw};
  }
}
function saveProgress(raw:string):boolean {
  try { window.localStorage.setItem(STORAGE_KEY,raw);return true; }
  catch { return false; }
}

function unique(values: string[]) {
  return Array.from(new Set(values));
}

export function useLocalProgress(problems: Problem[]) {
  const [initial]=useState(readProgress);
  const [progress,setProgress]=useState(initial?.value??EMPTY_PROGRESS);
  const memory=useRef(progress);
  const unsaved=useRef(!initial);
  const lastDisk=useRef<string|null|undefined>(initial?.raw);
  useEffect(()=>{
    function sync(){
      if(unsaved.current)return;
      const latest=readProgress();
      if(!latest||latest.raw===lastDisk.current)return;
      lastDisk.current=latest.raw;memory.current=latest.value;setProgress(latest.value);
    }
    function change(e:StorageEvent){if(e.key===null||e.key===STORAGE_KEY)sync()}
    function visible(){if(document.visibilityState==="visible")sync()}
    window.addEventListener("storage",change);
    window.addEventListener("pageshow",sync);
    window.addEventListener("focus",sync);
    window.addEventListener(PROGRESS_EVENT,sync);
    document.addEventListener("visibilitychange",visible);
    return()=>{window.removeEventListener("storage",change);window.removeEventListener("pageshow",sync);window.removeEventListener("focus",sync);window.removeEventListener(PROGRESS_EVENT,sync);document.removeEventListener("visibilitychange",visible)};
  },[]);

  function updateProgress(change:(current:ProblemProgress)=>ProblemProgress,reset=false) {
    // A tab can be open before a different tab saves an attempt. Always read
    // the latest stored data before appending; don't write a stale snapshot.
    const latest=readProgress();
    const base=latest&&!unsaved.current?latest.value:memory.current;
    const next=change(base),raw=JSON.stringify(next);
    memory.current=next;setProgress(next);
    // If this tab has unsaved work and another tab has changed disk state,
    // keep the work in memory instead of overwriting either tab's saved data.
    if(!latest||(!reset&&unsaved.current&&latest.raw!==lastDisk.current)){unsaved.current=true;return;}
    lastDisk.current=latest.raw;
    if(saveProgress(raw)){
      unsaved.current=false;lastDisk.current=raw;
      window.dispatchEvent(new Event(PROGRESS_EVENT));
    }else unsaved.current=true;
  }

  function recordAttempt(problem: Problem, selectedAnswer: string) {
    const isCorrect = selectedAnswer === problem.answer;
    const attempt: ProblemAttempt = {
      problemId: problem.id,
      selectedAnswer,
      correctAnswer: problem.answer,
      isCorrect,
      attemptedAt: new Date().toISOString(),
    };

    updateProgress(current=>({
      ...current,
      attempts: [attempt, ...current.attempts].slice(0, 500),
      solvedIds: isCorrect
        ? unique([...current.solvedIds, problem.id])
        : current.solvedIds,
      missedIds: isCorrect
        ? current.missedIds.filter((id) => id !== problem.id)
        : unique([...current.missedIds, problem.id]),
    }));
    return attempt;
  }

  function toggleBookmark(problemId: string) {
    updateProgress(current=>({
      ...current,
      bookmarkedIds: current.bookmarkedIds.includes(problemId)
        ? current.bookmarkedIds.filter(id=>id!==problemId)
        : [...current.bookmarkedIds,problemId],
    }));
  }

  function resetProgress() {
    saveQuickPracticeSession(null);
    clearLessonProgress();
    updateProgress(()=>EMPTY_PROGRESS,true);
  }

  const stats = useMemo(() => {
    const total = problems.length;
    const solved = progress.solvedIds.filter((id) =>
      problems.some((problem) => problem.id === id)
    ).length;
    const missed = progress.missedIds.filter((id) =>
      problems.some((problem) => problem.id === id)
    ).length;
    const bookmarked = progress.bookmarkedIds.filter((id) =>
      problems.some((problem) => problem.id === id)
    ).length;
    const attempts = progress.attempts.length;
    const correctAttempts = progress.attempts.filter((attempt) => attempt.isCorrect).length;
    const accuracy = attempts === 0 ? 0 : Math.round((correctAttempts / attempts) * 100);

    return {
      total,
      solved,
      missed,
      bookmarked,
      attempts,
      accuracy,
      percentSolved: total === 0 ? 0 : Math.round((solved / total) * 100),
    };
  }, [problems, progress]);

  return {
    progress,
    stats,
    recordAttempt,
    toggleBookmark,
    resetProgress,
  };
}
