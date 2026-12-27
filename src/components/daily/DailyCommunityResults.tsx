import {useEffect,useState} from "react";
import {COMMUNITY_CHOICES,TIME_BIN_LABELS,dailyTimeBin,sumCounts,usableCommunityTime,validCommunityResult,type CommunityResult} from "../../lib/dailyCommunity";
import type {DailyRecord,DailyChoice} from "../../lib/dailyProgress";

type ResultState={kind:"loading"|"unavailable"}|{kind:"ready";data:CommunityResult};
function percent(n:number,total:number){return Math.round(n/total*100)}
export function DailyCommunityResults({record,correct}:{record:DailyRecord;correct:DailyChoice}){
 const [state,setState]=useState<ResultState>({kind:"loading"});
 const [refresh,setRefresh]=useState(0);
 useEffect(()=>{
  // Only a completed on-day attempt with anonymous participation enabled
  // can request the distribution. Replays use the same receipt.
  const controller=new AbortController();
  const timer=window.setTimeout(()=>controller.abort(),8000);
  let cancelled=false;
  setState({kind:"loading"});
  fetch("/api/daily-community",{
   method:"POST",headers:{"Content-Type":"application/json"},signal:controller.signal,cache:"no-store",
   body:JSON.stringify({date:record.date,challengeId:record.challengeId,choice:record.choice,elapsedMs:record.elapsedMs,token:record.communityToken}),
  }).then(async response=>{
   if(!response.ok)throw Error("Unavailable");
   const result:unknown=await response.json();
   if(!validCommunityResult(result))throw Error("Invalid response");
   if(!cancelled)setState({kind:"ready",data:result});
  }).catch(()=>{if(!cancelled)setState({kind:"unavailable"})}).finally(()=>clearTimeout(timer));
  return()=>{cancelled=true;clearTimeout(timer);controller.abort()};
 },[record.date,record.challengeId,record.choice,record.elapsedMs,record.communityToken,refresh]);
 const ready=state.kind==="ready"?state.data:null;
 const answers=ready?.answerCounts, times=ready?.correctTimedCounts;
 const total=answers?sumCounts(answers):0, timed=times?sumCounts(times):0;
 const myBin=record.choice===correct&&usableCommunityTime(record.elapsedMs)?dailyTimeBin(record.elapsedMs):-1;
 return <section className="fmj-daily-community" aria-label="Community results">
  <div className="fmj-daily-community-heading"><h2>Community results</h2>{state.kind!=="loading"&&<button type="button" onClick={()=>setRefresh(n=>n+1)}>Refresh</button>}</div>
  {state.kind==="loading"?<p className="fmj-daily-note" role="status">Loading anonymous community results…</p>:state.kind==="unavailable"?<p className="fmj-daily-note" role="status">Community results are unavailable right now. Your answer and time are still saved on this browser.</p>:<>
   {answers?<><div className="fmj-daily-community-metrics"><div><strong>{percent(answers[COMMUNITY_CHOICES.indexOf(correct)],total)}%</strong><span>Answered correctly</span></div><div><strong>{total}</strong><span>Submissions</span></div></div>
    <h3>Answer distribution</h3>
    <div className="fmj-daily-answer-bars" aria-label="Answer distribution">{COMMUNITY_CHOICES.map((choice,i)=><div key={choice} className={choice===correct?"fmj-daily-bar-correct":""}>
     <strong>{choice}</strong><div className="fmj-daily-bar-track"><span style={{width:percent(answers[i],total)+"%"}}/></div><span>{percent(answers[i],total)}%</span><small>{choice===record.choice?"Your answer":choice===correct?"Correct":""}</small>
    </div>)}</div>
   </>:<p className="fmj-daily-note" role="status">Answer distribution unlocks after 10 anonymous submissions today.</p>}
   {times?<><h3>Time distribution · correct answers</h3>
    <p className="fmj-daily-note">{timed} timed correct submissions · active time</p>
    <div className="fmj-daily-time-chart" aria-label="Histogram of correct solve times">{times.map((n,i)=><div key={TIME_BIN_LABELS[i]} className={i===myBin?"fmj-daily-time-you":""} aria-label={TIME_BIN_LABELS[i]+": "+n+" submissions"+(i===myBin?", your time bracket":"")}>
     <span className="fmj-daily-time-count">{n}</span><div className="fmj-daily-time-column"><span style={{height:(n/Math.max(...times)*100)+"%"}}/></div><small>{TIME_BIN_LABELS[i]}</small>
     <small className="fmj-daily-time-marker">{i===myBin?"You":""}</small>
    </div>)}</div>
    {myBin!==-1&&<p className="fmj-daily-note">Your time is in the highlighted bracket. The chart shows actual submissions, not a fitted curve.</p>}
    {myBin===-1&&record.choice!==correct&&<p className="fmj-daily-note">Your answer is included above; the time chart only compares correct answers.</p>}
   </>:<p className="fmj-daily-note">The time distribution unlocks after 10 timed correct submissions.</p>}
  </>}
 </section>;
}
