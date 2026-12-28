import {useEffect, useState} from "react";
import {LESSON_PROGRESS_EVENT, LESSON_PROGRESS_PREFIX} from "../lib/lessonProgressStorage";
import type {readLessonContinuity} from "../lib/lessonContinuity";

export function useLessonContinuity() {
  const [summary, setSummary] = useState<ReturnType<typeof readLessonContinuity> | null>(null);
  useEffect(() => {
    let active = true;
    function refresh() {
      try {
        // Avoid loading even the small manifest for a new visitor.
        let found = false;
        for (let i=0;i<window.localStorage.length;i++) if (window.localStorage.key(i)?.startsWith(LESSON_PROGRESS_PREFIX)) {found=true;break;}
        if (!found) {setSummary(null);return;}
      } catch {setSummary(null);return;}
      import("../lib/lessonContinuity").then(m => {if(active)setSummary(m.readLessonContinuity());}).catch(() => {});
    }
    function storage(e:StorageEvent) {if(e.key===null||e.key.startsWith(LESSON_PROGRESS_PREFIX))refresh();}
    function visible() {if(document.visibilityState==="visible")refresh();}
    refresh();
    window.addEventListener("storage",storage);
    window.addEventListener("pageshow",refresh);
    window.addEventListener("focus",refresh);
    window.addEventListener(LESSON_PROGRESS_EVENT,refresh);
    document.addEventListener("visibilitychange",visible);
    return () => {active=false;window.removeEventListener("storage",storage);window.removeEventListener("pageshow",refresh);window.removeEventListener("focus",refresh);window.removeEventListener(LESSON_PROGRESS_EVENT,refresh);document.removeEventListener("visibilitychange",visible);};
  }, []);
  return summary;
}
