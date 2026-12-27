import {useEffect,useLayoutEffect,useRef,useState} from "react";
import { studyProblem,studyDiagrams } from "../../lib/studyContent";
import { runObservations,type RunAction,type StudyRun } from "../../lib/studyEvidence";
import {formatSolveTime,isSlowCorrect} from "../../lib/diagnosticTiming";
import "../../styles/problemReview.css";
import type { ExamChoice } from "../../lib/examEngine";
import { CategoryBadge } from "../problem/CategoryBadge";
import { DifficultyBadge } from "../problem/DifficultyBadge";
import { WrittenSolution } from "../problem/WrittenSolution";
import { AttributionNotice } from "../attribution/AttributionNotice";
export function StudyRunner({run,onAction:dispatch,onBack:back,onNext}:{run:StudyRun;onAction:(a:RunAction)=>void;onBack:()=>void;onNext?:()=>void}){
 const question=studyProblem(run.ids[run.cursor]),item=run.items[run.ids[run.cursor]],locked=!!item&&item.state!=="open",finished=run.finishedAt!==null;
 const assessment=run.mode!=="practice",feedback=finished||!assessment&&locked;
 const [confirm,setConfirm]=useState(false);const title=useRef<HTMLHeadingElement>(null),prior=useRef(run.cursor);
 const feedbackRef=useRef<HTMLDivElement>(null),summaryRef=useRef<HTMLDivElement>(null),previous=useRef({cursor:run.cursor,locked,finished});
 useEffect(()=>{
  const old=previous.current;previous.current={cursor:run.cursor,locked,finished};
  const target=finished&&!old.finished?summaryRef.current:!assessment&&locked&&!old.locked&&old.cursor===run.cursor?feedbackRef.current:null;
  if(target){target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:"nearest"});}
 },[run.cursor,locked,finished]);

 useEffect(()=>{if(prior.current!==run.cursor){prior.current=run.cursor;title.current?.focus({preventScroll:true});title.current?.scrollIntoView({block:"nearest"})}},[run.cursor]);
 // This measures only foreground time on the current, unlocked diagnostic
 // question. Checkpoint periodically, and synchronously before navigation,
 // recording, tab hiding, or page exit. Never persist a running wall clock.
 const dispatchRef=useRef(dispatch);dispatchRef.current=dispatch;
 const flushRef=useRef<()=>void>(()=>{});
 const timingEnabled=run.mode==="diagnostic"&&!!run.timing&&!locked&&!finished;
 const currentId=run.ids[run.cursor];
 useLayoutEffect(()=>{
  if(!timingEnabled)return;
  let started:number|null=null;
  const active=()=>document.visibilityState==="visible"&&document.hasFocus();
  const begin=()=>{if(active()&&started===null)started=performance.now()};
  const flush=()=>{if(started===null)return;const now=performance.now(),elapsedMs=Math.floor(now-started);if(elapsedMs>0){started+=elapsedMs;dispatchRef.current({kind:"time",id:currentId,elapsedMs})}};
  const stop=()=>{flush();started=null};
  const visibility=()=>{if(active())begin();else stop()};
  const tick=()=>{if(active()){begin();flush()}else stop()};
  flushRef.current=flush;
  const interval=window.setInterval(tick,2000);
  window.addEventListener("focus",begin);window.addEventListener("blur",stop);
  document.addEventListener("visibilitychange",visibility);window.addEventListener("pagehide",stop);window.addEventListener("pageshow",begin);
  begin();
  return()=>{stop();flushRef.current=()=>{};window.clearInterval(interval);window.removeEventListener("focus",begin);window.removeEventListener("blur",stop);document.removeEventListener("visibilitychange",visibility);window.removeEventListener("pagehide",stop);window.removeEventListener("pageshow",begin)};
 },[run.id,currentId,timingEnabled]);
 const onAction=(action:RunAction)=>{flushRef.current();dispatch(action)};
 const onBack=()=>{flushRef.current();back()};
 const completed=run.ids.filter(id=>run.items[id]&&run.items[id].state!=="open").length;
 const obs=runObservations(run);
 const count=(state:string)=>obs.filter(x=>x.outcome===state).length;
 if(!question)return <section className="fmj-study-card"><p role="alert">This saved question is unavailable. Return to your study plan; no different question was substituted.</p><button onClick={onBack}>Back to study plan</button></section>;
 return <section className="fmj-study-run fmj-study-card" aria-label={run.mode==="diagnostic"?"Study diagnostic":run.mode==="check"?"Independent understanding check":"Targeted practice"}>
  <div className="fmj-study-row"><button className="fmj-study-secondary" onClick={onBack}>← Back to study plan</button><span className="fmj-study-pill">{run.mode==="diagnostic"?"Diagnostic":run.mode==="check"?"Independent check":"Practice"}</span></div>
  {finished?<div ref={summaryRef} className="fmj-study-result-summary" role="status"><h2>{run.mode==="diagnostic"?"Diagnostic complete":run.mode==="check"?"Understanding check complete":"Practice set complete"}</h2><div className="fmj-study-counts"><span><b>{count("correct")}</b> Correct</span><span><b>{count("incorrect")}</b> Incorrect</span><span><b>{count("unanswered")}</b> Skipped</span>{count("revealed")>0&&<span><b>{count("revealed")}</b> Revealed</span>}</div><p>{run.repeatedIds.length?run.repeatedIds.length+" questions may have been seen before. Treat them as review, not independent mastery evidence. ":""}{run.mode==="diagnostic"?"This is a study diagnostic, not a full AMC 8 score.":run.mode==="check"?"A small sample of different questions, not a controlled before/after measurement.":"Review your first submissions; revealing an answer is not a correct attempt."}</p>{run.mode==="diagnostic"&&<details open className="fmj-study-detail"><summary>Solving times by question</summary><p className="fmj-study-note">Time counts only on the active question while this tab is visible and focused. Difficulty targets are editorial estimates, not observed averages. Slow correct answers may suggest fluency practice; incorrect answers always take priority.</p><div className="fmj-study-topic-table fmj-study-timing-table">{obs.map((o,i)=><div key={o.id}><strong>Q{i+1} · {studyProblem(o.id)?.category}</strong><span>{o.outcome==="correct"?"Correct":o.outcome==="incorrect"?"Incorrect":"Skipped"} · {o.timing?formatSolveTime(o.timing.elapsedMs):"Time unavailable"}</span>{o.timing&&<small>Target {formatSolveTime(o.timing.benchmarkMs)} · threshold {o.timing.slowRatio}×{o.outcome==="correct"&&!o.repeated&&isSlowCorrect(o.timing)?" · Speed practice signal":""}</small>}</div>)}</div>{!run.timing&&<p className="fmj-study-note">This was an older assessment; no timing was collected.</p>}</details>}{onNext&&<button className="fmj-study-primary" onClick={onNext}>{run.mode==="diagnostic"?"See recommendations":"Continue studying"}</button>}</div>:<><div className="fmj-study-row"><strong>{completed} of {run.ids.length} recorded</strong><span>{assessment?"Explanations after submission":"Feedback after each question"}</span></div>{run.mode==="diagnostic"&&run.timing&&<p className="fmj-study-note">No time limit. Foreground solving time is saved and pauses when you switch tabs or leave.</p>}<progress max={run.ids.length} value={completed} aria-label="Study questions recorded"/></>}
  <div className="fmj-study-run-grid">
   <div className="fmj-study-question">
    <div className="fmj-study-row"><h2 ref={title} tabIndex={-1}>Question {run.cursor+1} of {run.ids.length}</h2>{run.repeatedIds.includes(question.id)&&<span className="fmj-study-pill">May be familiar · review</span>}</div>
    <div className="fmj-study-row"><CategoryBadge category={question.category}/><DifficultyBadge difficulty={question.difficulty}/></div>
    <p className="fmj-study-source">{question.year} AMC 8 · Problem {question.problemNumber}</p>
    <p className="fmj-study-prompt">{question.statement}</p>
    {!!question.imageUrls?.length&&<div className="fmj-study-diagrams">{question.imageUrls.map((url,i)=><img key={url} src={url} alt={studyDiagrams(question.id)[i]} />)}</div>}
    <fieldset className="fmj-study-choices"><legend>Choose one answer</legend>{question.choices!.map(c=>{
      const correct=feedback&&c.label===question.answer,wrong=feedback&&item?.choice===c.label&&!correct;
      return <label key={c.label} className={correct?"fmj-study-answer-correct":wrong?"fmj-study-answer-wrong":item?.choice===c.label?"fmj-study-answer-selected":""}><input type="radio" name={run.id+"-"+question.id} value={c.label} checked={item?.choice===c.label} disabled={locked||finished} onChange={()=>onAction({kind:"choice",choice:c.label as ExamChoice})}/><span><strong>{c.label}.</strong> {c.text}</span>{correct&&<small>Correct answer</small>}{wrong&&<small>Your answer</small>}</label>
    })}</fieldset>
    {!locked&&!finished&&<div className="fmj-study-actions"><button className="fmj-study-primary" disabled={!item?.choice} onClick={()=>onAction({kind:"record"})}>{assessment?"Record answer":"Check answer"}</button><button className="fmj-study-secondary" onClick={()=>onAction({kind:"skip"})}>Skip question</button>{!assessment&&<button className="fmj-study-secondary" onClick={()=>onAction({kind:"reveal"})}>Reveal solution (review only)</button>}</div>}
    {assessment&&locked&&!finished&&<p role="status" className="fmj-study-notice">{item.state==="skipped"?"Skipped.":"Answer recorded."} Results stay hidden until you submit the set.</p>}
    {feedback&&<div ref={feedbackRef} className="fmj-study-feedback"><p role="status"><strong>{item?.state==="revealed"?"Reviewed solution":item?.state==="skipped"?"Skipped question":item?.choice===question.answer?"Correct!":"Not quite — here’s the reasoning."}</strong> {item?.state==="answered"?"Your answer: "+item.choice+". ":""}Correct answer: {question.answer}.</p>{(question.animation||question.animationFrames?.length)&&<a className="fmj-review-animation-link" href={`/problems/${question.id}#animated-explanation`} target="_blank" rel="noopener">▶ Watch animated explanation ↗</a>}<details className="fmj-public-details"><summary>Worked solution</summary><WrittenSolution problem={question}/></details></div>}
    <div className="fmj-study-actions"><button className="fmj-study-secondary" disabled={run.cursor===0} onClick={()=>onAction({kind:"navigate",index:run.cursor-1})}>← Previous</button>{run.cursor<run.ids.length-1?<button className="fmj-study-primary" onClick={()=>onAction({kind:"navigate",index:run.cursor+1})}>Next question →</button>:!finished?<button className="fmj-study-primary" onClick={()=>setConfirm(true)}>Submit {run.mode==="practice"?"practice set":"assessment"}</button>:<button className="fmj-study-secondary" onClick={onBack}>Back to plan</button>}</div>
   </div>
   <aside className="fmj-study-run-nav"><h3>Question list</h3><div className="fmj-study-number-grid">{run.ids.map((pid,i)=><button key={pid} className={run.items[pid]&&run.items[pid].state!=="open"?"fmj-study-recorded":""} aria-current={i===run.cursor?"step":undefined} aria-label={`Question ${i+1}, ${run.items[pid]?.state??"open"}`} onClick={()=>onAction({kind:"navigate",index:i})}>{i+1}</button>)}</div>{!finished&&<button className="fmj-study-primary" onClick={()=>setConfirm(true)}>Submit set</button>}<p className="fmj-study-note">You can leave and resume from your saved position.</p></aside>
  </div>
  {confirm&&<div role="alertdialog" aria-labelledby="study-submit-heading" className="fmj-study-confirm"><h3 id="study-submit-heading">Submit this set?</h3><p>{run.ids.length-completed} questions have not been recorded. Selected answers will be submitted; blank answers become skipped. Results cannot be changed.</p><div className="fmj-study-actions"><button autoFocus className="fmj-study-secondary" onClick={()=>setConfirm(false)}>Keep working</button><button className="fmj-study-primary" onClick={()=>{setConfirm(false);onAction({kind:"finish"})}}>Submit and see results</button></div></div>}
  <AttributionNotice/>
 </section>
}
