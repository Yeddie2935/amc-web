import { studyCatalog, studyCategories, type StudyCatalog } from "./studyContent";
import {validTimingSample} from "./diagnosticTiming";
import { validateRun, type StudyEvidence, type StudyRun, type StudyOutcome, type Focus, type StudyExamAttempt } from "./studyEvidence";
import { planStats, taskStatus, type StudyPlan, type StudyTask } from "./studyPlan";
import {readOriginalAttempt,readOriginalHistory,mergeOriginalHistory} from "./originalExamStore";
import {getOriginalPaper,type OriginalPaperRef} from "./originalPaperRegistry";
import { examBank } from "./examData";
import { readExamHistory, mergeExamHistory } from "./examHistory";
import { EXAM_STORAGE_KEY, validateAttempt, type ExamAttempt } from "./examEngine";
import { scoreExam } from "./examReport";
import { readLessonProgress } from "./lessonProgressStorage";
export const STUDY_KEY="mathinking-study-plan-v1";
export type Store=Pick<Storage,"getItem"|"setItem"|"removeItem">;
export type PlanSummary={id:string;createdAt:number;finishedAt:number;completed:number;total:number;skipped:number;status:"complete"|"replaced";focus:string[];check:{correct:number;total:number;repeated:number}};
export type StudyState={version:1;revision:number;plan:StudyPlan|null;diagnostic:StudyRun|null;history:PlanSummary[];seen:string[]};
export const emptyStudy=():StudyState=>({version:1,revision:0,plan:null,diagnostic:null,history:[],seen:[]});
const obj=(v:unknown):v is Record<string,any>=>!!v&&typeof v==="object"&&!Array.isArray(v);
const stamp=(v:unknown):v is number=>typeof v==="number"&&Number.isSafeInteger(v)&&v>=0;
const string=(v:unknown):v is string=>typeof v==="string"&&v.length>0&&v.length<1000;
const id=(v:unknown):v is string=>string(v)&&/^[A-Za-z0-9_-]{1,160}$/.test(v);
const dateOrNull=(v:unknown)=>v===null||stamp(v);
function validateEvidence(v:unknown,catalog:StudyCatalog):v is StudyEvidence{
 if(!obj(v)||!obj(v.source)||!Array.isArray(v.observations)||v.observations.length>25||new Set(v.observations.map(o=>o?.id)).size!==v.observations.length)return false;
 const s=v.source;
 if(s.kind==="manual")return studyCategories(catalog).includes(s.category)&&v.observations.length===0;
 if(!["exam","original-exam","diagnostic"].includes(s.kind)||!id(s.id)||!stamp(s.completedAt))return false;
 if(s.kind==="exam"&&(!examBank.has(s.year)||!["timed","untimed"].includes(s.mode)||v.observations.length!==25||examBank.get(s.year)!.some((q,i)=>q.id!==v.observations[i]?.id)))return false;
 if(s.kind==="original-exam"){const paper=getOriginalPaper(s.paper);if(!paper||!["timed","untimed"].includes(s.mode)||v.observations.length!==25||paper.problems.some((p,i)=>p.id!==v.observations[i]?.id))return false}
 if(s.kind==="diagnostic"&&(v.observations.length<1||v.observations.length>10))return false;
 return v.observations.every(o=>obj(o)&&catalog.bank.has(o.id)&&["correct","incorrect","unanswered"].includes(o.outcome)&&typeof o.repeated==="boolean"&&(o.timing===undefined||s.kind==="diagnostic"&&validTimingSample(o.timing)));
}
function validateFocus(f:unknown,catalog:StudyCatalog):f is Focus{
 return obj(f)&&studyCategories(catalog).includes(f.category)&&string(f.reason)&&["review","speed","coverage","stretch","manual"].includes(f.kind)&&Array.isArray(f.subcategories)&&f.subcategories.every(string)&&Array.isArray(f.sourceIds)&&f.sourceIds.every(id)&&Array.isArray(f.lessonIds)&&f.lessonIds.every(id);
}
export function validatePlan(v:unknown,catalog=studyCatalog):StudyPlan|null{
 if(!obj(v)||!id(v.id)||!stamp(v.createdAt)||![10,20,30].includes(v.minutes)||!validateEvidence(v.evidence,catalog)||!Array.isArray(v.focus)||v.focus.length<1||v.focus.length>3||!v.focus.every(f=>validateFocus(f,catalog))||!string(v.note)||!Array.isArray(v.tasks)||v.tasks.length<1||v.tasks.length>9||new Set(v.tasks.map(t=>t?.id)).size!==v.tasks.length||!(v.activeTaskId===null||v.tasks.some(t=>t?.id===v.activeTaskId)))return null;
 const used=new Set(v.evidence.observations.map((o:any)=>o.id));
 const exams=v.tasks.filter((t:any)=>t?.kind==="exam");
 if(exams.length>1)return null;
 const reserved=new Set(exams.flatMap((t:any)=>examBank.get(t.year)?.map(p=>p.id)??[]));
 const exposed=new Set(v.tasks.filter((t:any)=>t?.kind==="lesson").flatMap((t:any)=>catalog.lessons[t.lessonId]?.bankIds??[]));
 for(const t of v.tasks){
  if(!obj(t)||!id(t.id)||!string(t.reason)||!Number.isInteger(t.minutes)||t.minutes<1||t.minutes>120||!Number.isInteger(t.session)||t.session<1||t.session>9||!dateOrNull(t.startedAt)||!dateOrNull(t.skippedAt))return null;
  if(t.kind==="lesson"){if(!id(t.lessonId)||!dateOrNull(t.completedAt)||!dateOrNull(t.reviewedAt))return null}
  else if(["review","practice","check"].includes(t.kind)){
   if(!Array.isArray(t.exercises)||!t.exercises.length||t.exercises.length>6||new Set(t.exercises.map((x:any)=>x?.id)).size!==t.exercises.length||t.exercises.some((x:any)=>!obj(x)||!id(x.id)||!string(x.reason)||typeof x.repeated!=="boolean"))return null;
   if(t.kind==="review"){if(!dateOrNull(t.reviewedAt)||t.exercises.some((x:any)=>!x.repeated||!used.has(x.id)))return null}
   else{
    for(const x of t.exercises){if(used.has(x.id)||reserved.has(x.id)||exposed.has(x.id)||t.kind==="check"&&x.repeated)return null;used.add(x.id)}
    if(t.run!==null){const run=validateRun(t.run,catalog);if(!run||run.mode!==t.kind||run.id!==v.id+"-"+t.id||run.ids.join("|")!==t.exercises.map((x:any)=>x.id).join("|")||t.exercises.some((x:any)=>x.repeated&&!run.repeatedIds.includes(x.id)))return null}
   }
  } else if(t.kind==="exam"){
   if(!examBank.has(t.year)||v.evidence.source.kind==="exam"&&t.year===v.evidence.source.year||!Number.isInteger(t.repeatedCount)||t.repeatedCount<0||t.repeatedCount>25||!(t.attemptId===null||id(t.attemptId)))return null;
   const r=t.result;if(r!==null&&(!t.attemptId||!obj(r)||![r.correct,r.incorrect,r.unanswered].every(n=>Number.isInteger(n)&&n>=0)||r.correct+r.incorrect+r.unanswered!==25||!["timed","untimed"].includes(r.mode)||!stamp(r.submittedAt)))return null;
  }else return null;
 }
 return v as StudyPlan;
}
function validSummary(s:any):s is PlanSummary{return obj(s)&&id(s.id)&&stamp(s.createdAt)&&stamp(s.finishedAt)&&["complete","replaced"].includes(s.status)&&[s.completed,s.total,s.skipped].every(x=>Number.isInteger(x)&&x>=0)&&s.completed+s.skipped<=s.total&&Array.isArray(s.focus)&&s.focus.every(string)&&obj(s.check)&&[s.check.correct,s.check.total,s.check.repeated].every(x=>Number.isInteger(x)&&x>=0)&&s.check.correct<=s.check.total&&s.check.repeated<=s.check.total}
export function readStudy(storage:Store,catalog=studyCatalog):{state:StudyState;warning:string|null;readable:boolean}{
 let raw:string|null;try{raw=storage.getItem(STUDY_KEY)}catch{return {state:emptyStudy(),warning:"Study progress cannot be read on this browser. Keep this tab open.",readable:false}}
 if(!raw)return {state:emptyStudy(),warning:null,readable:true};
 try{
  const p=JSON.parse(raw);
  if(!obj(p)||p.version!==1||!stamp(p.revision)||!Array.isArray(p.history)||!Array.isArray(p.seen))throw Error();
  const plan=p.plan===null?null:validatePlan(p.plan,catalog),diagnostic=p.diagnostic===null?null:validateRun(p.diagnostic,catalog);
  const history=p.history.filter(validSummary).slice(0,20),seen=[...new Set(p.seen.filter((x:unknown)=>typeof x==="string"&&catalog.bank.has(x)))];
  const incompatible=(p.plan!==null&&!plan)||(p.diagnostic!==null&&(!diagnostic||diagnostic.mode!=="diagnostic"))||history.length!==p.history.length;
  return {state:{version:1,revision:p.revision,plan,diagnostic:diagnostic?.mode==="diagnostic"?diagnostic:null,history,seen},warning:incompatible?"Some incompatible study progress could not be restored. Existing valid history was kept; unavailable content was not substituted.":null,readable:true}
 }catch{return {state:emptyStudy(),warning:"Saved study data is incompatible or damaged. You can explicitly start a new plan.",readable:true}}
}
export function saveStudy(storage:Store,state:StudyState){try{storage.setItem(STUDY_KEY,JSON.stringify(state));return true}catch{return false}}
export function updateStudy(storage:Store,current:StudyState,fn:(s:StudyState)=>StudyState,useMemory=false,lastDiskRevision?:number){
 const latest=readStudy(storage);const base=!useMemory&&latest.readable&&latest.state.revision>=current.revision?latest.state:current;
 const changed=fn(base);if(changed===base)return {state:base,saved:latest.readable&&!useMemory,warning:latest.warning,diskRevision:latest.state.revision};
 const state={...changed,revision:Math.max(current.revision,base.revision)+1} as StudyState;
 const conflict=useMemory&&latest.readable&&lastDiskRevision!==undefined&&latest.state.revision!==lastDiskRevision;
 const saved=latest.readable&&!conflict&&saveStudy(storage,state);
 return {state,saved,diskRevision:saved?state.revision:latest.state.revision,warning:saved?latest.warning:conflict?"Another tab saved a newer version while this tab had unsaved work. To avoid overwriting it, changes remain only in this tab.":"Study progress could not be saved. Keep this tab open; reload may lose recent work."};

}
export function exposedStudyIds(s:StudyState){
 const ids=new Set(s.seen);s.plan?.evidence.observations.forEach(o=>ids.add(o.id));if(s.diagnostic)for(const pid of s.diagnostic.ids)ids.add(pid);
 for(const t of s.plan?.tasks??[]){if(t.startedAt===null)continue;if(t.kind==="lesson")studyCatalog.lessons[t.lessonId]?.bankIds.forEach(id=>ids.add(id));else if(t.kind==="practice"||t.kind==="check"||t.kind==="review")t.exercises.forEach(x=>ids.add(x.id));else if(t.kind==="exam"&&t.attemptId)examBank.get(t.year)?.forEach(q=>ids.add(q.id))}
 return ids;
}
export function replacePlan(s:StudyState,plan:StudyPlan|null,now:number):StudyState{
 const old=s.plan,seen=[...exposedStudyIds(s)];let history=s.history;
 if(old){const p=planStats(old);history=[{id:old.id,createdAt:old.createdAt,finishedAt:now,completed:p.completed,total:p.total,skipped:p.skipped,status:p.finished?"complete":"replaced",focus:old.focus.map(f=>f.category),check:{correct:p.check.correct,total:p.check.total,repeated:p.check.repeated}},...history.filter(x=>x.id!==old.id)].slice(0,20) as PlanSummary[]}
 return {...s,plan,history,seen};
}
export function readStudyExams(storage:Store):{attempts:StudyExamAttempt[];active:StudyExamAttempt|null;warning:string|null}{
 const history=readExamHistory(storage,examBank);let active:ExamAttempt|null=null;
 try{active=validateAttempt(JSON.parse(storage.getItem(EXAM_STORAGE_KEY)??"null"),examBank)}catch{}
 const original=readOriginalAttempt(storage,Date.now(),undefined,false),originalHistory=readOriginalHistory(storage);
 // No timeout mutation on dashboard. The exam simulator handles expiration.
 const attempts:StudyExamAttempt[]=[...mergeExamHistory(history.attempts,active?.submittedAt!=null?[active]:[]),...mergeOriginalHistory(originalHistory.attempts,original.attempt?.submittedAt!=null?[original.attempt]:[])];
 attempts.sort((a,b)=>b.submittedAt!-a.submittedAt!||a.attemptId.localeCompare(b.attemptId));
 return {attempts,active:active?.submittedAt===null?active:original.attempt?.submittedAt===null?original.attempt:null,warning:history.warning??originalHistory.warning??original.warning};
}
export function browserSeen(storage:Store,state:StudyState,exams:readonly StudyExamAttempt[],active?:StudyExamAttempt|null){
 const seen=exposedStudyIds(state);exams.forEach(a=>a.questionIds.forEach(id=>seen.add(id)));active?.questionIds.forEach(id=>seen.add(id));readOriginalAttempt(storage,Date.now(),undefined,false).attempt?.questionIds.forEach(id=>seen.add(id));
 // Only exposure, never scored evidence; tolerate malformed legacy records.
 try{const p=JSON.parse(storage.getItem("fmj-amc8-progress-v2")??"null");for(const key of ["solvedIds","missedIds"])if(Array.isArray(p?.[key]))p[key].forEach((id:unknown)=>{if(typeof id==="string"&&studyCatalog.bank.has(id))seen.add(id)});if(Array.isArray(p?.attempts))p.attempts.forEach((a:any)=>{if(studyCatalog.bank.has(a?.problemId))seen.add(a.problemId)})}catch{}
 try{const p=JSON.parse(storage.getItem("mathinking-daily-challenge-v1")??"null");if(obj(p?.records))for(const r of Object.values(p.records)){if(obj(r)&&typeof r.challengeId==="string"){const pid=r.challengeId.split(":").at(-1);if(pid&&studyCatalog.bank.has(pid))seen.add(pid)}}}catch{}
 for(const [id,l] of Object.entries(studyCatalog.lessons)){if(readLessonProgress(id,l.beatIds)>=0)l.bankIds.forEach(pid=>seen.add(pid))}
 return seen;
}
export function reconcilePlan(p:StudyPlan,attempts:readonly StudyExamAttempt[],now:number,lessonPrefix=(id:string,beats:readonly string[])=>readLessonProgress(id,beats)):StudyPlan{
 let changed=false;
 const tasks=p.tasks.map(t=>{
  if(t.skippedAt!==null)return t;
  if(t.kind==="lesson"&&t.completedAt===null){const l=studyCatalog.lessons[t.lessonId];if(l&&lessonPrefix(t.lessonId,l.beatIds)>=l.beatIds.length-1){changed=true;return {...t,completedAt:now,startedAt:t.startedAt??now}}}
  if(t.kind==="exam"&&t.attemptId&&!t.result){const a=attempts.find((a):a is ExamAttempt=>"year" in a&&a.attemptId===t.attemptId&&a.year===t.year&&a.submittedAt!==null);if(a){const r=scoreExam(a,examBank.get(a.year)!);changed=true;return {...t,startedAt:t.startedAt??a.startedAt,result:{correct:r.correct,incorrect:r.incorrect,unanswered:r.unanswered,mode:a.mode,submittedAt:a.submittedAt!}}}}
  return t;
 });
 return changed?{...p,tasks}:p;
}
export function getStudyFollowup(storage:Store,hash:string){
 const match=/^#study-followup=([A-Za-z0-9_-]{1,160}):([A-Za-z0-9_-]{1,160})$/.exec(hash);if(!match)return null;
 const p=readStudy(storage).state.plan;if(!p||p.id!==match[1])return null;
 const task=p.tasks.find(t=>t.id===match[2]);return task?.kind==="exam"&&!task.result&&task.skippedAt===null?{planId:p.id,taskId:task.id,year:task.year,attemptId:task.attemptId}:null;
}
export function associateFollowup(storage:Store,hash:string,attempt:ExamAttempt){
 const request=getStudyFollowup(storage,hash);if(!request||request.year!==attempt.year||attempt.submittedAt!==null)return false;
 const current=readStudy(storage).state;
 const priorCompleted=readStudyExams(storage).attempts;
 const result=updateStudy(storage,current,s=>{
  if(s.plan?.id!==request.planId)return s;
  const t=s.plan.tasks.find(t=>t.id===request.taskId);if(t?.kind!=="exam"||t.result||t.skippedAt!==null||t.year!==attempt.year||priorCompleted.some(a=>"year" in a&&a.attemptId===t.attemptId&&a.year===t.year))return s;
  return {...s,plan:{...s.plan,tasks:s.plan.tasks.map(task=>task.id===t.id?{...t,attemptId:attempt.attemptId,startedAt:attempt.startedAt}:task)}}
 });
 return result.saved&&result.state.plan?.tasks.some(t=>t.kind==="exam"&&t.attemptId===attempt.attemptId);
}
export function isFollowupAttempt(storage:Store,attemptId:string){return !!readStudy(storage).state.plan?.tasks.some(t=>t.kind==="exam"&&t.attemptId===attemptId)}
