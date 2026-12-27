import {useEffect,useMemo,useRef,useState} from "react";
import {addDays,DAILY_EPOCH,easternDate,millisecondsUntilNextEasternDay,resolveChallenge,selectDailyDate} from "../lib/dailySchedule";
import {dailyContent} from "../lib/dailyData";
import {DAILY_STORAGE_KEY,dailyStats,mergeDailyHistory,readDailyHistory,recordDailyAttempt,type DailyChoice,type DailyHistory} from "../lib/dailyProgress";
import {AttributionNotice} from "../components/attribution/AttributionNotice";
import {CategoryBadge} from "../components/problem/CategoryBadge";
import {DifficultyBadge} from "../components/problem/DifficultyBadge";
import {WrittenSolution} from "../components/problem/WrittenSolution";
import {dailyShareText,shareDaily} from "../lib/dailyShare";
import {dailyRecommendations} from "../lib/dailyRecommendations";
import {useDailyTimer} from "../hooks/useDailyTimer";
import {formatDailyTime} from "../lib/dailyTiming";
import {DailyCommunityResults} from "../components/daily/DailyCommunityResults";
import {SITE} from "../seo/site";
import "../styles/dailyPage.css";

const formatDay=(date:string,full=false)=>new Intl.DateTimeFormat("en-US",{timeZone:"UTC",month:full?"long":"short",day:"numeric",...(full?{weekday:"long",year:"numeric"}:{})}).format(new Date(date+"T12:00:00Z"));
function DailyShare({date,status,preview,elapsedMs}:{date:string;status:"solved"|"attempted"|null;preview:boolean;elapsedMs?:number}){
 const [message,setMessage]=useState("");const [manual,setManual]=useState(false);
 const text=dailyShareText(date,status,preview,elapsedMs);
 async function share(){
  const outcome=await shareDaily(text,navigator);
  setManual(outcome==="manual");
  setMessage(outcome==="shared"?"Shared.":outcome==="copied"?"Spoiler-free text copied.":outcome==="cancelled"?"Sharing cancelled.":"Select and copy the text below.");
 }
 return <div className="fmj-daily-share">
  <button type="button" onClick={share}>{status?"Share result":"Share challenge"}</button>
  <p className="fmj-daily-note" role="status">{message}</p>
  {manual&&<textarea aria-label="Spoiler-free share text" readOnly value={text} onFocus={e=>e.currentTarget.select()}/>}
 </div>
}
function getStorage(){return {getItem:(key:string)=>window.localStorage.getItem(key),setItem:(key:string,value:string)=>window.localStorage.setItem(key,value)}}
const read=()=>readDailyHistory(getStorage(),dailyContent,Date.now());
function dateSearch(today:string,preview=false){const search=preview&&window.location.hash.startsWith("#date=")?"?"+window.location.hash.slice(1):window.location.search;return selectDailyDate(search,today)}
function dateHref(date:string,today:string){return date===today?"/daily":`/daily?date=${date}`}

