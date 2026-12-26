import type { Problem } from "../types/amc";

export const EXAM_LENGTH = 25;
export const EXAM_DURATION_MS = 40 * 60 * 1000;
export type ExamMode = "timed" | "untimed";

export function buildExamBank(problems: readonly Problem[]) {
  const grouped = new Map<number, Problem[]>();
  for (const p of problems) {
    if (p.contest !== "AMC 8" || !Number.isInteger(p.year)) continue;
    const year = p.year!;
    const group = grouped.get(year) ?? [];
    group.push(p);
    grouped.set(year, group);
  }
  for (const [year, group] of grouped) {
    group.sort((a,b) => a.problemNumber! - b.problemNumber!);
    if (group.length !== EXAM_LENGTH || new Set(group.map(p => p.id)).size !== EXAM_LENGTH ||
      group.some((p,i) => p.problemNumber !== i + 1 || p.choices?.length !== 5 ||
        p.choices.map(c => c.label).join("") !== "ABCDE" || !p.choices.some(c => c.label === p.answer))) {
      throw new Error(`Incomplete or invalid AMC 8 exam: ${year}`);
    }
  }
  return grouped;
}

export const EXAM_STORAGE_KEY = "mathinking-mock-exam-v1";
export type ExamChoice = "A" | "B" | "C" | "D" | "E";
export type ExamAttempt = {
  version: 1; attemptId: string; year: number; mode: ExamMode;
  questionIds: string[]; answers: Record<string, ExamChoice>; flagged: string[];
  activeIndex: number; startedAt: number; deadline: number | null;
  submittedAt: number | null; reason: "submitted" | "timeout" | null;
};
type ExamBank = ReadonlyMap<number, readonly Problem[]>;
const choiceSet = new Set(["A","B","C","D","E"]);
function isObject(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}
function isTime(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

export function newExamAttempt(year: number, mode: ExamMode, bank: ExamBank, now: number, attemptId: string): ExamAttempt {
  const questions = bank.get(year);
  if (!questions || questions.length !== EXAM_LENGTH || !["timed","untimed"].includes(mode) || !isTime(now) || !attemptId) throw Error("Invalid exam setup.");
  return {version:1, attemptId, year, mode, questionIds:questions.map(q=>q.id), answers:{}, flagged:[], activeIndex:0, startedAt:now, deadline:mode==="timed"?now+EXAM_DURATION_MS:null, submittedAt:null, reason:null};
}

export function validateAttempt(value: unknown, bank: ExamBank): ExamAttempt | null {
  if (!isObject(value) || value.version!==1 || typeof value.attemptId!=="string" || !value.attemptId || value.attemptId.length>100 ||
    typeof value.year!=="number" || !Number.isInteger(value.year) || (value.mode!=="timed" && value.mode!=="untimed") || !isTime(value.startedAt)) return null;
  const questions=bank.get(value.year);
  const questionIds=value.questionIds;
  if(!questions || questions.length!==EXAM_LENGTH || !Array.isArray(questionIds) ||
    questionIds.length!==EXAM_LENGTH || questions.some((q,i)=>q.id!==questionIds[i])) return null;
  const ids=new Set(questions.map(q=>q.id));
  if (!isObject(value.answers) || Object.entries(value.answers).some(([id,answer])=>!ids.has(id) || typeof answer!=="string" || !choiceSet.has(answer))) return null;
  if(!Array.isArray(value.flagged) || new Set(value.flagged).size!==value.flagged.length || value.flagged.some(id=>typeof id!=="string" || !ids.has(id))) return null;
  if(typeof value.activeIndex!=="number" || !Number.isInteger(value.activeIndex) || value.activeIndex<0 || value.activeIndex>=EXAM_LENGTH) return null;
  if(value.deadline!==(value.mode==="timed"?value.startedAt+EXAM_DURATION_MS:null)) return null;
  if(value.submittedAt===null) {if(value.reason!==null)return null;}
  else {
    if(!isTime(value.submittedAt) || value.submittedAt<value.startedAt || (value.reason!=="submitted" && value.reason!=="timeout"))return null;
    if(value.mode==="timed" && (value.submittedAt>(value.deadline as number) || (value.reason==="timeout" && value.submittedAt!==value.deadline)))return null;
    if(value.mode==="untimed" && value.reason!=="submitted")return null;
  }
  // Return only the validated fields. Never rely on extra saved properties.
  return {version:1,attemptId:value.attemptId,year:value.year,mode:value.mode,questionIds:[...value.questionIds] as string[],
    answers:Object.fromEntries(Object.entries(value.answers)) as Record<string,ExamChoice>,flagged:[...value.flagged] as string[],
    activeIndex:value.activeIndex,startedAt:value.startedAt,deadline:value.deadline as number|null,submittedAt:value.submittedAt as number|null,reason:value.reason as ExamAttempt["reason"]};
}

export function finishAttempt(attempt: ExamAttempt, now: number): ExamAttempt {
  if(attempt.submittedAt!==null)return attempt;
  const end=Math.max(attempt.startedAt,now);
  const timeout=attempt.deadline!==null && end>=attempt.deadline;
  return {...attempt,submittedAt:timeout?attempt.deadline:end,reason:timeout?"timeout":"submitted"};
}
export function applyDeadline(attempt: ExamAttempt, now: number): ExamAttempt {
  return attempt.submittedAt===null && attempt.deadline!==null && now>=attempt.deadline?finishAttempt(attempt,now):attempt;
}
export type ExamAction = {type:"answer";id:string;choice:ExamChoice|null}|{type:"flag";id:string}|{type:"navigate";index:number}|{type:"submit"};
export function changeAttempt(attempt: ExamAttempt, action: ExamAction, now: number): ExamAttempt {
  const current=applyDeadline(attempt,now);
  if(current.submittedAt!==null)return current;
  if(action.type==="submit")return finishAttempt(current,now);
  if(action.type==="navigate")return Number.isInteger(action.index)&&action.index>=0&&action.index<EXAM_LENGTH?{...current,activeIndex:action.index}:current;
  if(!current.questionIds.includes(action.id))return current;
  if(action.type==="flag")return {...current,flagged:current.flagged.includes(action.id)?current.flagged.filter(id=>id!==action.id):[...current.flagged,action.id]};
  if(action.choice!==null&&!choiceSet.has(action.choice))return current;
  const answers={...current.answers};
  if(action.choice===null)delete answers[action.id];else answers[action.id]=action.choice;
  return {...current,answers};
}
export const remainingSeconds=(attempt:ExamAttempt, now:number)=>attempt.deadline===null?null:Math.min(EXAM_DURATION_MS/1000,Math.max(0,Math.ceil((attempt.deadline-(attempt.submittedAt??now))/1000)));
export const elapsedSeconds=(attempt:ExamAttempt,now:number)=>Math.max(0,Math.floor(((attempt.submittedAt??Math.min(now,attempt.deadline??now))-attempt.startedAt)/1000));
export const formatDuration=(seconds:number)=>`${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,"0")}`;

type ExamStorage=Pick<Storage,"getItem"|"setItem"|"removeItem">;
export function readExamAttempt(storage:ExamStorage, bank:ExamBank, now:number): {attempt:ExamAttempt|null; warning:string|null} {
  try {
    const raw=storage.getItem(EXAM_STORAGE_KEY);
    if(raw===null)return {attempt:null,warning:null};
    let parsed:unknown;
    try{parsed=JSON.parse(raw)}catch{return {attempt:null,warning:"The saved exam could not be read. You can start a new attempt."}}
    const attempt=validateAttempt(parsed,bank);
    if(!attempt)return {attempt:null,warning:"The saved exam is incompatible or incomplete. You can start a new attempt."};
    const updated=applyDeadline(attempt,now);
    if(updated!==attempt && !saveExamAttempt(storage,updated))return {attempt:updated,warning:"The timer expired, but your device could not save the result."};
    return {attempt:updated,warning:null};
  }catch{return {attempt:null,warning:"Exam storage is unavailable. Your attempt will only be kept while this page stays open."}}
}
export function saveExamAttempt(storage:ExamStorage,attempt:ExamAttempt|null):boolean {
  try{if(attempt)storage.setItem(EXAM_STORAGE_KEY,JSON.stringify(attempt));else storage.removeItem(EXAM_STORAGE_KEY);return true}catch{return false}
}
