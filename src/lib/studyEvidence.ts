import { studyCatalog, studyCategories, explicitOriginalLessonMatch, type StudyCatalog } from "./studyContent";
import { validateAttempt, type ExamAttempt, type ExamChoice } from "./examEngine";
import {validateOriginalAttempt,type OriginalAttempt} from "./originalExamStore";
import {getOriginalPaper,type OriginalPaperRef} from "./originalPaperRegistry";
import { examBank } from "./examData";
import { scoreExam } from "./examReport";
import {DIAGNOSTIC_BENCHMARK_SECONDS,DIAGNOSTIC_SLOW_RATIO,DIAGNOSTIC_TIMING_VERSION,validDiagnosticTiming,isSlowCorrect,type DiagnosticTiming,type TimingSample} from "./diagnosticTiming";
import type { ProblemCategory } from "../types/amc";
export type StudyOutcome="correct"|"incorrect"|"unanswered"|"revealed";
export type Observation={id:string;outcome:StudyOutcome;repeated:boolean;timing?:TimingSample};
export type StudySource={kind:"exam";id:string;year:number;mode:"timed"|"untimed";completedAt:number}|{kind:"original-exam";id:string;paper:OriginalPaperRef;mode:"timed"|"untimed";completedAt:number}|{kind:"diagnostic";id:string;completedAt:number}|{kind:"manual";category:ProblemCategory};
export type StudyEvidence={source:StudySource;observations:Observation[]};
export type TopicStats={category:ProblemCategory;correct:number;incorrect:number;unanswered:number;revealed:number;attempted:number;total:number;repeated:number;slowCorrect:number};
export type Focus={category:ProblemCategory;reason:string;subcategories:string[];sourceIds:string[];lessonIds:string[];kind:"review"|"speed"|"coverage"|"stretch"|"manual"};
export type EvidenceReport={kind:"review"|"speed"|"coverage"|"stretch"|"manual"|"insufficient";topics:TopicStats[];focus:Focus[];note:string};
export type StudyItem={choice:ExamChoice|null;state:"open"|"answered"|"skipped"|"revealed";at:number|null};
export type StudyRun={id:string;mode:"diagnostic"|"practice"|"check";ids:string[];repeatedIds:string[];cursor:number;items:Record<string,StudyItem>;startedAt:number;finishedAt:number|null;timing?:DiagnosticTiming};
export const STUDY_CHOICES=["A","B","C","D","E"] as const;
const time=(v:unknown):v is number=>typeof v==="number"&&Number.isSafeInteger(v)&&v>=0;
const object=(v:unknown):v is Record<string,any>=>!!v&&typeof v==="object"&&!Array.isArray(v);
export type StudyExamAttempt=ExamAttempt|OriginalAttempt;
export function examEvidence(attempt:unknown,previous:readonly StudyExamAttempt[]=[]):StudyEvidence|null{
 const a=validateAttempt(attempt,examBank)??validateOriginalAttempt(attempt);if(!a||a.submittedAt===null)return null;
 const prior=previous.filter(x=>x.attemptId!==a.attemptId&&x.submittedAt!==null&&x.submittedAt<=a.startedAt);
 const old=new Set(prior.flatMap(x=>x.questionIds));
 // A revised paper can contain familiar questions even when version-specific
 // IDs change; conservatively treat the same paper's earlier version as seen.
 if("paper" in a&&prior.some(x=>"paper" in x&&x.paper.id===a.paper.id))a.questionIds.forEach(id=>old.add(id));
 const report=scoreExam(a,"paper" in a?getOriginalPaper(a.paper)!.problems:examBank.get(a.year)!);
 return {source:"paper" in a?{kind:"original-exam",id:a.attemptId,paper:a.paper,mode:a.mode,completedAt:a.submittedAt}:{kind:"exam",id:a.attemptId,year:a.year,mode:a.mode,completedAt:a.submittedAt},observations:report.outcomes.map(x=>({id:x.problem.id,outcome:x.outcome,repeated:old.has(x.problem.id)}))};
}
export function newRun(id:string,mode:StudyRun["mode"],ids:string[],repeatedIds:string[],now:number,catalog=studyCatalog):StudyRun{
 if(!id||!time(now)||!ids.length||ids.length>25||new Set(ids).size!==ids.length||ids.some(id=>!catalog.bank.has(id))||repeatedIds.some(id=>!ids.includes(id)))throw Error("Invalid study questions.");
 return {id,mode,ids:[...ids],repeatedIds:[...new Set(repeatedIds)],cursor:0,items:{},startedAt:now,finishedAt:null,...(mode==="diagnostic"?{timing:{version:DIAGNOSTIC_TIMING_VERSION,questions:Object.fromEntries(ids.map(id=>[id,{elapsedMs:0,benchmarkMs:DIAGNOSTIC_BENCHMARK_SECONDS[catalog.bank.get(id)!.difficulty]*1000,slowRatio:DIAGNOSTIC_SLOW_RATIO}]))}}:{})};
}
export function validateRun(v:unknown,catalog=studyCatalog):StudyRun|null{
 if(!object(v)||typeof v.id!=="string"||!v.id||v.id.length>160||!["diagnostic","practice","check"].includes(v.mode)||!time(v.startedAt)||!(v.finishedAt===null||time(v.finishedAt)&&v.finishedAt>=v.startedAt)||!Array.isArray(v.ids)||!v.ids.length||v.ids.length>25||new Set(v.ids).size!==v.ids.length||v.ids.some((id:unknown)=>typeof id!=="string"||!catalog.bank.has(id))||!Array.isArray(v.repeatedIds)||new Set(v.repeatedIds).size!==v.repeatedIds.length||v.repeatedIds.some((id:unknown)=>!v.ids.includes(id))||!Number.isInteger(v.cursor)||v.cursor<0||v.cursor>=v.ids.length||!object(v.items))return null;
 for(const [id,item] of Object.entries(v.items)){
  if(!v.ids.includes(id)||!object(item)||!["open","answered","skipped","revealed"].includes(item.state)||!(item.choice===null||STUDY_CHOICES.includes(item.choice))||item.state==="answered"&&item.choice===null||item.state==="skipped"&&item.choice!==null||item.state==="revealed"&&v.mode!=="practice"||!(item.state==="open"?item.at===null:time(item.at)&&item.at>=v.startedAt&&(v.finishedAt===null||item.at<=v.finishedAt)))return null;
 }
 if(v.finishedAt!==null&&v.ids.some((id:string)=>!v.items[id]||v.items[id].state==="open"))return null;
 // Timing is optional for legacy assessments. Invalid additive data must not erase answers.
 if(v.timing!==undefined&&(v.mode!=="diagnostic"||!validDiagnosticTiming(v.timing,v.ids))){const {timing,...rest}=v;return rest as StudyRun;}
 return v as StudyRun;
}
export type RunAction={kind:"time";id:string;elapsedMs:number}|{kind:"choice";choice:ExamChoice|null}|{kind:"record"}|{kind:"skip"}|{kind:"reveal"}|{kind:"navigate";index:number}|{kind:"finish"};
export function changeRun(run:StudyRun,action:RunAction,now:number):StudyRun{
 if(action.kind==="navigate")return Number.isInteger(action.index)&&action.index>=0&&action.index<run.ids.length?{...run,cursor:action.index}:run;
 if(run.finishedAt!==null)return run;
 const id=run.ids[run.cursor],item=run.items[id]??{choice:null,state:"open",at:null};
 if(action.kind==="time"){
  if(run.mode!=="diagnostic"||!run.timing||action.id!==id||item.state!=="open"||!Number.isSafeInteger(action.elapsedMs)||action.elapsedMs<=0)return run;
  const sample=run.timing.questions[id];const elapsedMs=sample.elapsedMs+action.elapsedMs;
  if(!Number.isSafeInteger(elapsedMs))return run;
  return {...run,timing:{...run.timing,questions:{...run.timing.questions,[id]:{...sample,elapsedMs}}}};
 }
 if(!time(now))return run;
 const at=Math.max(run.startedAt,now,...Object.values(run.items).map(x=>x.at??0));
 if(action.kind==="finish"){
  const items={...run.items};for(const pid of run.ids){if(!items[pid]||items[pid].state==="open"){const choice=items[pid]?.choice??null;items[pid]=choice?{choice,state:"answered",at}:{choice:null,state:"skipped",at}}}
  return {...run,items,finishedAt:at};
 }
 if(item.state!=="open")return run;
 let next:StudyItem;
 if(action.kind==="choice"&&(action.choice===null||STUDY_CHOICES.includes(action.choice)))next={choice:action.choice,state:"open",at:null};
 else if(action.kind==="record"&&item.choice)next={choice:item.choice,state:"answered",at};
 else if(action.kind==="skip")next={choice:null,state:"skipped",at};
 else if(action.kind==="reveal"&&run.mode==="practice")next={choice:null,state:"revealed",at};
 else return run;
 return {...run,items:{...run.items,[id]:next}};
}
export function runObservations(run:StudyRun,catalog=studyCatalog):Observation[]{
 return run.ids.map(id=>{const item=run.items[id],p=catalog.bank.get(id);const timing=run.timing?.questions[id];return {id,repeated:run.repeatedIds.includes(id),...(timing&&timing.elapsedMs>0?{timing}:{}),outcome:item?.state==="answered"&&p?(item.choice===p.answer?"correct":"incorrect"):item?.state==="revealed"?"revealed":"unanswered"}});
}
export function diagnosticEvidence(run:StudyRun,catalog=studyCatalog):StudyEvidence|null{
 const valid=validateRun(run,catalog);if(!valid||valid.mode!=="diagnostic"||valid.finishedAt===null)return null;
 return {source:{kind:"diagnostic",id:valid.id,completedAt:valid.finishedAt},observations:runObservations(valid,catalog)};
}
export function manualEvidence(category:ProblemCategory):StudyEvidence{return {source:{kind:"manual",category},observations:[]}}
export function chooseDiagnostic(seen:ReadonlySet<string>,catalog=studyCatalog,seed="diagnostic-v1"){
 const cats=studyCategories(catalog),chosen:string[]=[],repeated:string[]=[];
 // Deterministic, balanced passes by real category. Prefer fresh mid-level
 // items; avoid adjacent same categories and the same exam year when practical.
 const hash=(id:string)=>{let h=2166136261;for(const c of seed+id){h=Math.imul(h^c.charCodeAt(0),16777619)}return h>>>0};
 for(let pass=0;pass<2&&chosen.length<10;pass++)for(const category of cats){
  if(chosen.length>=10)break;
  const pool=[...catalog.bank.values()].filter(p=>p.contest!=="Original"&&p.category===category&&!chosen.includes(p.id)&&p.difficulty>=1&&p.difficulty<=4).sort((a,b)=>Number(seen.has(a.id))-Number(seen.has(b.id))||Math.abs(a.difficulty-(pass===0?2:3))-Math.abs(b.difficulty-(pass===0?2:3))||Number(a.year===catalog.bank.get(chosen.at(-1)??"")?.year)-Number(b.year===catalog.bank.get(chosen.at(-1)??"")?.year)||hash(a.id)-hash(b.id)||a.id.localeCompare(b.id));
  const p=pool[0];if(p){chosen.push(p.id);if(seen.has(p.id))repeated.push(p.id)}
 }
 return {ids:chosen,repeatedIds:repeated};
}
export function topicStats(obs:readonly Observation[],catalog=studyCatalog):TopicStats[]{
 const seen=new Set<string>();
 const rows=obs.filter(o=>catalog.bank.has(o.id)&&!seen.has(o.id)&&!!seen.add(o.id));
 return studyCategories(catalog).map(category=>{
  const list=rows.filter(o=>catalog.bank.get(o.id)?.category===category),count=(outcome:StudyOutcome)=>list.filter(o=>o.outcome===outcome).length;
  return {category,total:list.length,correct:count("correct"),incorrect:count("incorrect"),unanswered:count("unanswered"),revealed:count("revealed"),attempted:count("correct")+count("incorrect"),repeated:list.filter(o=>o.repeated).length,slowCorrect:list.filter(o=>o.outcome==="correct"&&!o.repeated&&isSlowCorrect(o.timing)).length}
 });
}
function lessonPicks(category:ProblemCategory,sourceIds:string[],manual:boolean,catalog:StudyCatalog){
 const evidence=sourceIds.map(id=>catalog.bank.get(id)).filter(Boolean);
 return [...catalog.mappings].map(([id,ids])=>{
  const pool=ids.map(id=>catalog.bank.get(id)).filter(p=>p?.contest!=="Original"&&p?.category===category);
  const explicit=evidence.filter(p=>p?.contest==="Original"&&explicitOriginalLessonMatch(p.id,id,catalog)).length;
  const score=evidence.reduce((sum,p)=>sum+Math.max(p?.contest==="Original"&&explicitOriginalLessonMatch(p.id,id,catalog)?8:0,...pool.map(q=>q!.id===p!.id?5:catalog.similar[p!.id]===q!.id||catalog.similar[q!.id]===p!.id?4:p!.subcategory&&q!.subcategory===p!.subcategory?2:0)),0);
  const strand=({Geometry:["G"],"Number Theory":["N"],"Counting & Probability":["C","P"],Algebra:["A"],Logic:["S"],Other:["F","S"]} as Record<string,string[]>)[category]??[];
  return {id,explicit,score:score|| (manual&&pool.length?pool.length+(strand.includes(id[0])?4:0):0)};
 }).filter(x=>x.score>0&&Object.hasOwn(catalog.lessons,x.id)).sort((a,b)=>b.explicit-a.explicit||b.score-a.score||a.id.localeCompare(b.id)).slice(0,3).map(x=>x.id);
}
export function recommendStudy(evidence:StudyEvidence,catalog=studyCatalog):EvidenceReport{
 const topics=topicStats(evidence.observations,catalog),attempted=topics.reduce((s,t)=>s+t.attempted,0);
 if(evidence.source.kind==="manual"){
  const category=evidence.source.category;if(!topics.some(t=>t.category===category))return {kind:"insufficient",topics,focus:[],note:"That topic is unavailable."};
  return {kind:"manual",topics,focus:[{category,reason:"You selected this topic. This is not an inferred weakness.",subcategories:[],sourceIds:[],lessonIds:lessonPicks(category,[],true,catalog),kind:"manual"}],note:"A student-selected focus, without assessment evidence."};
 }
 if(attempted<5)return {kind:"insufficient",topics,focus:[],note:`Only ${attempted} answers were recorded. Try a diagnostic or select a topic; skipped questions are not incorrect reasoning.`};
 const errors=topics.filter(t=>t.incorrect>0).sort((a,b)=>(b.incorrect*(b.incorrect/(b.attempted+2)))-(a.incorrect*(a.incorrect/(a.attempted+2)))||b.incorrect-a.incorrect||a.category.localeCompare(b.category));
 // Lexicographic priority, never a weighted sum of time and accuracy.
 // Familiar items and skipped questions cannot produce speed evidence.
 const slow=evidence.source.kind==="diagnostic"?topics.filter(t=>!t.incorrect&&t.slowCorrect>0).sort((a,b)=>b.slowCorrect-a.slowCorrect||maxRatio(b.category)-maxRatio(a.category)||a.category.localeCompare(b.category)):[];
 function maxRatio(category:ProblemCategory){return Math.max(0,...evidence.observations.filter(o=>catalog.bank.get(o.id)?.category===category&&o.outcome==="correct"&&!o.repeated&&isSlowCorrect(o.timing)).map(o=>o.timing!.elapsedMs/o.timing!.benchmarkMs))}
 const coverage=topics.filter(t=>t.unanswered>0).sort((a,b)=>b.unanswered-a.unanswered||a.category.localeCompare(b.category));
 const stretch=topics.filter(t=>t.attempted>0).sort((a,b)=>b.attempted-a.attempted||a.category.localeCompare(b.category));
 const kind:EvidenceReport["kind"]=errors.length?"review":slow.length?"speed":coverage.length?"coverage":"stretch";
 const ranked: {t:TopicStats;priority:Focus["kind"]}[]=errors.length||slow.length?
  [...errors.map(t=>({t,priority:"review" as const})),...slow.map(t=>({t,priority:"speed" as const}))].slice(0,3):
  (kind==="coverage"?coverage:stretch).slice(0,2).map(t=>({t,priority:kind as Focus["kind"]}));
 const focus=ranked.map(({t,priority})=>{
  const sourceIds=evidence.observations.filter(o=>catalog.bank.get(o.id)?.category===t.category&&(priority==="review"?o.outcome==="incorrect":priority==="speed"?o.outcome==="correct"&&!o.repeated&&isSlowCorrect(o.timing):priority==="coverage"?o.outcome==="unanswered":o.outcome==="correct")).map(o=>o.id);
  const subcategories=[...new Set(sourceIds.map(id=>catalog.bank.get(id)?.subcategory).filter((v):v is string=>!!v))];
  const reason=priority==="review"?`${t.correct} of ${t.attempted} attempted correct; ${t.incorrect} incorrect, ${t.unanswered} skipped. ${t.attempted<3?"Small sample — a possible topic to review.":"A good topic to review."}`:
   priority==="speed"?`Speed practice: ${t.slowCorrect} correct, unfamiliar question(s) took longer than their difficulty targets (up to ${maxRatio(t.category).toFixed(1)}×). Practice fluency; no incorrect answers in this topic.`:
   priority==="coverage"?`${t.unanswered} of ${t.total} skipped. Review pacing or coverage, not inferred weakness.`:
   `All ${t.attempted} attempted correct. Try a fresh stretch set, not remedial work.`;
  return {category:t.category,reason,subcategories,sourceIds,lessonIds:priority==="stretch"||priority==="speed"?[]:lessonPicks(t.category,sourceIds,false,catalog),kind:priority};
 });
 return {kind,topics,focus,note:"Evidence from this one assessment; small samples and repeated questions are not proof of mastery. Untested topics are unknown."+(evidence.source.kind==="original-exam"?" This Mathinking original paper is independently authored practice; its score is not calibrated against official AMC papers.":"")+(evidence.source.kind==="diagnostic"&&evidence.observations.some(o=>o.timing)?" Incorrect answers always take priority over slow correct answers. Timing is foreground solving time compared with configurable editorial targets, not observed averages.":"")};
}
