import {useEffect,useRef,useState} from "react";
import {recordFeatureEvent} from "../lib/featureAnalytics";
import {ExamWorkspace,ConfirmDialog} from "../components/seo/ExamWorkspace";
import {ExamResults} from "../components/seo/ExamResults";
import {formatDuration,remainingSeconds,applyDeadline,changeAttempt,validateAttempt,EXAM_STORAGE_KEY,type ExamMode,type ExamAction} from "../lib/examEngine";
import {examBank} from "../lib/examData";
import {getOriginalPaper,latestOriginalPapers,originalHref,originalPaperKey,originalPaperRef,parseOriginalEntry} from "../lib/originalPaperRegistry";
import {archiveOriginal,newOriginalAttempt,readOriginalAttempt,readOriginalHistory,saveOriginalAttempt,mergeOriginalHistory,originalAttemptFingerprint,ORIGINAL_EXAM_STORAGE_KEY,ORIGINAL_HISTORY_KEY,originalAttemptLabel,type OriginalAttempt} from "../lib/originalExamStore";
import {scoreExam} from "../lib/examReport";
const fallbackStorage={getItem:()=>{throw Error("Unavailable")},setItem:()=>{throw Error("Unavailable")},removeItem:()=>{throw Error("Unavailable")}};
const storage=()=>{try{return window.localStorage}catch{return fallbackStorage}};
type Entry=NonNullable<ReturnType<typeof parseOriginalEntry>>;
export function OriginalExamPage({entry}:{entry:Entry}){
 const choices=latestOriginalPapers();
 const [selection,setSelection]=useState(entry.paper?originalPaperKey(originalPaperRef(entry.paper)):choices[0]?originalPaperKey(originalPaperRef(choices[0])):"");
 const [mode,setMode]=useState<ExamMode>(entry.mode??"timed");
 const selected=(entry.paper&&originalPaperKey(originalPaperRef(entry.paper))===selection?entry.paper:choices.find(p=>originalPaperKey(originalPaperRef(p))===selection));
 const [initial]=useState(()=>readOriginalAttempt(storage(),Date.now()));
 const [attempt,setAttempt]=useState(initial.attempt),ref=useRef(attempt);
 const [historyInitial]=useState(()=>readOriginalHistory(storage()));
 const [history,setHistory]=useState(()=>mergeOriginalHistory(historyInitial.attempts,attempt?[attempt]:[])),historyRef=useRef(history);
 const [warning,setWarning]=useState(initial.warning??historyInitial.warning);
 const [now,setNow]=useState(Date.now);
 const [resume,setResume]=useState(!!attempt&&attempt.submittedAt===null),[discard,setDiscard]=useState(false),[viewedId,setViewedId]=useState<string|null>(null);
 const [invalidSaved,setInvalidSaved]=useState(!!initial.invalidSaved),[confirmInvalidDiscard,setConfirmInvalidDiscard]=useState(false);
 const [confirmStart,setConfirmStart]=useState(false),[clearHistory,setClearHistory]=useState(false);
 const failedWrite=useRef(false);
 const previousDisk=useRef(originalAttemptFingerprint(initial.attempt));
 function hasArchiveActive(){try{const a=validateAttempt(JSON.parse(storage().getItem(EXAM_STORAGE_KEY)??"null"),examBank);return a?.submittedAt===null}catch{return false}}
 const active=!!attempt&&attempt.submittedAt===null;
 function setHist(next:OriginalAttempt[]){historyRef.current=next;setHistory(next)}
 function archive(a:OriginalAttempt){const result=archiveOriginal(storage(),historyRef.current,a);setHist(result.attempts);if(!result.saved)setWarning("Original history could not save. Previously stored results were preserved; keep this tab open for this result.")}
 function syncFromDisk(){
  const latest=readOriginalAttempt(storage(),Date.now());
  if(failedWrite.current){setWarning("Another tab or failed storage write may affect this attempt. Your unsaved work remains in this tab.");return}
  previousDisk.current=originalAttemptFingerprint(latest.attempt);setInvalidSaved(!!latest.invalidSaved);
  ref.current=latest.attempt;setAttempt(latest.attempt);setResume(latest.attempt?.submittedAt===null);setViewedId(null);setDiscard(false);
  if(latest.warning)setWarning(latest.warning);
  if(latest.attempt?.submittedAt!=null)archive(latest.attempt);
 }
 function commit(next:OriginalAttempt|null){
  // Recheck the saved slot immediately before any overwrite. An event could
  // still be queued in this tab while another browser tab updates the paper.
  const latest=readOriginalAttempt(storage(),Date.now(),undefined,false);
  const conflict=!!latest.invalidSaved||!latest.warning&&originalAttemptFingerprint(latest.attempt)!==previousDisk.current;
  if(conflict&&!failedWrite.current){
   if(latest.invalidSaved){setInvalidSaved(true);setWarning(latest.warning);}
   else {syncFromDisk();setWarning("Another tab changed your original exam. Synchronized instead of overwriting it.")}
   return false;
  }
  const prior=ref.current;
  if(next?.submittedAt!=null)archive(next);
  else if(!next&&ref.current?.submittedAt!=null)archive(ref.current);
  ref.current=next;setAttempt(next);
  if(conflict){failedWrite.current=true;setWarning("Another tab saved a different attempt while your work was unsaved. This tab keeps your work without overwriting the other tab.")}
  else if(!saveOriginalAttempt(storage(),next)){failedWrite.current=true;setWarning("Original exam storage is unavailable. Keep this tab open to retain your work.");}
  else{failedWrite.current=false;previousDisk.current=originalAttemptFingerprint(next)}
  if(next && !prior && next.submittedAt===null)recordFeatureEvent("exam_started");
  if(next?.submittedAt!=null && prior?.submittedAt===null && prior.attemptId===next.attemptId)recordFeatureEvent("exam_completed");
  return true;
 }
 function act(action:ExamAction){const a=ref.current;if(!a)return;const t=Date.now();setNow(t);const next=changeAttempt(a,action,t);if(next!==a)commit(next)}
 function tick(){const t=Date.now();setNow(t);const a=ref.current;if(a){const next=applyDeadline(a,t);if(next!==a)commit(next)}}
 useEffect(()=>{if(!active)return;const timer=window.setInterval(tick,500);window.addEventListener("focus",tick);document.addEventListener("visibilitychange",tick);return()=>{clearInterval(timer);window.removeEventListener("focus",tick);document.removeEventListener("visibilitychange",tick)}},[active]);
 useEffect(()=>{
  if(initial.attempt?.submittedAt!=null)archive(initial.attempt);
  const receive=(e:StorageEvent)=>{
   if(e.key===ORIGINAL_EXAM_STORAGE_KEY||e.key===null)syncFromDisk();
   if(e.key===ORIGINAL_HISTORY_KEY||e.key===null){const next=readOriginalHistory(storage());if(!next.warning)setHist(mergeOriginalHistory(next.attempts));else setWarning(next.warning)}
  };
  window.addEventListener("storage",receive);return()=>window.removeEventListener("storage",receive)
 },[]);
 function start(){
  if(!selected||entry.invalid||invalidSaved)return;
  if(ref.current){setDiscard(true);return}
  const t=Date.now(),a=newOriginalAttempt(selected,mode,t,globalThis.crypto?.randomUUID?.()??"original-"+t+"-"+Math.random().toString(36).slice(2));
  if(commit(a)){setResume(false);setNow(t);}
 }
 function choose(){
  if(hasArchiveActive())setConfirmStart(true);else start();
 }
 const paper=attempt?getOriginalPaper(attempt.paper):undefined;
 const historical=!active&&viewedId?history.find(a=>a.attemptId===viewedId):undefined;
 const requestedDifferent=entry.paper&&attempt&&originalPaperKey(attempt.paper)!==originalPaperKey(originalPaperRef(entry.paper));
 return <div className="fmj-original-exam">
  <p><a href="/exams">← Past AMC 8 exams</a></p>
  <p className="fmj-exam-note">Mathinking Original • AMC 8-style practice. Independently created; not official AMC papers. Original attempts are stored separately from historical AMC 8 attempts on this browser.</p>
  {!!choices.some(p=>p.reviewState==="candidate")&&<p role="status" className="fmj-exam-warning">Private editorial preview. Draft papers are not published or approved; results are illustrative.</p>}
  {entry.invalid&&<p role="status" className="fmj-exam-warning">That original paper or version is unavailable, or the link has invalid options. <a href={originalHref()}>Browse available original papers</a>.</p>}
  {warning&&<p role="status" className="fmj-exam-warning">{warning}</p>}{invalidSaved&&<p><button className="fmj-exam-action" onClick={()=>setConfirmInvalidDiscard(true)}>Discard unavailable saved original attempt</button></p>}
  {requestedDifferent&&<p role="status" className="fmj-exam-warning">You opened {entry.paper!.title}, but another original attempt is saved. Resume or explicitly start over to switch.</p>}
  {historical?<><button className="fmj-exam-action" onClick={()=>setViewedId(null)}>← Back to original history</button><ExamResults attempt={historical} key={historical.attemptId}/></>:attempt&&paper?attempt.submittedAt!==null?<ExamResults attempt={attempt} key={attempt.attemptId} onNewExam={()=>setDiscard(true)}/>:resume?<section className="fmj-exam-panel fmj-exam-resume"><h2>Resume {originalAttemptLabel(attempt)}</h2><p>{Object.keys(attempt.answers).length}/25 answered • {remainingSeconds(attempt,now)===null?"Untimed":formatDuration(remainingSeconds(attempt,now)!)} remaining</p><p className="fmj-exam-note">Timed clocks keep running while away; answer history stays on this browser.</p><button className="fmj-exam-primary" onClick={()=>{tick();setResume(false)}}>Resume exam</button> <button className="fmj-exam-action" onClick={()=>setDiscard(true)}>Start over</button></section>:<ExamWorkspace attempt={attempt} questions={paper.problems} title={originalAttemptLabel(attempt)} diagramAlt={paper.diagramAlt} now={now} onAction={act} onDiscard={()=>setDiscard(true)}/>:<section className="fmj-exam-panel fmj-exam-setup"><h2>Choose a Mathinking original exam</h2>
   {!choices.length?<p>No independently authored exam has been published yet. Explore the <a href="/exams">past AMC 8 papers</a> instead.</p>:!entry.invalid&&<><label className="fmj-exam-select">Original paper <select value={selection} onChange={e=>setSelection(e.target.value)}>{entry.paper&&!choices.includes(entry.paper)&&<option value={originalPaperKey(originalPaperRef(entry.paper))}>{entry.paper.title} (older v{entry.paper.version})</option>}{choices.map(p=><option key={originalPaperKey(originalPaperRef(p))} value={originalPaperKey(originalPaperRef(p))}>{p.title} · v{p.version}</option>)}</select></label>
    {selected&&<><p>{selected.description}</p><a href={originalHref(selected.id,mode,selected.version)}>Link to this paper and mode</a></>}
    <fieldset className="fmj-exam-modes"><legend>Exam mode</legend><label><input type="radio" name="original-mode" checked={mode==="timed"} onChange={()=>setMode("timed")}/><span><strong>Timed exam</strong><small>40 minutes; clock continues when you leave.</small></span></label><label><input type="radio" name="original-mode" checked={mode==="untimed"} onChange={()=>setMode("untimed")}/><span><strong>Untimed rehearsal</strong><small>Results are shown after you submit.</small></span></label></fieldset>
    <button className="fmj-exam-primary" disabled={!selected||invalidSaved} onClick={choose}>Start original exam</button><p className="fmj-exam-note">25 problems · 1 point per correct answer · No penalty for incorrect or skipped answers.</p></>}
  </section>}
  {!active&&!historical&&<section className="fmj-exam-panel fmj-exam-history" id="exam-history"><h2>Original exam history</h2>{history.length?<ol className="fmj-exam-history-list">{history.map(a=><li key={a.attemptId}><div className="fmj-exam-history-details"><strong>{originalAttemptLabel(a)}</strong><small>{a.mode} · {new Date(a.submittedAt!).toLocaleDateString()}</small></div><strong>{scoreExam(a,getOriginalPaper(a.paper)!.problems).correct}/25</strong><button className="fmj-exam-action" onClick={()=>setViewedId(a.attemptId)}>Review results</button></li>)}</ol>:<p>No completed original exam.</p>}<p className="fmj-exam-note">Difficulty is editorial, not calibrated against official AMC results or other papers.</p>{!attempt&&history.length>0&&<button className="fmj-exam-action" onClick={()=>setClearHistory(true)}>Clear original history</button>}</section>}
  {discard&&<ConfirmDialog title="Start a new original exam?" body={active?"Discard this original attempt and its saved answers? Historical AMC attempts and other progress remain unchanged.":"Choose another original paper; your completed result remains in history if storage is available."} confirmLabel={active?"Discard and choose a new exam":"Choose a new exam"} onCancel={()=>setDiscard(false)} onConfirm={()=>{setDiscard(false);setViewedId(null);if(commit(null))setResume(false)}}/>}
  {confirmStart&&<ConfirmDialog title="Start a separate original exam?" body="A historical AMC 8 attempt is also saved. It will not be discarded or paused; if timed, its clock continues." confirmLabel="Start separate original exam" onCancel={()=>setConfirmStart(false)} onConfirm={()=>{setConfirmStart(false);start()}}/>}
  {confirmInvalidDiscard&&<ConfirmDialog title="Discard unavailable original attempt?" body="The saved attempt cannot be restored. Discard only that original attempt; completed history and all historical AMC records remain." confirmLabel="Discard unavailable attempt" onCancel={()=>setConfirmInvalidDiscard(false)} onConfirm={()=>{setConfirmInvalidDiscard(false);const latest=readOriginalAttempt(storage(),Date.now(),undefined,false);if(!latest.invalidSaved){syncFromDisk();return}if(saveOriginalAttempt(storage(),null)){setInvalidSaved(false);setWarning(null);previousDisk.current=originalAttemptFingerprint(null)}else setWarning("Unavailable original attempt could not be discarded. No storage data was changed.")}}/>}
  {clearHistory&&<ConfirmDialog title="Clear original exam history?" body="This removes completed original results from this browser. Historical AMC 8 history remains." confirmLabel="Clear original history" onCancel={()=>setClearHistory(false)} onConfirm={()=>{setClearHistory(false);try{storage().removeItem(ORIGINAL_HISTORY_KEY);setHist([])}catch{setWarning("History could not be cleared.")}}}/>}
 </div>
}
