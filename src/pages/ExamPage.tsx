import { useEffect, useRef, useState } from "react";
import {recordFeatureEvent} from "../lib/featureAnalytics";
import { examBank, examYears } from "../lib/examData";
import { parseExamEntry, type ExamEntry } from "../lib/examEntry";
import { EXAM_STORAGE_KEY, newExamAttempt, changeAttempt, applyDeadline, elapsedSeconds, remainingSeconds, formatDuration, readExamAttempt, saveExamAttempt, type ExamMode, type ExamAttempt, type ExamAction, type ExamChoice } from "../lib/examEngine";
import { ConfirmDialog,ExamWorkspace } from "../components/seo/ExamWorkspace";
import {OriginalExamPage} from "./OriginalExamPage";
import {originalPapers,originalHref,parseOriginalEntry} from "../lib/originalPaperRegistry";
import { ExamResults } from "../components/seo/ExamResults";
import { ExamHistory } from "../components/seo/ExamHistory";
import { EXAM_HISTORY_KEY, archiveExam, mergeExamHistory, readExamHistory, saveExamHistory } from "../lib/examHistory";
import { AttributionNotice } from "../components/attribution/AttributionNotice";
import "../styles/examPage.css";
import {getStudyFollowup,associateFollowup,isFollowupAttempt} from "../lib/studyStore";

