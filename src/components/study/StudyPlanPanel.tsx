import {useEffect,useMemo,useRef,useState} from "react";
import {recordFeatureEvent} from "../../lib/featureAnalytics";
import {getOriginalPaper,originalHref,originalQuestionLabel,originalVisualForProblem} from "../../lib/originalPaperRegistry";
import {originalAttemptLabel} from "../../lib/originalExamStore";
import {studyCatalog,studyCategories,studyProblem,studyDiagrams} from "../../lib/studyContent";
import {chooseDiagnostic,newRun,changeRun,diagnosticEvidence,examEvidence,manualEvidence,recommendStudy,type StudyEvidence,type RunAction,type StudyRun} from "../../lib/studyEvidence";
import {createStudyPlan,nextStudyTask,planStats,taskStatus,updateTask,type StudyTask,type StudyPlan,type Minutes} from "../../lib/studyPlan";
import {browserSeen,exposedStudyIds,replacePlan,reconcilePlan,type StudyState} from "../../lib/studyStore";
import {studyStorage,useStudyProgress} from "../../hooks/useStudyProgress";
import {formatSolveTime,isSlowCorrect} from "../../lib/diagnosticTiming";
import {WrittenSolution} from "../problem/WrittenSolution";
import {OriginalVisualExplanation} from "../seo/OriginalVisualExplanation";
import {StudyRunner} from "./StudyRunner";
import {readLessonProgress} from "../../lib/lessonProgressStorage";
import {readDailyHistory,dailyStats} from "../../lib/dailyProgress";
import {dailyContent} from "../../lib/dailyData";
import {easternDate} from "../../lib/dailySchedule";
import type {ProblemCategory} from "../../types/amc";
import "../../styles/studyPlan.css";