export function DailyPage({preview=false}:{preview?:boolean}={}){
 const [today,setToday]=useState(()=>easternDate());
 const todayRef=useRef(today);
 const [selection,setSelection]=useState(()=>dateSearch(today,preview));
 const [initial]=useState(read);
 const [records,setRecords]=useState<DailyHistory>(initial.records);
 const recordsRef=useRef(records);
 const [warning,setWarning]=useState(initial.warning);
 const failedWrite=useRef(false);
 const [choices,setChoices]=useState<Record<string,DailyChoice>>({});
 const [communityOptOut,setCommunityOptOut]=useState(false);
 const [rollover,setRollover]=useState(false);
 const [archiveDate,setArchiveDate]=useState("");
 const heading=useRef<HTMLHeadingElement>(null);
 const resultHeading=useRef<HTMLHeadingElement>(null);
 const shouldFocus=useRef(false);
 const focusResult=useRef(false);
 const date=selection.date;
 const challenge=resolveChallenge(date);
 const content=challenge?dailyContent(challenge):null;
 const record=records[date];
 const timer=useDailyTimer(!selection.invalid&&challenge&&content&&!record&&date<=today?challenge.id:null);
 const stats=useMemo(()=>dailyStats(records,today,dailyContent),[records,today]);
 const recommendations=challenge&&record?dailyRecommendations(challenge):{};
 const reviewLink=(path:string)=>preview?SITE.origin+path:path;
 function sync(){
  const restored=read();
  const merged=mergeDailyHistory(restored.records,recordsRef.current);
  recordsRef.current=merged;setRecords(merged);
  if(restored.warning)setWarning(restored.warning);
  else if(!failedWrite.current)setWarning(null);
 }
 useEffect(()=>{
  let timer:number;
  function refresh(){
   const now=Date.now(),newDay=easternDate(now);
   if(newDay!==todayRef.current){todayRef.current=newDay;setToday(newDay);setRollover(true)}
   window.clearTimeout(timer);timer=window.setTimeout(refresh,Math.min(millisecondsUntilNextEasternDay(now)+20,2147483647));
  }
  function focused(){refresh();sync()}
  function pop(){refresh();const next=dateSearch(todayRef.current,preview);setSelection(next);setRollover(false);shouldFocus.current=true}
  function storageEvent(e:StorageEvent){if(e.key===DAILY_STORAGE_KEY||e.key===null)sync()}
  refresh();window.addEventListener("focus",focused);window.addEventListener("pageshow",focused);document.addEventListener("visibilitychange",focused);
  window.addEventListener("popstate",pop);window.addEventListener("storage",storageEvent);
  return()=>{clearTimeout(timer);window.removeEventListener("focus",focused);window.removeEventListener("pageshow",focused);document.removeEventListener("visibilitychange",focused);window.removeEventListener("popstate",pop);window.removeEventListener("storage",storageEvent)};
 },[]);
 useEffect(()=>{if(shouldFocus.current){shouldFocus.current=false;heading.current?.focus()}},[date,selection.invalid]);
 useEffect(()=>{if(record&&focusResult.current){focusResult.current=false;resultHeading.current?.focus()}},[record]);
 function navigate(next:string){
  const currentDay=easternDate();if(currentDay!==todayRef.current){todayRef.current=currentDay;setToday(currentDay)}
  const resolved=selectDailyDate(`?date=${encodeURIComponent(next)}`,currentDay);
  shouldFocus.current=true;setSelection(resolved);setRollover(false);setArchiveDate("");
  const href=preview?`${window.location.href.split("#")[0]}#date=${encodeURIComponent(next)}`:dateHref(resolved.date,currentDay);
  try{window.history.pushState(null,"",href);window.dispatchEvent(new PopStateEvent("daily-navigation"))}catch{/* file preview may disallow history updates; still navigate in memory */}
 }
 function submit(){
  const now=Date.now();const current=easternDate(now);
  if(current!==todayRef.current){todayRef.current=current;setToday(current);setRollover(true)}
  if(!challenge||!content||selection.invalid||!choices[date]||recordsRef.current[date]||date>current)return;
  const elapsedMs=timer.stop();
  const communityToken=!preview&&!communityOptOut&&date===current?globalThis.crypto?.randomUUID?.():undefined;
  const result=recordDailyAttempt(getStorage(),recordsRef.current,date,choices[date],dailyContent,now,{elapsedMs,communityToken});
  recordsRef.current=result.records;focusResult.current=true;setRecords(result.records);failedWrite.current=!result.saved;
  setWarning(result.warning);
 }
 const recent=Array.from({length:7},(_,i)=>addDays(today,-i)).filter(d=>d>=DAILY_EPOCH);
 const selected=record?.choice??choices[date];
 return <div className="fmj-daily">
  <div className="fmj-daily-reset"><span>One problem. A little sharper every day.</span><span>New challenge at midnight Eastern time</span></div>
  {preview&&<p className="fmj-daily-notice">Private working preview · real reviewed archive content · no production analytics</p>}
  {warning&&<p className="fmj-daily-notice" role="status">{warning}</p>}
  {rollover&&<div className="fmj-daily-notice" role="status">A new challenge is available! Your current question stays open. <button type="button" onClick={()=>navigate(today)}>View today's challenge</button></div>}
  <div className="fmj-daily-layout">
   <section className="fmj-daily-panel" aria-label="Challenge problem">
    {(selection.invalid||date!==today)&&<button type="button" className="fmj-daily-back" onClick={()=>navigate(today)}>← Back to today's challenge</button>}
    {selection.invalid||!challenge||!content||date>today?<><h2 ref={heading} tabIndex={-1}>Challenge unavailable</h2><p>That date is invalid or outside the available archive. Choose today's challenge or a previous date.</p><button className="fmj-daily-primary" onClick={()=>navigate(today)} disabled={today<DAILY_EPOCH}>View today's challenge</button></>:<>
      <div className="fmj-daily-meta"><span className="fmj-daily-pill">Challenge #{challenge.number}</span><span>{date===today?"Today · ":"Past challenge · "}{formatDay(date,true)}</span>{!record&&<span className="fmj-daily-timer" aria-label="Active time elapsed"><span aria-hidden="true">◷</span> {formatDailyTime(timer.elapsedMs)}</span>}</div>
      <div className="fmj-daily-meta"><CategoryBadge category={content.problem.category}/><DifficultyBadge difficulty={content.problem.difficulty}/></div>
      <p className="fmj-daily-source">{challenge.ref.source==="archive"?`${content.problem.year} AMC 8 · Problem ${content.problem.problemNumber}`:"Mathinking original"}</p>
      <h2 ref={heading} tabIndex={-1} className="fmj-daily-question">{content.problem.statement}</h2>
      {!!content.problem.imageUrls?.length&&<div className="fmj-daily-diagrams">{content.problem.imageUrls.map((url,i)=><img key={url} src={url} alt={content.diagramDescriptions[i]??`Diagram ${i+1}`}/>)}</div>}
      <fieldset className="fmj-daily-choices"><legend>Choose your answer</legend>{content.problem.choices!.map(c=>{
       const correct=!!record&&c.label===content.problem.answer,wrong=!!record&&record.choice===c.label&&!correct;
       return <label key={c.label} className={correct?"fmj-daily-correct":wrong?"fmj-daily-incorrect":selected===c.label?"fmj-daily-selected":""}><input type="radio" name={`daily-${challenge.id}`} value={c.label} checked={selected===c.label} disabled={!!record} onChange={()=>setChoices(prev=>({...prev,[date]:c.label as DailyChoice}))}/><span><strong>{c.label}.</strong> {c.text}</span>{record&&<small>{correct?"Correct answer":wrong?"Your answer":""}</small>}</label>
      })}</fieldset>
      {!record?<>{date===today&&!preview&&<label className="fmj-daily-community-opt"><input type="checkbox" checked={!communityOptOut} onChange={e=>setCommunityOptOut(!e.target.checked)}/><span>Include my answer and active time in anonymous community results.</span></label>}<button className="fmj-daily-primary" disabled={!selected} onClick={submit}>Check answer</button><p className="fmj-daily-note">{date===today?"One scored attempt. Participation counts towards your streak. Timer pauses when you leave this tab; there’s no time limit.":"Past challenges are practice only; they won't change your streak. Timer records active time."}</p></>:<>
       <div className={`fmj-daily-feedback ${record.choice===content.problem.answer?"fmj-daily-correct":"fmj-daily-incorrect"}`} aria-live="polite">
        <h2 ref={resultHeading} tabIndex={-1}>{record.choice===content.problem.answer?"Correct! Nice work.":"Not quite. Here's the idea."}</h2>
        <p>Your answer: {record.choice}. Correct answer: {content.problem.answer} · {content.problem.choices!.find(c=>c.label===content.problem.answer)?.text}. {easternDate(record.submittedAt)===date?"Daily attempt recorded.":"Archive practice only."}</p>
       </div>
       {record.elapsedMs!==undefined&&<div className="fmj-daily-time-result"><span>Active solve time</span><strong>{formatDailyTime(record.elapsedMs)}</strong></div>}
       {!preview&&date===today&&record.communityToken&&<DailyCommunityResults key={challenge.id} record={record} correct={content.problem.answer as DailyChoice}/>}
       <section className="fmj-daily-solution" aria-label="Why it works">
        <h2>Why it works</h2>
        <p>{content.problem.solutionSteps[0].body}</p>
        {content.problem.solutionSteps[0].equation&&<code>{content.problem.solutionSteps[0].equation}</code>}
        <details className="fmj-public-details"><summary>Read the full worked solution</summary><WrittenSolution problem={content.problem}/></details>
        <div className="fmj-daily-review-links">
         {content.animationPath&&<a href={reviewLink(content.animationPath)}>Play animated explanation →</a>}
         <a href={reviewLink(content.reviewPath)}>Open original worked solution →</a>
         {recommendations.lesson&&<a href={reviewLink(recommendations.lesson.path)}>Related lesson: {recommendations.lesson.label} →</a>}
         {recommendations.practice&&<a href={reviewLink(recommendations.practice.path)}>Try a similar problem: {recommendations.practice.label} →</a>}
        </div>
       </section>
      </>}
      <DailyShare key={challenge.id+":"+String(!!record)} date={date} status={record?(record.choice===content.problem.answer?"solved":"attempted"):null} preview={preview} elapsedMs={record?.elapsedMs}/>
      {record&&date!==today&&<button className="fmj-daily-back" type="button" onClick={()=>navigate(today)}>Back to today's challenge →</button>}
      {challenge.ref.source==="archive"&&<AttributionNotice/>}
    </>}
   </section>
   <aside className="fmj-daily-sidebar">
    <section className="fmj-daily-panel" aria-label="Your progress">
     <h2>Your progress</h2>
     <div className="fmj-daily-streak"><span aria-hidden="true">🔥</span><div><strong>{stats.streak} {stats.streak===1?"day":"days"}</strong><small>Current streak</small></div></div>
     <p className="fmj-daily-note">Submit each day to build your streak, even if your answer is wrong.</p>
     <div className="fmj-daily-stats"><div><strong>{stats.completed}</strong><small>Completed</small></div><div><strong>{stats.correct}</strong><small>First-attempt correct</small></div></div>
     <div className="fmj-daily-week" aria-label="Last seven days">{[...recent].reverse().map(d=><div key={d} aria-label={`${formatDay(d)}: ${stats.onDay.has(d)?"submitted on time":records[d]?"practice only":"not completed"}`}><small>{formatDay(d)}</small><span className={stats.onDay.has(d)?"fmj-daily-done":d===today?"fmj-daily-today":""}>{stats.onDay.has(d)?"✓":d===today?"•":"·"}</span></div>)}</div>
     <p className="fmj-daily-note">Progress is saved only on this browser.</p>
    </section>
    <section className="fmj-daily-panel" aria-label="Recent challenges"><h2>Recent challenges</h2>
     <div className="fmj-daily-archive">{recent.map(d=><button key={d} type="button" aria-current={!selection.invalid&&d===date?"date":undefined} onClick={()=>navigate(d)}><span>{d===today?"Today · ":""}{formatDay(d)}</span><small>{records[d]?"Completed ✓":d===today?"Open":"Practice"}</small></button>)}</div>
     <form className="fmj-daily-date" onSubmit={e=>{e.preventDefault();if(archiveDate)navigate(archiveDate)}}><label>Find an earlier challenge <input type="date" min={DAILY_EPOCH} max={today} value={archiveDate} onChange={e=>setArchiveDate(e.target.value)} /></label><button type="submit" disabled={!archiveDate}>Open</button></form>
    </section>
   </aside>
  </div>
 </div>;
}
