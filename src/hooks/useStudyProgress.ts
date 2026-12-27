import {useEffect,useRef,useState} from "react";
import {STUDY_KEY,readStudy,updateStudy,readStudyExams,reconcilePlan,type StudyState,type Store} from "../lib/studyStore";
const denied:Store={getItem(){throw Error("Unavailable")},setItem(){throw Error("Unavailable")},removeItem(){throw Error("Unavailable")}};
export const studyStorage=():Store=>{try{return window.localStorage}catch{return denied}};
export function useStudyProgress(){
 const [initial]=useState(()=>readStudy(studyStorage()));
 const [state,setState]=useState(initial.state),ref=useRef(state);
 const [warning,setWarning]=useState(initial.warning),unsaved=useRef(!initial.readable),diskRevision=useRef(initial.state.revision);
 const [exams,setExams]=useState(()=>readStudyExams(studyStorage()));
 function commit(fn:(s:StudyState)=>StudyState){
  const result=updateStudy(studyStorage(),ref.current,fn,unsaved.current,diskRevision.current);
  ref.current=result.state;setState(result.state);unsaved.current=!result.saved;if(result.saved)diskRevision.current=result.diskRevision;setWarning(result.warning);
  return result.state;
 }
 function sync(){
  const latest=readStudy(studyStorage()),exam=readStudyExams(studyStorage());setExams(exam);
  if(!unsaved.current&&latest.readable&&latest.state.revision>=ref.current.revision){ref.current=latest.state;diskRevision.current=latest.state.revision;setState(latest.state);setWarning(latest.warning)}
  if(ref.current.plan){const plan=reconcilePlan(ref.current.plan,exam.attempts,Date.now());if(plan!==ref.current.plan)commit(s=>s.plan?.id===plan.id?{...s,plan:reconcilePlan(s.plan,exam.attempts,Date.now())}:s)}
 }
 useEffect(()=>{sync();const refresh=()=>sync();const storage=(e:StorageEvent)=>{if(e.key===null||e.key===STUDY_KEY||(e.key?.startsWith("mathinking-mock-exam")||e.key?.startsWith("mathinking-original-exam"))||e.key?.startsWith("fmj-amc8-lesson-progress"))sync()};
  window.addEventListener("storage",storage);window.addEventListener("focus",refresh);window.addEventListener("pageshow",refresh);document.addEventListener("visibilitychange",refresh);
  return()=>{window.removeEventListener("storage",storage);window.removeEventListener("focus",refresh);window.removeEventListener("pageshow",refresh);document.removeEventListener("visibilitychange",refresh)};
 },[]);
 return {state,warning,exams,commit,sync};
}