export function ExamSetup({ onStart, suggestedYear, entry }: { onStart: (year: number, mode: ExamMode) => void; suggestedYear?:number; entry?:ExamEntry|null }) {
  const [year, setYear] = useState(suggestedYear??entry?.year??examYears[0]);
  const [mode, setMode] = useState<ExamMode>(suggestedYear ? "timed" : entry?.mode??"timed");
  return <div className="fmj-exam-setup">
    <section className="fmj-exam-panel">
      <h2>Choose your exam</h2>
      {suggestedYear&&<p className="fmj-exam-note">Study plan follow-up: {suggestedYear} AMC 8. Only an attempt started for this paper from your plan will count as its follow-up.</p>}
      <label className="fmj-exam-select">Contest year <select value={year} onChange={e=>setYear(Number(e.target.value))}>{examYears.map(y=><option key={y} value={y}>{y} AMC 8</option>)}</select></label>
      <fieldset className="fmj-exam-modes"><legend>Exam mode</legend>
        <label><input type="radio" name="exam-mode" checked={mode==="timed"} onChange={()=>setMode("timed")}/><span><strong>Timed exam</strong><small>40 minutes, just like the contest. The clock continues when you leave.</small></span></label>
        <label><input type="radio" name="exam-mode" checked={mode==="untimed"} onChange={()=>setMode("untimed")}/><span><strong>Untimed rehearsal</strong><small>Work at your own pace. Results are revealed after you submit.</small></span></label>
      </fieldset>
      <button className="fmj-exam-primary" onClick={()=>onStart(year,mode)}>Start {year} exam</button>
      <p className="fmj-exam-note">25 questions • One point per correct answer • No penalty for incorrect or skipped answers.</p>
    </section>
    <section className="fmj-exam-panel"><h2>How it works</h2><ol className="fmj-exam-how"><li>Choose a past AMC 8 and your mode.</li><li>Solve one question at a time. Flag questions to revisit.</li><li>Submit to see your score and review your answers.</li><li>Use the worked explanations to prepare for your next exam.</li></ol><p className="fmj-exam-note">Free independent practice, not an official MAA administration. Use scratch paper, without a calculator, for a contest-style rehearsal.</p></section>
  </div>;
}
const storageWarning="Exam storage is unavailable. Keep this page open to avoid losing your attempt.";
const fallbackStorage={getItem:()=>{throw Error("Unavailable")},setItem:()=>{throw Error("Unavailable")},removeItem:()=>{throw Error("Unavailable")}};
function getStorage(){try{return window.localStorage}catch{return fallbackStorage}}
function readInitial(){return readExamAttempt(getStorage(),examBank,Date.now())}
function ArchiveExamPage(){
  const [initial]=useState(readInitial);
  const [followup]=useState(()=>getStudyFollowup(getStorage(),window.location.hash));
  const [entry]=useState(()=>parseExamEntry(window.location.search,examYears));
  const [entryPending,setEntryPending]=useState(true);
  const [linkedAttempt,setLinkedAttempt]=useState(followup?.attemptId??null);
  const [attempt,setAttempt]=useState<ExamAttempt|null>(initial.attempt);
  const ref=useRef(attempt);
  const storageWriteFailed=useRef(false);
  const [resuming,setResuming]=useState(!!initial.attempt&&initial.attempt.submittedAt===null);
  const [warning,setWarning]=useState(initial.warning);
  const [discard,setDiscard]=useState(false);
  const [initialHistory]=useState(()=>readExamHistory(getStorage(),examBank));
  const [history,setHistory]=useState(()=>mergeExamHistory(initialHistory.attempts,initial.attempt?[initial.attempt]:[]));
  const historyRef=useRef(history);
  const [historyWarning,setHistoryWarning]=useState(initialHistory.warning);
  const [viewedId,setViewedId]=useState<string|null>(null);
  const [clearHistory,setClearHistory]=useState(false);
  const backToHistory=useRef(false);
  const [now,setNow]=useState(Date.now);
  function updateHistory(next:ExamAttempt[]){historyRef.current=next;setHistory(next)}
  function archive(attempt:ExamAttempt){
    if(attempt.submittedAt===null)return;
    const result=archiveExam(getStorage(),examBank,historyRef.current,attempt);
    updateHistory(result.attempts);
    setHistoryWarning(result.saved?result.warning:"Your browser could not save exam history. Completed results are available only while this tab stays open.");
  }
  function commit(next:ExamAttempt|null){
    // Archive before clearing the attempt slot or replacing it; old completed
    // results remain reviewable even if the student chooses a new paper.
    const prior=ref.current;
    if(next?.submittedAt!=null)archive(next);
    else if(!next&&ref.current?.submittedAt!=null)archive(ref.current);
    ref.current=next;setAttempt(next);
    storageWriteFailed.current=!saveExamAttempt(getStorage(),next);
    if(storageWriteFailed.current)setWarning(storageWarning);
    if(next && !prior && next.submittedAt===null)recordFeatureEvent("exam_started");
    if(next?.submittedAt!=null && prior?.submittedAt===null && prior.attemptId===next.attemptId)recordFeatureEvent("exam_completed");
  }
  function act(action:ExamAction){const current=ref.current;if(current){const t=Date.now();setNow(t);const next=changeAttempt(current,action,t);if(next!==current)commit(next)}}
  function tick(){const t=Date.now();setNow(t);const current=ref.current;if(current){const next=applyDeadline(current,t);if(next!==current)commit(next)}}
  const activeAttempt=!!attempt&&attempt.submittedAt===null;
  useEffect(()=>{if(!activeAttempt)return;const id=window.setInterval(tick,500);const focus=()=>tick();window.addEventListener("focus",focus);document.addEventListener("visibilitychange",focus);return()=>{clearInterval(id);window.removeEventListener("focus",focus);document.removeEventListener("visibilitychange",focus)}},[activeAttempt]);
  useEffect(()=>{if(initial.attempt?.submittedAt!=null)archive(initial.attempt)},[]);
  useEffect(()=>{
    const receive=(e:StorageEvent)=>{
      if(e.key===EXAM_HISTORY_KEY||e.key===null){
        const result=readExamHistory(getStorage(),examBank);
        if(!result.warning)updateHistory(result.attempts);
        setHistoryWarning(result.warning);
      }
      if(e.key===EXAM_STORAGE_KEY||e.key===null){
        const result=readExamAttempt(getStorage(),examBank,Date.now());
        ref.current=result.attempt;setAttempt(result.attempt);
        setWarning(result.warning??"An exam was updated in another tab. This page is now synchronized.");
        setResuming(!!result.attempt&&result.attempt.submittedAt===null);
        setViewedId(null);setDiscard(false);setClearHistory(false);
        if(result.attempt?.submittedAt!=null)archive(result.attempt);
      }
    };
    window.addEventListener("storage",receive);
    return()=>window.removeEventListener("storage",receive);
  },[]);
  function start(year:number,mode:ExamMode){
    if(ref.current){setDiscard(true);return}
    const t=Date.now();
    // A different tab may have started an attempt before its storage event arrived.
    // When an explicit discard failed to write, the visible in-memory state is
    // authoritative for this tab; do not resurrect the stale saved attempt.
    const latest=storageWriteFailed.current?{attempt:null}:readExamAttempt(getStorage(),examBank,t);
    if(latest.attempt){
      ref.current=latest.attempt;setAttempt(latest.attempt);setResuming(latest.attempt.submittedAt===null);
      if(latest.attempt.submittedAt!==null)archive(latest.attempt);
      setWarning("A saved exam already exists. Resume it or explicitly start over.");return;
    }
    setEntryPending(false);setResuming(false);setNow(t);const next=newExamAttempt(year,mode,examBank,t,globalThis.crypto?.randomUUID?.()??`exam-${t}-${Math.random().toString(36).slice(2)}`);commit(next);
    if(followup&&year===followup.year){if(associateFollowup(getStorage(),window.location.hash,next))setLinkedAttempt(next.attemptId);else setWarning("The exam started, but this browser could not link it to your study plan. Your exam remains usable.");}

  }
  const remaining=attempt?remainingSeconds(attempt,now):null;
  const historical=!activeAttempt&&viewedId?history.find(item=>item.attemptId===viewedId):undefined;
  const view=historical?"history-results":!attempt?"setup":attempt.submittedAt!==null?"results":resuming?"resume":"active";
  const conflictsWithEntry=entryPending&&entry&&!followup&&attempt&&
    (attempt.submittedAt!==null||attempt.year!==entry.year||(entry.mode!==undefined&&attempt.mode!==entry.mode));
  function review(id:string){setViewedId(id)}
  function returnToHistory(){backToHistory.current=true;setViewedId(null)}
  function clearSavedHistory(){
    // To avoid resurrecting a completed current attempt, clearing is only
    // offered in setup when the current slot is empty.
    if(ref.current)return;
    if(saveExamHistory(getStorage(),[])){updateHistory([]);setHistoryWarning(null)}
    else setHistoryWarning("Your browser could not clear exam history. Your previous results have not been removed.");
    setClearHistory(false);
  }
  const previousView=useRef(view);
  const viewRef=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(previousView.current!==view){
      previousView.current=view;
      const heading=backToHistory.current?viewRef.current?.querySelector<HTMLElement>("#exam-history-heading"):viewRef.current?.querySelector("h2");
      backToHistory.current=false;
      if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});heading.scrollIntoView({block:"start"});}
    }
  },[view]);
  return <>
    {!!originalPapers.length&&<p><a className="fmj-exam-action" href={originalHref()}>Mathinking Original • AMC 8-style practice →</a></p>}
    {warning&&<p className="fmj-exam-warning" role="status">{warning}</p>}
    {historyWarning&&<p className="fmj-exam-warning" role="status">{historyWarning}</p>}
    {conflictsWithEntry&&entry&&attempt&&<div className="fmj-exam-warning" role="status">
      <p>You opened the {entry.year} AMC 8{entry.mode?` (${entry.mode})`:""}. {attempt.submittedAt===null?`Your ${attempt.year} exam is still in progress. Resume it or explicitly discard it to switch papers.`:`Your ${attempt.year} completed exam is saved. Choose a new exam to take the requested paper.`}</p>
      <button className="fmj-exam-action" onClick={()=>setDiscard(true)}>{attempt.submittedAt===null?`Switch to ${entry.year} exam`:`Choose ${entry.year} exam`}</button>
    </div>}
    {followup&&activeAttempt&&attempt?.attemptId!==linkedAttempt&&<p className="fmj-exam-warning">You already have an exam in progress. Resume it or explicitly start over before starting the study plan follow-up. <a href="/dashboard#study-plan">Back to study plan</a></p>}
    {(attempt?.submittedAt!=null&&isFollowupAttempt(getStorage(),attempt.attemptId)||historical&&isFollowupAttempt(getStorage(),historical.attemptId))&&<p className="fmj-exam-warning"><a href="/dashboard#study-plan">Return to your study plan to review this follow-up →</a></p>}
    <div ref={viewRef}>
    {historical?<><button className="fmj-exam-action fmj-exam-history-back" onClick={returnToHistory}>← Back to exam history</button><ExamResults key={historical.attemptId} attempt={historical}/></>:!attempt?<ExamSetup onStart={start} suggestedYear={followup?.year} entry={entry}/>:attempt.submittedAt!==null?<ExamResults key={attempt.attemptId} attempt={attempt} onNewExam={()=>setDiscard(true)}/>:resuming?<section className="fmj-exam-panel fmj-exam-resume"><h2>Resume your {attempt.year} AMC 8</h2><p>{Object.keys(attempt.answers).length} of 25 answered · {remaining===null?"Untimed":formatDuration(remaining)+" remaining"}</p><p className="fmj-exam-note">Your previous answers and flags are saved on this device. A timed exam does not pause.</p><div className="fmj-exam-dialog-actions"><button className="fmj-exam-primary" onClick={()=>{tick();setResuming(false)}}>Resume exam</button><button className="fmj-exam-action" onClick={()=>setDiscard(true)}>Start over</button></div></section>:<ExamWorkspace attempt={attempt} title={attempt.year+" AMC 8"} questions={examBank.get(attempt.year)!} now={now} onAction={act} onDiscard={()=>setDiscard(true)}/>}
    {!activeAttempt&&!historical&&<ExamHistory attempts={history} onReview={review} onClear={!attempt?()=>setClearHistory(true):undefined}/>}
    </div>
    {discard&&<ConfirmDialog title="Start a new exam?" body={activeAttempt?"This removes your in-progress exam and its saved answers. Completed exam history and other Mathinking progress are not affected.":"Choose another paper. Your completed result stays in exam history; if browser storage is unavailable, it stays only in this open tab."} confirmLabel={activeAttempt?"Discard and choose a new exam":"Choose a new exam"} onCancel={()=>setDiscard(false)} onConfirm={()=>{setDiscard(false);setResuming(false);setViewedId(null);commit(null)}}/>}
    {clearHistory&&<ConfirmDialog title="Clear exam history?" body="This permanently removes all completed exam results from this browser. Your other Mathinking progress is not affected." confirmLabel="Clear exam history" onCancel={()=>setClearHistory(false)} onConfirm={clearSavedHistory}/>}
    <AttributionNotice/>
  </>;
}

export function ExamPage(){
 const [originalEntry]=useState(()=>parseOriginalEntry(window.location.search));
 return originalEntry?<OriginalExamPage entry={originalEntry}/>:<ArchiveExamPage/>;
}
