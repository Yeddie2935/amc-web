import {useEffect,useState} from "react";
import type {HomeDailyStatus} from "../../lib/homeDailyStatus";
import {CalendarDays,Clock3,CheckCircle2,ArrowRight} from "lucide-react";

export function HomeDailyCard(){
 const [status,setStatus]=useState<HomeDailyStatus|null>(null);
 useEffect(()=>{
  let active=true,timeout:number|undefined,refresh:(()=>void)|undefined;
  import("../../lib/homeDailyStatus").then(module=>{
   if(!active)return;
   refresh=()=>{
    const now=Date.now();
    const storage={getItem:(key:string)=>window.localStorage.getItem(key)};
    setStatus(module.readHomeDailyStatus(storage,now));
    if(timeout!==undefined)window.clearTimeout(timeout);
    timeout=window.setTimeout(refresh!,Math.min(module.millisecondsUntilNextEasternDay(now)+30,2147483647));
   };
   refresh();
   window.addEventListener("focus",refresh);window.addEventListener("pageshow",refresh);window.addEventListener("storage",refresh);
   document.addEventListener("visibilitychange",refresh);
  }).catch(()=>{/* The static link remains available. */});
  return()=>{
   active=false;if(timeout!==undefined)window.clearTimeout(timeout);
   if(refresh){window.removeEventListener("focus",refresh);window.removeEventListener("pageshow",refresh);window.removeEventListener("storage",refresh);document.removeEventListener("visibilitychange",refresh)}
  };
 },[]);
 return <a className="fmj-home-daily-cta" href="/daily">
  <div className="fmj-home-daily-top"><span><CalendarDays size={16} aria-hidden="true"/> Daily Challenge</span>
   {status&&<small>#{status.number} · {new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"}).format(new Date(status.date+"T12:00:00Z"))}</small>}
  </div>
  <strong className="fmj-home-daily-title">{status?.completed?"Today's challenge completed":"Can you solve today's problem?"}</strong>
  <p>{status?.completed?"Review your answer and see community results as they become available.":"One interesting AMC 8 problem. Compare your answer and active solve time with the community as submissions accumulate."}</p>
  <div className="fmj-home-daily-bottom"><span>{status?.completed?<><CheckCircle2 size={16} aria-hidden="true"/> Completed{status.time?" · "+status.time:""}</>:<><Clock3 size={16} aria-hidden="true"/> Resets at midnight Eastern</>}</span><b>{status?.completed?"Review result":"Solve today's challenge"} <ArrowRight size={17} aria-hidden="true"/></b></div>
 </a>;
}