const uid=()=>globalThis.crypto?.randomUUID?.()??"study-"+Date.now()+"-"+Math.random().toString(36).slice(2);
const date=(n:number)=>new Date(n).toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"});
const title=(t:StudyTask)=>t.kind==="lesson"?studyCatalog.lessons[t.lessonId]?.title??"Lesson unavailable":t.kind==="review"?"Review your assessment":t.kind==="practice"?"Targeted practice":t.kind==="check"?"Independent understanding check":`Follow-up: ${t.year} AMC 8`;
const kind=(t:StudyTask)=>t.kind==="lesson"?"Learn":t.kind==="review"?"Review":t.kind==="practice"?"Practice":t.kind==="check"?"Check":"Exam";
const status=(t:StudyTask)=>{const s=taskStatus(t);return s==="reviewed"?"Self-reported review":s==="in-progress"?"In progress":s==="completed"?"Complete":s==="unavailable"?"Unavailable":s==="skipped"?"Skipped":"Not started"};
const sourceLabel=(e:StudyEvidence)=>e.source.kind==="exam"?`${e.source.year} AMC 8 · ${e.source.mode} · ${date(e.source.completedAt)}`:e.source.kind==="original-exam"?`${getOriginalPaper(e.source.paper)?.title??"Mathinking Original"} · v${e.source.paper.version} · original practice · ${e.source.mode} · ${date(e.source.completedAt)}`:e.source.kind==="diagnostic"?`Study diagnostic · ${date(e.source.completedAt)}`:`You selected ${e.source.category}`;
function hashExam(hash:string){const match=/^#study-exam=([A-Za-z0-9_-]{1,160})$/.exec(hash);return match?.[1]??""}
function hashTask(hash:string){return /^#study-task=([A-Za-z0-9_-]{1,160})$/.exec(hash)?.[1]??""}
function EvidenceView({evidence,snapshot,note}:{evidence:StudyEvidence;snapshot?:StudyPlan["focus"];note?:string}){
 const report=useMemo(()=>recommendStudy(evidence),[evidence]);
 return <section className="fmj-study-evidence"><p className="fmj-study-note">{sourceLabel(evidence)}</p><h3>{report.kind==="insufficient"?"Not enough evidence yet":report.kind==="manual"?"Your chosen focus":report.kind==="stretch"?"Stretch practice":report.kind==="coverage"?"Review pacing and coverage":report.kind==="speed"?"Build speed and fluency":"Good topics to review"}</h3>
 <div className="fmj-study-focus">{(snapshot??report.focus).map(f=><article key={f.category}><strong>{f.category}</strong><p>{f.reason}</p>{f.subcategories.length>0&&<small>{f.subcategories.slice(0,4).join(" · ")}</small>}{f.lessonIds.length>0&&<p><a href={`/learn/${f.lessonIds[0]}`}>{studyCatalog.lessons[f.lessonIds[0]]?.title} →</a></p>}</article>)}</div>
 <p className="fmj-study-note">{note??report.note}</p>
 {evidence.source.kind!=="manual"&&<details className="fmj-study-detail"><summary>View original assessment evidence</summary><div className="fmj-study-topic-table">{report.topics.map(t=><div key={t.category}><strong>{t.category}</strong><span>{t.total?`${t.correct}/${t.total} correct · ${t.incorrect} incorrect · ${t.unanswered} skipped`:"Not tested"}</span>{evidence.source.kind==="diagnostic"&&t.slowCorrect>0&&<small>{t.slowCorrect} slow correct (editorial target)</small>}{t.repeated>0&&<small>{t.repeated} repeated question(s)</small>}</div>)}</div><p className="fmj-study-note">Unanswered questions indicate coverage or pacing, not incorrect reasoning. Repeated questions are not independent evidence.</p>{evidence.source.kind==="diagnostic"&&<div className="fmj-study-topic-table fmj-study-timing-table">{evidence.observations.map((o,i)=><div key={o.id}><strong>Q{i+1} · {studyProblem(o.id)?.category}</strong><span>{o.outcome} · {o.timing?formatSolveTime(o.timing.elapsedMs):"Time unavailable"}</span>{o.timing&&<small>Target {formatSolveTime(o.timing.benchmarkMs)} · threshold {o.timing.slowRatio}×{o.outcome==="correct"&&!o.repeated&&isSlowCorrect(o.timing)?" · Speed practice signal":""}</small>}</div>)}</div>}{evidence.source.kind==="exam"&&<a href="/exams#exam-history">Open exam history →</a>}{evidence.source.kind==="original-exam"&&<a href={originalHref()+"#exam-history"}>Open original exam history →</a>}</details>}
 </section>
}
function PlanHistory({state}:{state:StudyState}){return state.history.length>0?<details className="fmj-study-detail"><summary>Previous plans ({state.history.length})</summary><ul className="fmj-study-history">{state.history.map(h=><li key={h.id}><strong>{h.focus.join(", ")}</strong><span>{date(h.finishedAt)} · {h.status==="complete"?"Finished":"Replaced"} · {h.completed}/{h.total} tasks completed{h.skipped?` · ${h.skipped} skipped`:""}</span>{h.check.total>0&&<small>Check: {h.check.correct}/{h.check.total} correct</small>}</li>)}</ul></details>:null}
export function StudyPlanPanel(){
 const {state,exams,warning,commit,sync}=useStudyProgress();
 const [hash,setHash]=useState(()=>window.location.hash);
 const requested=hashExam(hash);
 const [sourceMode,setSourceMode]=useState<"exam"|"diagnostic"|"manual">(()=>window.location.hash==="#study-diagnostic"?"diagnostic":exams.attempts.length?"exam":"diagnostic");
 const [examId,setExamId]=useState(()=>hashExam(window.location.hash)||exams.attempts[0]?.attemptId||"");
 const [category,setCategory]=useState<ProblemCategory|"">("");
 const [minutes,setMinutes]=useState<Minutes>(20);
 const [pending,setPending]=useState<null|{kind:"replace";plan:StudyPlan|null;expectedId:string;revision:number}|{kind:"skip";taskId:string;planId:string}|{kind:"diagnostic";expectedId:string}>(null);
 const [message,setMessage]=useState("");
 const root=useRef<HTMLElement>(null);
 const plan=state.plan;
 useEffect(()=>{if(!hash.startsWith("#study-"))return;const frame=requestAnimationFrame(()=>{const h=root.current?.querySelector<HTMLElement>(".fmj-study-card h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true});root.current?.scrollIntoView({block:"start"})}});return()=>cancelAnimationFrame(frame)},[hash]);
 useEffect(()=>{
  const change=()=>{sync();setHash(window.location.hash);const requested=hashExam(window.location.hash);if(requested){setExamId(requested);setSourceMode("exam")}else if(window.location.hash==="#study-diagnostic")setSourceMode("diagnostic")};
  window.addEventListener("popstate",change);window.addEventListener("hashchange",change);
  return()=>{window.removeEventListener("popstate",change);window.removeEventListener("hashchange",change)};
 },[]);
 function go(next:string){try{window.history.pushState(null,"",window.location.href.split("#")[0]+next)}catch{}setHash(next);requestAnimationFrame(()=>root.current?.scrollIntoView({block:"start"}))}
 const evidence=useMemo(()=>{
  if(sourceMode==="manual")return category?manualEvidence(category):null;
  if(sourceMode==="diagnostic")return state.diagnostic?diagnosticEvidence(state.diagnostic):null;
  return examEvidence(exams.attempts.find(a=>a.attemptId===examId),exams.attempts);
 },[sourceMode,category,state.diagnostic,examId,exams.attempts]);
 const report=useMemo(()=>evidence?recommendStudy(evidence):null,[evidence]);
 const builder=hash==="#study-builder"||hash==="#study-diagnostic"&&!state.diagnostic||!!requested||!plan&&(hash!=="#study-diagnostic"||!state.diagnostic);
 function newDiagnostic(){
  if(state.diagnostic?.finishedAt===null){go("#study-diagnostic");return}
  const start=(s:StudyState)=>{if(s.diagnostic?.finishedAt===null)return s;const seen=browserSeen(studyStorage(),s,exams.attempts,exams.active),selection=chooseDiagnostic(seen);return selection.ids.length?{...s,seen:[...exposedStudyIds(s)],diagnostic:newRun(uid(),"diagnostic",selection.ids,selection.repeatedIds,Date.now())}:s};
  if(state.diagnostic?.finishedAt!=null){setPending({kind:"diagnostic",expectedId:state.diagnostic.id});return}
  commit(start);go("#study-diagnostic")
 }
 function diagnosticAction(run:StudyRun,a:RunAction){
  let completed=false;
  commit(s=>{const r=s.diagnostic;if(!r||r.id!==run.id||a.kind!=="navigate"&&r.cursor!==run.cursor)return s;const next=changeRun(r,a,Date.now());completed=r.finishedAt===null&&next.finishedAt!==null;return next===r?s:{...s,diagnostic:next}});
  if(completed)recordFeatureEvent("diagnostic_completed");
 }
 function build(){
  if(!evidence||report?.kind==="insufficient")return;
  const draft=createStudyPlan(evidence,minutes,browserSeen(studyStorage(),state,exams.attempts,exams.active),uid(),Date.now());
  const newPlan=draft?reconcilePlan(draft,exams.attempts,Date.now()):null;
  if(!newPlan){setMessage("No matching plan is available. Choose a different topic.");return}
  if(plan){setPending({kind:"replace",plan:newPlan,expectedId:plan.id,revision:state.revision});return}
  const committed=commit(s=>s.plan?s:replacePlan(s,newPlan,Date.now()));
  if(committed.plan?.id===newPlan.id)recordFeatureEvent("study_plan_created");
  go("#study-plan")
 }
 function begin(t:StudyTask){
  if(!plan)return;
  let resumed=false;
  commit(s=>{
   if(s.plan?.id!==plan.id)return s;
   const current=s.plan.tasks.find(x=>x.id===t.id);if(!current||!["pending","in-progress"].includes(taskStatus(current)))return s;
   resumed=s.plan.tasks.some(x=>x.startedAt!==null);
   const next=updateTask(s.plan,t.id,x=>{
    const at=Date.now();
    if((x.kind==="practice"||x.kind==="check")&&!x.run){
     const seen=browserSeen(studyStorage(),s,exams.attempts,exams.active);
     const repetitions=x.exercises.filter(y=>y.repeated||seen.has(y.id)).map(y=>y.id);
     return {...x,startedAt:at,run:newRun(plan.id+"-"+x.id,x.kind,x.exercises.map(y=>y.id),repetitions,at)}
    }
    return {...x,startedAt:x.startedAt??at}
   });
   return {...s,plan:{...next,activeTaskId:t.id}}
  });
  if(resumed)recordFeatureEvent("study_plan_resumed");
 }
 function openTask(t:StudyTask){
  const st=taskStatus(t);
  if(t.kind==="lesson"||t.kind==="exam")return; // real links render below
  if(st==="pending"||st==="in-progress")begin(t);
  go("#study-task="+t.id)
 }
 function taskAction(t:StudyTask,run:StudyRun,a:RunAction){
  if(!plan)return;commit(s=>{if(s.plan?.id!==plan.id)return s;const updated=updateTask(s.plan,t.id,t=>{
   if((t.kind!=="practice"&&t.kind!=="check")||!t.run||t.run.id!==run.id||a.kind!=="navigate"&&t.run.cursor!==run.cursor||t.skippedAt!==null)return t;const next=changeRun(t.run,a,Date.now());return next===t.run?t:{...t,run:next}
  });return updated===s.plan?s:{...s,plan:updated}})
 }
 function markReviewed(t:StudyTask){
  if(!plan)return;commit(s=>s.plan?.id===plan.id?{...s,plan:updateTask(s.plan,t.id,x=>x.kind==="lesson"||x.kind==="review"?{...x,startedAt:x.startedAt??Date.now(),reviewedAt:x.reviewedAt??Date.now()}:x)}:s);go("#study-plan")
 }
 function confirm(){
  const value=pending;setPending(null);if(!value)return;
  let applied=false;
  if(value.kind==="replace"){
   commit(s=>{if(s.plan?.id!==value.expectedId||s.revision!==value.revision)return s;applied=true;return replacePlan(s,value.plan,Date.now())});
   if(applied){if(value.plan)recordFeatureEvent("study_plan_created");go(value.plan?"#study-plan":"#study-builder");}
  }else if(value.kind==="skip"){
   commit(s=>{if(s.plan?.id!==value.planId)return s;const t=s.plan.tasks.find(x=>x.id===value.taskId);if(!t||!["pending","in-progress","unavailable"].includes(taskStatus(t)))return s;applied=true;return {...s,plan:updateTask(s.plan,t.id,x=>({...x,skippedAt:Date.now()}))}});
   if(applied)go("#study-plan");
  }else{
   commit(s=>{if(s.diagnostic?.id!==value.expectedId||s.diagnostic.finishedAt===null)return s;const seen=browserSeen(studyStorage(),s,exams.attempts,exams.active),d=chooseDiagnostic(seen);if(!d.ids.length)return s;applied=true;return {...s,seen:[...exposedStudyIds(s)],diagnostic:newRun(uid(),"diagnostic",d.ids,d.repeatedIds,Date.now())}});
   if(applied)go("#study-diagnostic");
  }
  if(!applied)setMessage("Study progress changed while the confirmation was open. Review the current state before trying again.");
 }
 function taskLink(t:StudyTask,label?:string){
  const st=taskStatus(t);if(st==="skipped"||st==="unavailable")return null;
  if(t.kind==="lesson")return <a className="fmj-study-primary" href={`/learn/${t.lessonId}#study-lesson`} onClick={()=>begin(t)}>{label??(st==="completed"||st==="reviewed"?"Review lesson":st==="in-progress"?"Resume lesson":"Start lesson")} →</a>;
  if(t.kind==="exam")return <a className="fmj-study-primary" href={t.result?"/exams#exam-history":`/exams#study-followup=${plan?.id}:${t.id}`} onClick={()=>begin(t)}>{label??(t.result?"Exam history":t.attemptId?"Resume follow-up":"Open follow-up exam")} →</a>;
  return <button className="fmj-study-primary" onClick={()=>openTask(t)}>{label??(st==="completed"||st==="reviewed"?"Review set":st==="in-progress"?"Resume":"Start")} →</button>
 }
 const task=plan?.tasks.find(t=>t.id===hashTask(hash));
 const stats=plan?planStats(plan):null,next=plan?nextStudyTask(plan):null;
 // This uses exactly the existing daily date and validation logic, without writing to it.
 const daily=useMemo(()=>{const now=Date.now(),today=easternDate(now),history=readDailyHistory(studyStorage(),dailyContent,now);return {done:!!history.records[today],streak:dailyStats(history.records,today,dailyContent).streak}},[state.revision,exams]);
 return <section ref={root} id="study-plan" className="fmj-study" aria-label="Your study plan">
  {warning&&<p className="fmj-study-notice" role="status">{warning}</p>}{message&&<p role="status" className="fmj-study-notice">{message}</p>}
  {pending&&<div className="fmj-study-card fmj-study-confirm" role="alertdialog" aria-labelledby="study-confirm-title"><h2 id="study-confirm-title">{pending.kind==="skip"?"Skip this task?":pending.kind==="diagnostic"?"Start a new diagnostic?":pending.plan?"Replace your active plan?":"Clear your active plan?"}</h2><p>{pending.kind==="skip"?"It will be recorded as skipped, not completed.":pending.kind==="diagnostic"?"The previous diagnostic remains exposure context, but its answers will be replaced.":"The old plan is moved to a lightweight history. Exam, lesson, daily, bank and quick practice progress will not be deleted."}</p><div className="fmj-study-actions"><button autoFocus className="fmj-study-secondary" onClick={()=>setPending(null)}>Cancel</button><button className="fmj-study-primary" onClick={confirm}>{pending.kind==="skip"?"Skip task":pending.kind==="diagnostic"?"Start new diagnostic":pending.plan?"Replace plan":"Clear plan"}</button></div></div>}
  {hash==="#study-diagnostic"&&state.diagnostic?<StudyRunner run={state.diagnostic} onAction={a=>diagnosticAction(state.diagnostic!,a)} onBack={()=>go(plan?"#study-plan":"#study-builder")} onNext={()=>{setSourceMode("diagnostic");go("#study-builder")}}/>:
   task&&plan?<div className="fmj-study-task">
    {(task.kind==="practice"||task.kind==="check")&&task.run?<StudyRunner run={task.run} onAction={a=>taskAction(task,task.run!,a)} onBack={()=>go("#study-plan")} onNext={()=>go("#study-plan")}/>:
    <section className="fmj-study-card"><button className="fmj-study-secondary" onClick={()=>go("#study-plan")}>← Back to study plan</button><h2>{title(task)}</h2><p>{task.reason}</p>
      {task.kind==="review"?<><p>Open the reviewed explanations. This is review, not a new independent score.</p>{task.exercises.map(x=>{const p=studyProblem(x.id);return p?<details className="fmj-study-detail" key={p.id}><summary>{p.contest==="Original"?originalQuestionLabel(p.id):p.year+" AMC 8 Problem "+p.problemNumber}</summary><p>{p.statement}</p>{!!p.imageUrls?.length&&<div className="fmj-study-diagrams">{p.imageUrls.map((url,i)=><img key={url} src={url} alt={studyDiagrams(p.id)[i]}/>)}</div>}{p.contest==="Original"&&originalVisualForProblem(p.id)&&<details className="fmj-study-detail"><summary>Watch animated explanation</summary><OriginalVisualExplanation visual={originalVisualForProblem(p.id)!}/></details>}{p.contest!=="Original"&&Boolean(p.animation||p.animationFrames?.length)&&<p><a href={`/problems/${p.id}#animated-explanation`} target="_blank" rel="noopener">Watch animated explanation ↗</a></p>}<details className="fmj-study-detail"><summary>Read step-by-step solution</summary><WrittenSolution problem={p}/></details></details>:<p key={x.id}>Saved question unavailable.</p>})}{taskStatus(task)==="reviewed"?<p>Marked reviewed.</p>:<button className="fmj-study-primary" onClick={()=>markReviewed(task)}>Mark reviewed (self-reported)</button>}</>:taskLink(task)}
    </section>}
    {["pending","in-progress","unavailable"].includes(taskStatus(task))&&<button className="fmj-study-secondary fmj-study-skip" onClick={()=>setPending({kind:"skip",taskId:task.id,planId:plan.id})}>Skip this task</button>}
   </div>:
   builder?<section className="fmj-study-card fmj-study-builder"><div className="fmj-study-row"><div><p className="fmj-eyebrow">Personalized studying</p><h2>{plan?"Build a different study plan":"Build your study plan"}</h2></div>{plan&&<button className="fmj-study-secondary" onClick={()=>go("#study-plan")}>Keep current plan</button>}</div>
    <p>Choose what to study from a completed exam, short diagnostic, or a topic you pick. Your study progress stays in this browser.</p>
    {exams.warning&&<p role="status" className="fmj-study-notice">{exams.warning}</p>}{requested&&!exams.attempts.some(a=>a.attemptId===requested)&&<p role="status" className="fmj-study-notice">That completed exam is unavailable on this browser. Select another source.</p>}
    <fieldset className="fmj-study-sources"><legend>How should we choose your focus?</legend>
    <label><input type="radio" name="study-source" checked={sourceMode==="exam"} disabled={!exams.attempts.length} onChange={()=>{setSourceMode("exam");setExamId(exams.attempts[0]?.attemptId??"")}}/><span><strong>Use a completed practice exam</strong><small>{exams.attempts.length?"Choose a real saved result.":"No completed exams on this browser."}</small></span></label>
    {sourceMode==="exam"&&exams.attempts.length>0&&<label className="fmj-study-select">Exam attempt <select value={examId} onChange={e=>setExamId(e.target.value)}>{exams.attempts.map(a=><option key={a.attemptId} value={a.attemptId}>{"paper" in a?originalAttemptLabel(a):a.year+" AMC 8"} · {a.mode} · {date(a.submittedAt!)} ({Object.keys(a.answers).length} answered)</option>)}</select></label>}
    <label><input type="radio" name="study-source" checked={sourceMode==="diagnostic"} onChange={()=>setSourceMode("diagnostic")}/><span><strong>Take a short diagnostic</strong><small>10 archive questions across topics. Accuracy first, solving time second. Not a full AMC 8 score.</small></span></label>
    {sourceMode==="diagnostic"&&<div className="fmj-study-actions"><button className="fmj-study-secondary" onClick={newDiagnostic}>{state.diagnostic?.finishedAt===null?"Resume diagnostic":state.diagnostic?"Retake diagnostic":"Start diagnostic"}</button>{state.diagnostic?.finishedAt!=null&&<button className="fmj-study-secondary" onClick={()=>go("#study-diagnostic")}>Review completed diagnostic</button>}</div>}
    <label><input type="radio" name="study-source" checked={sourceMode==="manual"} onChange={()=>setSourceMode("manual")}/><span><strong>Choose a topic</strong><small>Pick what you want to learn; no inferred weaknesses.</small></span></label>
    {sourceMode==="manual"&&<label className="fmj-study-select">Topic <select value={category} onChange={e=>setCategory(e.target.value as ProblemCategory)}><option value="">Choose a topic</option>{studyCategories().map(c=><option key={c}>{c}</option>)}</select></label>}
    </fieldset>
    <fieldset className="fmj-study-duration"><legend>How much time per study visit?</legend>{([10,20,30] as const).map(m=><label key={m}><input type="radio" name="study-duration" checked={minutes===m} onChange={()=>setMinutes(m)}/>{m} min</label>)}</fieldset><p className="fmj-study-note">Some full interactive lessons and the optional 40-minute exam may take more than one visit. You can pause and continue later.</p>
    {evidence&&<EvidenceView evidence={evidence}/>}
    <div className="fmj-study-actions"><button className="fmj-study-primary" disabled={!evidence||report?.kind==="insufficient"} onClick={build}>Create my study plan</button><a href="/exams" className="fmj-study-secondary">Take a practice exam →</a></div>
   </section>:
   plan&&stats?<><section className="fmj-study-card fmj-study-hero"><div className="fmj-study-row"><div><p className="fmj-eyebrow">Your study plan</p><h2>{stats.finished?"Study plan finished":next?"Continue studying":"Review your study plan"}</h2><p>{sourceLabel(plan.evidence)} · {plan.minutes} min per visit</p></div><span className="fmj-study-pill">{stats.completed}/{stats.total} tasks completed</span></div><progress max={stats.total} value={stats.completed+stats.skipped} aria-label="Plan tasks resolved"/>
    {next?<div className="fmj-study-next"><div><small>Session {next.session} · {kind(next)} · {next.kind==="lesson"&&next.minutes>plan.minutes?`start with ${plan.minutes} min (~${next.minutes} min total)`:`about ${next.minutes} min`}{next.kind==="exam"?" (optional)":""}</small><h3>{title(next)}</h3><p>{next.reason}</p></div>{taskLink(next,"Continue studying")}</div>:<p>{stats.finished?"Your tasks are finished or explicitly skipped. Choose a new topic or exam when you’re ready.":"Some saved content is unavailable. Review the timeline and skip or replace if needed."}</p>}
    {stats.finished&&stats.check.total>0&&<div className="fmj-study-counts"><span><b>{stats.check.freshCorrect}/{stats.check.freshAttempted}</b>Fresh check correct/attempted</span>{stats.practice.total>0&&<span><b>{stats.practice.correct}/{stats.practice.total}</b>Practice correct</span>}{plan.tasks.filter((t):t is StudyTask&{kind:"exam"}=>t.kind==="exam"&&!!t.result).map(t=><span key={t.id}><b>{t.result!.correct}/25</b>{t.year} follow-up score</span>)}</div>}
    <p className="fmj-study-note">Work at your own pace. Missed days do not erase progress. {stats.skipped>0?`${stats.skipped} task(s) skipped.`:""}</p>
    <div className="fmj-study-actions"><button className="fmj-study-secondary" onClick={()=>go("#study-builder")}>{stats.finished?"Create another plan":"Build a different plan"}</button><button className="fmj-study-secondary" onClick={()=>setPending({kind:"replace",plan:null,expectedId:plan.id,revision:state.revision})}>Clear active plan</button></div>
   </section><section className="fmj-study-card"><EvidenceView evidence={plan.evidence} snapshot={plan.focus} note={plan.note}/></section>
   <section className="fmj-study-card" aria-label="Plan timeline"><h2>Your sessions</h2><p className="fmj-study-note">Every task is available in any order. Longer lessons can span several visits.</p><ol className="fmj-study-timeline">{plan.tasks.map(t=>{
    const st=taskStatus(t),lesson=t.kind==="lesson"?studyCatalog.lessons[t.lessonId]:null;
    return <li key={t.id}><div className="fmj-study-row"><span className="fmj-study-pill">Session {t.session} · {kind(t)}</span><span className={st==="completed"?"fmj-study-done-text":"fmj-study-note"}>{status(t)}</span></div><h3>{title(t)}</h3><p>{t.reason} · ~{t.minutes} min</p>{t.kind==="lesson"&&lesson&&<small>{Math.max(0,readLessonProgress(t.lessonId,lesson.beatIds)+1)}/{lesson.beatIds.length} lesson steps saved</small>}
    {t.kind==="check"&&st!=="completed"?<p className="fmj-study-note">{t.exercises.length} distinct questions · answers and exact question list hidden until submission</p>:(t.kind==="practice"||t.kind==="check"||t.kind==="review")&&<details className="fmj-study-detail"><summary>{t.exercises.length} exact questions{t.kind==="check"?" · answers hidden until submission":""}</summary><ul>{t.exercises.map(x=><li key={x.id}>{x.id.startsWith("mathinking-mock-")?originalQuestionLabel(x.id):x.id.replace("amc8-","").replace("-"," AMC 8 #")} · {x.reason}{x.repeated?" · review":""}</li>)}</ul></details>}
    {t.kind==="exam"&&t.repeatedCount>0&&<small>{t.repeatedCount} potentially familiar questions. Not a fresh score comparison.</small>}
    <div className="fmj-study-actions">{taskLink(t)}{t.kind==="lesson"&&["pending","in-progress"].includes(st)&&<button className="fmj-study-secondary" onClick={()=>markReviewed(t)}>Mark reviewed (self-reported)</button>}{["pending","in-progress","unavailable"].includes(st)&&<button className="fmj-study-secondary" onClick={()=>setPending({kind:"skip",taskId:t.id,planId:plan.id})}>Skip</button>}</div>
    </li>
   })}</ol></section>
   {(stats.practice.total>0||stats.check.total>0||plan.tasks.some(t=>t.kind==="exam"&&t.result))&&<section className="fmj-study-card"><h2>Study results</h2><div className="fmj-study-counts">{(plan.evidence.source.kind==="exam"||plan.evidence.source.kind==="original-exam")&&<span><b>{plan.evidence.observations.filter(o=>o.outcome==="correct").length}/25</b>{sourceLabel(plan.evidence)}</span>}{stats.practice.total>0&&<span><b>{stats.practice.correct}/{stats.practice.total}</b>Practice correct · {stats.practice.revealed} revealed</span>}{stats.check.total>0&&<span><b>{stats.check.freshCorrect}/{stats.check.freshAttempted}</b>Fresh check correct/attempted · {stats.check.skipped} skipped · {stats.check.repeated} potentially familiar</span>}{plan.tasks.filter((t):t is StudyTask&{kind:"exam"}=>t.kind==="exam"&&!!t.result).map(t=><span key={t.id}><b>{t.result!.correct}/25</b>{t.year} follow-up · {t.result!.mode}</span>)}</div><p className="fmj-study-note">These are different questions and conditions, not a controlled before/after measure or a prediction of your official score.</p></section>}
   </>:null}
  <div className="fmj-study-mini"><a href="/exams"><strong>Practice exams</strong><span>{exams.attempts.length} completed{exams.active?" · active attempt":""} →</span></a><a href="/daily"><strong>Daily Challenge</strong><span>{daily.done?"Submitted today":"Today's challenge"} · {daily.streak} day streak →</span></a></div>
  <PlanHistory state={state}/>
 </section>
}
