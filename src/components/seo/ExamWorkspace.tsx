import {useEffect,useRef,useState} from "react";
import {elapsedSeconds,remainingSeconds,formatDuration,type ExamAttemptCore,type ExamAction,type ExamChoice} from "../../lib/examEngine";
import {getReviewedStatement} from "../../data/reviewedWrittenSolutions";
import overrides from "../../seo/content-overrides.json";
import type {Problem} from "../../types/amc";
export function ConfirmDialog({title,body,confirmLabel,onConfirm,onCancel}:{title:string;body:string;confirmLabel:string;onConfirm:()=>void;onCancel:()=>void}){
  const ref=useRef<HTMLDialogElement>(null);
  useEffect(()=>{ref.current?.showModal();return()=>{ref.current?.close()}},[]);
  return <dialog ref={ref} className="fmj-exam-dialog" aria-labelledby="exam-confirm-title" onCancel={e=>{e.preventDefault();onCancel()}}>
    <h2 id="exam-confirm-title">{title}</h2><p>{body}</p><div className="fmj-exam-dialog-actions"><button autoFocus className="fmj-exam-action" onClick={onCancel}>Cancel</button><button className="fmj-exam-primary" onClick={onConfirm}>{confirmLabel}</button></div>
  </dialog>;
}
export function ExamWorkspace({attempt,questions,title,diagramAlt,now,onAction,onDiscard}:{attempt:ExamAttemptCore;questions:readonly Problem[];title:string;diagramAlt?:Record<string,string[]>;now:number;onAction:(action:ExamAction)=>void;onDiscard:()=>void}){
  const problem=questions[attempt.activeIndex];
  const answered=Object.keys(attempt.answers).length;
  const seconds=remainingSeconds(attempt,now);
  const [submit,setSubmit]=useState(false);
  const examRef=useRef<HTMLElement>(null);
  const examTop=useRef<HTMLDivElement>(null);
  const questionNavigator=useRef<HTMLElement>(null);
  const questionHeading=useRef<HTMLHeadingElement>(null);
  const previousIndex=useRef(attempt.activeIndex);
  // At narrow widths the sticky clock can be taller than the old fixed scroll
  // margin. Measure it so keyboard/touch navigation never hides the target
  // behind the timer, including after resizing or increasing text size.
  useEffect(()=>{
    const top=examTop.current,exam=examRef.current;
    if(!top||!exam)return;
    const update=()=>exam.style.setProperty("--fmj-exam-top-height",Math.ceil(top.getBoundingClientRect().height)+"px");
    update();
    const observer=typeof ResizeObserver!=="undefined"?new ResizeObserver(update):null;
    observer?.observe(top);
    window.addEventListener("resize",update);
    return()=>{observer?.disconnect();window.removeEventListener("resize",update)};
  },[]);
  function revealQuestion(){
    questionHeading.current?.focus({preventScroll:true});
    questionHeading.current?.scrollIntoView({block:window.matchMedia("(max-width:768px)").matches?"start":"nearest"});
  }
  function navigate(index:number){
    // Re-selecting the current question is also a useful action when a
    // student is down in the mobile navigator; no state change is necessary.
    if(index===attempt.activeIndex)revealQuestion();
    else onAction({type:"navigate",index});
  }
  useEffect(()=>{if(previousIndex.current!==attempt.activeIndex){revealQuestion();previousIndex.current=attempt.activeIndex}},[attempt.activeIndex]);
  const flagged=attempt.flagged.includes(problem.id);
  const descriptions=diagramAlt?.[problem.id]??overrides.diagramDescriptions[problem.id as keyof typeof overrides.diagramDescriptions] as string[]|undefined;
  return <section ref={examRef} className="fmj-exam" aria-label="Active practice exam">
    <div ref={examTop} className="fmj-exam-top"><div><p className="fmj-eyebrow">{attempt.mode==="timed"?"Timed practice exam":"Untimed rehearsal"}</p><h2>{title}</h2><p className="fmj-exam-note">{answered} of 25 answered · {attempt.flagged.length} flagged</p><button className="fmj-exam-jump fmj-exam-action" onClick={()=>{questionNavigator.current?.focus({preventScroll:true});questionNavigator.current?.scrollIntoView({block:"start"})}}>Question list ↓</button></div><div className={"fmj-exam-clock"+(seconds!==null&&seconds<=60?" fmj-exam-clock-low":"")}><small>{seconds===null?"Elapsed":"Time remaining"}</small><strong role="timer" aria-label={seconds===null?"Time elapsed":"Time remaining"}>{formatDuration(seconds??elapsedSeconds(attempt,now))}</strong></div></div>
    <div className="fmj-exam-progress" role="progressbar" aria-label="Answered questions" aria-valuemin={0} aria-valuemax={25} aria-valuenow={answered}><i style={{width:`${answered/25*100}%`}}/></div>
    <div className="fmj-exam-workspace">
      <section className="fmj-exam-panel fmj-exam-question">
        <div className="fmj-exam-question-top"><h2 ref={questionHeading} tabIndex={-1}>Question {attempt.activeIndex+1} of 25</h2><button className={"fmj-exam-action"+(flagged?" fmj-exam-flagged":"")} aria-pressed={flagged} onClick={()=>onAction({type:"flag",id:problem.id})}>{flagged?"⚑ Flagged":"⚑ Flag for review"}</button></div>
        <p className="fmj-exam-prompt">{getReviewedStatement(problem)}</p>
        {!!problem.imageUrls?.length&&<div className="fmj-exam-diagrams">{problem.imageUrls.map((url,i)=><img key={url} src={url} alt={descriptions?.[i]??`Diagram ${i+1} for question ${attempt.activeIndex+1}`}/>)}</div>}
        <fieldset className="fmj-exam-choices"><legend>Choose one answer</legend>{problem.choices!.map(c=><label key={c.label} className={attempt.answers[problem.id]===c.label?"fmj-exam-choice-selected":""}><input type="radio" name={`exam-choice-${problem.id}`} value={c.label} checked={attempt.answers[problem.id]===c.label} onChange={()=>onAction({type:"answer",id:problem.id,choice:c.label as ExamChoice})}/><span><strong>{c.label}.</strong> {c.text}</span></label>)}</fieldset>
        <button className="fmj-exam-action" disabled={!attempt.answers[problem.id]} onClick={()=>onAction({type:"answer",id:problem.id,choice:null})}>Clear answer</button>
        <div className="fmj-exam-question-nav"><button className="fmj-exam-action" disabled={attempt.activeIndex===0} onClick={()=>navigate(attempt.activeIndex-1)}>← Previous</button>{attempt.activeIndex<24?<button className="fmj-exam-primary" onClick={()=>navigate(attempt.activeIndex+1)}>Next →</button>:<button className="fmj-exam-primary" onClick={()=>setSubmit(true)}>Submit exam</button>}</div>
      </section>
      <aside ref={questionNavigator} tabIndex={-1} className="fmj-exam-panel fmj-exam-navigator" id="exam-navigator" aria-label="Question navigator"><h2>Questions</h2><div className="fmj-exam-grid">{attempt.questionIds.map((id,i)=>{const isAnswered=!!attempt.answers[id],isFlagged=attempt.flagged.includes(id),current=i===attempt.activeIndex;return <button key={id} className={`fmj-exam-action ${isAnswered?"fmj-exam-answered":""} ${isFlagged?"fmj-exam-flagged":""} ${current?"fmj-exam-current":""}`} aria-current={current?"step":undefined} aria-label={`Question ${i+1}, ${isAnswered?"answered":"unanswered"}${isFlagged?", flagged":""}${current?", current":""}`} onClick={()=>navigate(i)}>{i+1}{isFlagged&&<span aria-hidden="true" className="fmj-exam-flag-mark">⚑</span>}</button>})}</div>
        <p className="fmj-exam-note">Green = answered · ⚑ = flagged · Blue outline = current</p><button className="fmj-exam-primary fmj-exam-full" onClick={()=>setSubmit(true)}>Submit exam</button><button className="fmj-exam-action fmj-exam-full fmj-exam-discard" onClick={onDiscard}>Start over</button>
      </aside>
    </div>
    {submit&&<ConfirmDialog title="Submit your exam?" body={`You have ${25-answered} unanswered question${25-answered===1?"":"s"}. Once you submit, your answers will be locked and your results shown.`} confirmLabel="Submit and see score" onCancel={()=>setSubmit(false)} onConfirm={()=>{setSubmit(false);onAction({type:"submit"})}}/>}
  </section>;
}
