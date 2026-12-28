import {useEffect,useState} from "react";
import {recordFeatureEvent} from "../../lib/featureAnalytics";
import type {OriginalVisualExplanation as Visual} from "../../lib/originalPaperRegistry";
import "../../styles/problemReview.css";
/** Validated, paper-specific storyboard. Never shown before exam submission. */
export function OriginalVisualExplanation({visual}:{visual:Visual}){
 const [open,setOpen]=useState(false),[index,setIndex]=useState(0),[playing,setPlaying]=useState(false);
 const last=visual.frames.length-1;
 useEffect(()=>{
  if(!open||!playing)return;
  const timer=window.setTimeout(()=>{if(index>=last){setPlaying(false);return}setIndex(index+1)},2200);
  return()=>window.clearTimeout(timer);
 },[open,playing,index,last]);
 const frame=visual.frames[index];
 function select(i:number){setPlaying(false);setIndex(Math.max(0,Math.min(last,i)))}
 return <section className="fmj-review-animation fmj-original-visual">
  <h3>{visual.title}</h3>
  <button className="fmj-review-watch" aria-expanded={open} onClick={()=>{if(!open)recordFeatureEvent("animation_opened");setOpen(!open);setPlaying(false)}}>{open?"Hide animated explanation":"▶ Watch animated explanation"}</button>
  {open&&<div>
   <img className="fmj-original-frame" key={frame.imageUrl} src={frame.imageUrl} alt={frame.alt}/>
   <p role="status" aria-live={playing?"off":"polite"}><strong>Step {index+1} of {visual.frames.length}.</strong> {frame.narration}</p>
   <div className="fmj-review-actions"><button className="fmj-review-bookmark" disabled={index===0} onClick={()=>select(index-1)}>Back</button><button className="fmj-review-check" onClick={()=>{if(playing)setPlaying(false);else{if(index===last)setIndex(0);setPlaying(true)}}}>{playing?"Pause":index===last?"Replay":"Play"}</button><button className="fmj-review-bookmark" disabled={index===last} onClick={()=>select(index+1)}>Next</button></div>
  </div>}
 </section>
}
