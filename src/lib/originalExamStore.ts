import {applyDeadline,EXAM_DURATION_MS,validateAttemptCore,type ExamAttemptCore,type ExamMode} from "./examEngine";
import {getOriginalPaper,originalPaperRef,originalPapers,type OriginalPaper,type OriginalPaperRef} from "./originalPaperRegistry";
export type OriginalAttempt=ExamAttemptCore&{version:1;paper:OriginalPaperRef};
export const ORIGINAL_EXAM_STORAGE_KEY="mathinking-original-exam-v1";
export const ORIGINAL_HISTORY_KEY="mathinking-original-exam-history-v1";
type Store=Pick<Storage,"getItem"|"setItem"|"removeItem">;
export const originalAttemptLabel=(a:OriginalAttempt)=>getOriginalPaper(a.paper)?.title+" · v"+a.paper.version;
export function newOriginalAttempt(p:OriginalPaper,mode:ExamMode,now:number,id:string):OriginalAttempt{
 const attempt={version:1 as const,paper:originalPaperRef(p),attemptId:id,mode,questionIds:p.problems.map(q=>q.id),answers:{},flagged:[],activeIndex:0,startedAt:now,deadline:mode==="timed"?now+EXAM_DURATION_MS:null,submittedAt:null,reason:null};
 if(!validateOriginalAttempt(attempt,[p]))throw Error("Invalid original exam setup");
 return attempt;
}
export function validateOriginalAttempt(value:unknown,papers:readonly OriginalPaper[]=originalPapers):OriginalAttempt|null{
 if(!value||typeof value!=="object"||(value as OriginalAttempt).version!==1)return null;
 const a=value as OriginalAttempt,p=getOriginalPaper(a.paper,papers);if(!p)return null;
 const core=validateAttemptCore(a,p.problems);return core?{...core,version:1,paper:originalPaperRef(p)}:null;
}
// Stable structural fingerprint of the validated record. Do not compare raw
// JSON object property order, which changes when constructor/validator differ.
export function originalAttemptFingerprint(a:OriginalAttempt|null){
 const stable=(v:unknown):unknown=>Array.isArray(v)?v.map(stable):v&&typeof v==="object"?Object.fromEntries(Object.entries(v).sort(([a],[b])=>a.localeCompare(b)).map(([k,x])=>[k,stable(x)])):v;
 return JSON.stringify(stable(a));
}
export function mergeOriginalHistory(...groups:readonly (readonly OriginalAttempt[])[]){
 const map=new Map<string,OriginalAttempt>();for(const group of groups)for(const a of group)if(a.submittedAt!==null&&!map.has(a.attemptId))map.set(a.attemptId,a);
 return [...map.values()].sort((a,b)=>b.submittedAt!-a.submittedAt!||a.attemptId.localeCompare(b.attemptId));
}
export function readOriginalAttempt(storage:Store,now:number,papers=originalPapers,expire=true):{attempt:OriginalAttempt|null;warning:string|null;invalidSaved?:boolean}{
 try{
  const raw=storage.getItem(ORIGINAL_EXAM_STORAGE_KEY);if(raw===null)return {attempt:null,warning:null};
  let parsed:unknown;try{parsed=JSON.parse(raw)}catch{return {attempt:null,warning:"Saved original attempt is damaged. It was not replaced.",invalidSaved:true}};
  const a=validateOriginalAttempt(parsed,papers);if(!a)return {attempt:null,warning:"Saved original paper version is unavailable or incomplete. It was not replaced.",invalidSaved:true};
  const next=expire?applyDeadline(a,now):a;
  if(next!==a&&!saveOriginalAttempt(storage,next))return {attempt:next,warning:"Original paper timed out; browser could not save its result."};
  return {attempt:next,warning:null};
 }catch{return {attempt:null,warning:"Original exam storage is unavailable or unreadable; changes may only exist in this tab."}}
}
export function saveOriginalAttempt(storage:Store,a:OriginalAttempt|null){
 try{if(a)storage.setItem(ORIGINAL_EXAM_STORAGE_KEY,JSON.stringify(a));else storage.removeItem(ORIGINAL_EXAM_STORAGE_KEY);return true}catch{return false}
}
export function readOriginalHistory(storage:Store,papers=originalPapers):{attempts:OriginalAttempt[];warning:string|null}{
 try{
  const raw=storage.getItem(ORIGINAL_HISTORY_KEY);if(raw===null)return {attempts:[],warning:null};
  const parsed=JSON.parse(raw);if(parsed?.version!==1||!Array.isArray(parsed.attempts))throw Error();
  const attempts=parsed.attempts.map((a:unknown)=>validateOriginalAttempt(a,papers)).filter((a:OriginalAttempt|null):a is OriginalAttempt=>!!a&&a.submittedAt!==null);
  return {attempts:mergeOriginalHistory(attempts),warning:attempts.length!==parsed.attempts.length?"Some original results could not be restored; their stored records were kept.":null};
 }catch{return {attempts:[],warning:"Original exam history could not be read."}}
}
export function archiveOriginal(storage:Store,existing:readonly OriginalAttempt[],attempt:OriginalAttempt,papers=originalPapers){
 const latest=readOriginalHistory(storage,papers),attempts=mergeOriginalHistory(latest.attempts,existing,[attempt]);
 if(latest.warning)return {attempts,saved:false};
 try{storage.setItem(ORIGINAL_HISTORY_KEY,JSON.stringify({version:1,attempts}));return {attempts,saved:true}}catch{return {attempts,saved:false}}
}
