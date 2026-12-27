import { studyCatalog, explicitOriginalLessonMatch, archiveExamplesForOriginal, type StudyCatalog } from "./studyContent";
import { recommendStudy, topicStats, type StudyEvidence, type Focus, type StudyRun, type Observation, runObservations } from "./studyEvidence";
import type { Problem } from "../types/amc";
import {originalQuestionLabel} from "./originalPaperRegistry";
export type Minutes=10|20|30;
export type StudyExercise={id:string;reason:string;repeated:boolean};
type Common={id:string;reason:string;minutes:number;session:number;startedAt:number|null;skippedAt:number|null};
export type StudyTask=Common&(
 {kind:"lesson";lessonId:string;completedAt:number|null;reviewedAt:number|null}|
 {kind:"review";exercises:StudyExercise[];reviewedAt:number|null}|
 {kind:"practice"|"check";exercises:StudyExercise[];run:StudyRun|null}|
 {kind:"exam";year:number;repeatedCount:number;attemptId:string|null;result:{correct:number;incorrect:number;unanswered:number;mode:"timed"|"untimed";submittedAt:number}|null}
);
export type StudyPlan={id:string;createdAt:number;minutes:Minutes;evidence:StudyEvidence;focus:Focus[];note:string;tasks:StudyTask[];activeTaskId:string|null};
export function createStudyPlan(evidence:StudyEvidence,minutes:Minutes,seen:ReadonlySet<string>,id:string,now:number,catalog=studyCatalog):StudyPlan|null{
 const report=recommendStudy(evidence,catalog);
 if(report.kind==="insufficient"||!report.focus.length||![10,20,30].includes(minutes))return null;
 const exposure=new Set([...seen,...evidence.observations.map(o=>o.id)]);
 const sourceIds=new Set(evidence.observations.map(o=>o.id));
 const yearGroups=new Map<number,Problem[]>();for(const p of catalog.bank.values()){if(!p.year)continue;const group=yearGroups.get(p.year)??[];group.push(p);yearGroups.set(p.year,group)}
 const sourceYear=evidence.source.kind==="exam"?evidence.source.year:null;
 const questionLabel=(id:string)=>{const p=catalog.bank.get(id);return p?(p.contest==="Original"?originalQuestionLabel(p.id):`${p.year} AMC 8 #${p.problemNumber}`):id};
 const tasks:StudyTask[]=[];let session=1;
 const base=(reason:string,time:number):Common=>({id:`task-${tasks.length+1}`,reason,minutes:time,session,startedAt:null,skippedAt:null});
 const lessonLimit=minutes===10?1:minutes===20?2:3;
 // Choose at most one specific lesson per priority in the first pass. Do not
 // add near-duplicate lessons just to reach a count.
 const selectedLessons:string[]=[];
 const covered=new Set<string>();
 function coveredBy(f:Focus,lessonId:string){
  const mapped=(catalog.mappings.get(lessonId)??[]).filter(id=>catalog.bank.get(id)?.contest!=="Original");
  return f.sourceIds.filter(id=>!!explicitOriginalLessonMatch(id,lessonId,catalog)||mapped.some(q=>{const a=catalog.bank.get(id),b=catalog.bank.get(q);return id===q||catalog.similar[id]===q||catalog.similar[q]===id||!!a?.subcategory&&a.category===b?.category&&a.subcategory===b.subcategory}));
 }
 function addLesson(f:Focus,match:string){
  selectedLessons.push(match);const l=catalog.lessons[match],mapped=(catalog.mappings.get(match)??[]).filter(id=>catalog.bank.get(id)?.contest!=="Original");
  const fresh=coveredBy(f,match).filter(id=>!covered.has(id));const source=fresh.length?fresh:f.sourceIds;
  const explicit=source.find(id=>explicitOriginalLessonMatch(id,match,catalog));
  const direct=source.find(id=>mapped.includes(id));
  const similar=source.find(id=>mapped.some(q=>catalog.similar[id]===q||catalog.similar[q]===id));
  const sub=source.find(id=>mapped.some(q=>{const a=catalog.bank.get(id),b=catalog.bank.get(q);return a?.subcategory&&a.category===b?.category&&a.subcategory===b.subcategory}));
  const why=f.kind==="manual"?`Approved example in ${f.category}, your chosen topic.`:explicit?`Reviewed match for ${questionLabel(explicit)}: ${explicitOriginalLessonMatch(explicit,match,catalog)!.reason}`:direct?`Approved lesson mapping to ${questionLabel(direct)}.`:similar?`Approved worked example is a reviewed similar question to ${questionLabel(similar)}.`:sub?`Approved example shares ${catalog.bank.get(sub)?.subcategory} with ${questionLabel(sub)}.`:`Approved example matches ${f.category}.`;
  coveredBy(f,match).forEach(id=>covered.add(id));
  tasks.push({...base(why,l.minutes),kind:"lesson",lessonId:match,completedAt:null,reviewedAt:null});session++;
 }
 for(const f of report.focus){const match=f.lessonIds.find(id=>!selectedLessons.includes(id)&&Object.hasOwn(catalog.lessons,id));if(!match||selectedLessons.length>=lessonLimit)continue;addLesson(f,match)}
 // Extra lesson only when its approved example covers an additional source
 // question/subtopic, rather than padding the duration with redundant lessons.
 while(selectedLessons.length<lessonLimit){
  const candidate=report.focus.flatMap(f=>f.lessonIds.filter(id=>!selectedLessons.includes(id)&&Object.hasOwn(catalog.lessons,id)).map(id=>({f,id,newCount:coveredBy(f,id).filter(q=>!covered.has(q)).length}))).filter(x=>x.newCount>0).sort((a,b)=>b.newCount-a.newCount||a.id.localeCompare(b.id))[0];
  if(!candidate)break;addLesson(candidate.f,candidate.id);
 }
 // If no appropriate lesson exists, review the exact missed/skipped work.
 if(!selectedLessons.length&&(report.kind==="review"||report.kind==="coverage")){
  const items=[...new Set(report.focus.filter(f=>f.kind!=="speed").flatMap(f=>f.sourceIds))].slice(0,Math.max(2,minutes/5)).map(id=>({id,reason:"Review a question from your assessment.",repeated:true}));
  if(items.length){tasks.push({...base("Review worked reasoning. This is not an independent attempt.",Math.min(minutes,items.length*3)),kind:"review",exercises:items,reviewedAt:null});session++}
 }
 const lessonExposed=new Set(selectedLessons.flatMap(id=>catalog.lessons[id].bankIds));
 // Reserve a whole different year after lessons are selected, including their
 // embedded archive examples. No designated check or follow-up question is
 // deliberately shown by a lesson we selected.
 const exactCandidates=new Set(report.focus.flatMap(f=>f.sourceIds.flatMap(id=>[catalog.similar[id],...Object.entries(catalog.similar).filter(([,target])=>target===id).map(([candidate])=>candidate)]).filter((id):id is string=>!!id)));
 const reviewedPractice=new Map(report.focus.flatMap(f=>f.sourceIds).map(id=>[id,archiveExamplesForOriginal(id,catalog)]));
 for(const rows of reviewedPractice.values())for(const id of rows.keys())exactCandidates.add(id);
 const follow=[...yearGroups].filter(([year,qs])=>year!==sourceYear&&qs.length===25&&qs.every(q=>!sourceIds.has(q.id)&&!lessonExposed.has(q.id))).map(([year,qs])=>({year,qs,repeated:qs.filter(q=>exposure.has(q.id)).length,strong:qs.filter(q=>exactCandidates.has(q.id)).length})).sort((a,b)=>a.repeated-b.repeated||a.strong-b.strong||b.year-a.year)[0];
 const reserved=new Set(follow?.qs.map(q=>q.id)??[]);
 const used=new Set<string>([...sourceIds,...reserved,...lessonExposed]);
 const practiceUsed=new Set<string>();
 const checkReserved=new Set<string>();
 const focus=report.focus;
 const setSize=minutes===10?3:minutes===20?4:5;
 const practiceSets=minutes===30&&selectedLessons.length<=1?3:2;
 const checkSize=minutes===10?4:minutes===20?5:6;
 function select(count:number,stage:number,check:boolean){
  const out:StudyExercise[]=[];
  for(let i=0;i<count;i++){
   let selected:StudyExercise|undefined;
   // Rotate focus areas, but shrink gracefully if a specific pool is exhausted.
   for(let step=0;step<focus.length&&!selected;step++){
    const f=focus[(i+(focus.some(x=>x.kind==="speed")?0:stage)+step)%focus.length];
    const examples=f.sourceIds.map(id=>catalog.bank.get(id)).filter((q):q is Problem=>!!q);
    const average=examples.length?examples.reduce((n,q)=>n+q.difficulty,0)/examples.length:2;
    const target=f.kind==="stretch"?4:f.kind==="speed"?Math.round(average):Math.min(5,Math.max(1,Math.round(average)+(check?0:stage>0?0:-1)));
    const ranked=[...catalog.bank.values()].filter(p=>p.contest!=="Original"&&p.category===f.category&&!used.has(p.id)&&(!check||!exposure.has(p.id)&&![...practiceUsed,...lessonExposed].some(id=>catalog.similar[id]===p.id||catalog.similar[p.id]===id))&&(check||![...checkReserved].some(id=>catalog.similar[id]===p.id||catalog.similar[p.id]===id))).map(p=>{
     const similar=examples.some(q=>catalog.similar[q.id]===p.id||catalog.similar[p.id]===q.id);
     const skill=!!p.subcategory&&f.subcategories.includes(p.subcategory);
     const lesson=examples.map(q=>reviewedPractice.get(q.id)?.get(p.id)).find(Boolean);
     return {p,similar,skill,lesson,match:examples.find(q=>catalog.similar[q.id]===p.id||catalog.similar[p.id]===q.id),repeated:exposure.has(p.id)}
    }).filter(x=>{const strict=(evidence.source.kind==="original-exam"&&f.sourceIds.length>0)||f.category==="Other"&&f.kind!=="manual"||check&&(f.kind==="review"||f.kind==="speed"||f.kind==="coverage")&&f.sourceIds.length>0;return !strict||x.similar||x.skill||!!x.lesson}).sort((a,b)=>Number(a.repeated)-Number(b.repeated)||Number(b.similar)-Number(a.similar)||Number(!!b.lesson)-Number(!!a.lesson)||Number(b.skill)-Number(a.skill)||Math.abs(a.p.difficulty-target)-Math.abs(b.p.difficulty-target)||a.p.id.localeCompare(b.p.id));
    const best=ranked[0];if(best){selected={id:best.p.id,repeated:best.repeated,reason:(f.kind==="speed"?"Fluency practice · ":"")+(best.similar?`Reviewed similar to ${questionLabel(best.match!.id)}`:best.lesson?`Approved archive example in ${catalog.lessons[best.lesson.lessonId].title}: ${best.lesson.reason}`:best.skill?`Same subtopic: ${best.p.subcategory}`:`Same broad topic: ${f.category}`)}}
   }
   if(!selected)break;out.push(selected);used.add(selected.id);if(!check)practiceUsed.add(selected.id);
  }
  return out;
 }
 // Reserve the independent check before practice selection so a small
 // skill pool is not consumed by practice. Neither side may include an
 // explicitly reviewed similar pair from the other.
 const check=select(checkSize,practiceSets,true);check.forEach(q=>checkReserved.add(q.id));
 for(let i=0;i<practiceSets;i++){const exercises=select(setSize,i,false);if(exercises.length){tasks.push({...base("Practice the selected skills with feedback.",Math.min(minutes,exercises.length*(minutes===10?3:4))),kind:"practice",exercises,run:null});session++}}
 if(check.length){tasks.push({...base("Try distinct questions before seeing explanations; results are a small study check.",Math.min(minutes,check.length*(minutes===10?2:3))),kind:"check",exercises:check,run:null});session++}
 if(follow){tasks.push({...base(follow.repeated?"Different paper; some questions may already be familiar.":"A different paper, reserved from this plan’s practice.",40),kind:"exam",year:follow.year,repeatedCount:follow.repeated,attemptId:null,result:null})}
 if(!tasks.length)return null;
 // A long lesson or full exam can span visits; no calendar deadlines.
 const practiceCount=tasks.filter(t=>t.kind==="practice").reduce((n,t)=>n+(t.kind==="practice"?t.exercises.length:0),0);
 let note=report.note+(practiceCount<practiceSets*setSize?" The matching practice pool is limited; we avoid unrelated filler.":"")+(check.length===0?" No fresh question matched closely enough for an independent check; review and try a different paper.":check.length<checkSize?" The fresh check is smaller because the matching pool is limited.":"");
 if(!follow)note+=" No separate complete follow-up paper is available.";
 return {id,createdAt:now,minutes,evidence,focus:report.focus,note,tasks,activeTaskId:null};
}
export function taskStatus(t:StudyTask,catalog=studyCatalog):"pending"|"in-progress"|"completed"|"reviewed"|"skipped"|"unavailable"{
 if(t.skippedAt!==null)return "skipped";
 if(t.kind==="lesson"){if(!Object.hasOwn(catalog.lessons,t.lessonId))return "unavailable";if(t.completedAt!==null)return "completed";if(t.reviewedAt!==null)return "reviewed"}
 if(t.kind==="practice"||t.kind==="check"){if(t.exercises.some(x=>!catalog.bank.has(x.id)))return "unavailable";if(t.run?.finishedAt!=null)return "completed"}
 if(t.kind==="review"){if(t.exercises.some(x=>!catalog.bank.has(x.id)))return "unavailable";if(t.reviewedAt!==null)return "reviewed"}
 if(t.kind==="exam"&&t.result)return "completed";
 return t.startedAt!==null?"in-progress":"pending";
}
export function planStats(p:StudyPlan,catalog=studyCatalog){
 const states=p.tasks.map(t=>taskStatus(t,catalog));const completed=states.filter(s=>s==="completed"||s==="reviewed").length,skipped=states.filter(s=>s==="skipped").length;
 const check=p.tasks.filter((t):t is StudyTask&{kind:"check"}=>t.kind==="check").flatMap(t=>t.run?.finishedAt!=null?runObservations(t.run,catalog):[]);
 const practice=p.tasks.filter(t=>t.kind==="practice").flatMap(t=>t.kind==="practice"&&t.run?.finishedAt!=null?runObservations(t.run,catalog):[]);
 const stats=(obs:Observation[])=>({correct:obs.filter(o=>o.outcome==="correct").length,incorrect:obs.filter(o=>o.outcome==="incorrect").length,skipped:obs.filter(o=>o.outcome==="unanswered").length,revealed:obs.filter(o=>o.outcome==="revealed").length,total:obs.length,repeated:obs.filter(o=>o.repeated).length,freshCorrect:obs.filter(o=>!o.repeated&&o.outcome==="correct").length,freshAttempted:obs.filter(o=>!o.repeated&&(o.outcome==="correct"||o.outcome==="incorrect")).length});
 return {completed,skipped,total:states.length,finished:completed+skipped===states.length,check:stats(check),practice:stats(practice)};
}
export function nextStudyTask(p:StudyPlan,catalog=studyCatalog){
 const open=p.tasks.filter(t=>["pending","in-progress"].includes(taskStatus(t,catalog)));
 return open.find(t=>t.id===p.activeTaskId)??open[0];
}
export function updateTask(p:StudyPlan,id:string,fn:(t:StudyTask)=>StudyTask):StudyPlan{
 const task=p.tasks.find(t=>t.id===id);if(!task)return p;const next=fn(task);if(next===task)return p;return {...p,tasks:p.tasks.map(t=>t.id===id?next:t)};
}
