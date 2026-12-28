import {useEffect,useState} from "react";
import {LESSON_PROGRESS_PREFIX} from "../lib/lessonProgressStorage";
import type {readStudyContinuity} from "../lib/studyContinuity";

export function useStudyContinuity() {
  const [summary,setSummary]=useState<ReturnType<typeof readStudyContinuity>|null>(null);
  useEffect(()=>{
    let active=true;
    function refresh(){
      try {
        // The dashboard remains the source of truth. Only load its validation
        // code when a potentially resumable activity is actually saved.
        const candidate=JSON.parse(window.localStorage.getItem("mathinking-study-plan-v1")||"null");
        if(candidate?.version!==1||(!candidate.plan&&candidate.diagnostic?.finishedAt!==null)){setSummary(null);return;}
      } catch{setSummary(null);return;}
      import("../lib/studyContinuity").then(m=>{if(active)setSummary(m.readStudyContinuity(window.localStorage))}).catch(()=>{});
    }
    function storage(e:StorageEvent){if(e.key===null||e.key==="mathinking-study-plan-v1"||e.key.startsWith(LESSON_PROGRESS_PREFIX)||e.key.startsWith("mathinking-mock-exam")||e.key.startsWith("mathinking-original-exam"))refresh()}
    function visible(){if(document.visibilityState==="visible")refresh()}
    refresh();window.addEventListener("storage",storage);window.addEventListener("pageshow",refresh);window.addEventListener("focus",refresh);document.addEventListener("visibilitychange",visible);
    return()=>{active=false;window.removeEventListener("storage",storage);window.removeEventListener("pageshow",refresh);window.removeEventListener("focus",refresh);document.removeEventListener("visibilitychange",visible)};
  },[]);
  return summary;
}
