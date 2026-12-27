import {useEffect,useRef,useState} from "react";
import {createDailyClock,loadDailyElapsed,saveDailyElapsed,clearDailyElapsed} from "../lib/dailyTiming";

export function useDailyTimer(id:string|null){
 const current=useRef<{id:string;stop:()=>number}|null>(null);
 const [display,setDisplay]=useState({id:"",elapsedMs:0});
 useEffect(()=>{
  if(!id)return;
  const storage={getItem:(key:string)=>localStorage.getItem(key),setItem:(key:string,value:string)=>localStorage.setItem(key,value),removeItem:(key:string)=>localStorage.removeItem(key)};
  const clock=createDailyClock(loadDailyElapsed(storage,id));
  let stopped=false;
  function publish(persist=false){
   const now=performance.now();
   if(persist)clock.merge(saveDailyElapsed(storage,id,clock.elapsed(now)),now);
   const elapsedMs=clock.elapsed(now);
   setDisplay({id:id!,elapsedMs});
   return elapsedMs;
  }
  function resume(){if(!stopped&&document.visibilityState==="visible"&&document.hasFocus()){clock.merge(loadDailyElapsed(storage,id!),performance.now());clock.resume(performance.now());publish()}}
  function pause(){if(!stopped){clock.pause(performance.now());publish(true)}}
  function visibility(){if(document.visibilityState==="visible")resume();else pause()}
  function restore(){if(!stopped)resume()}
  current.current={id,stop:()=>{if(!stopped){const ms=clock.pause(performance.now());stopped=true;const result=Math.max(ms,loadDailyElapsed(storage,id));clearDailyElapsed(storage,id);setDisplay({id,elapsedMs:result});return result}return clock.elapsed(performance.now())}};
  resume();publish();
  const ticker=window.setInterval(()=>{if(!stopped&&document.visibilityState==="visible"&&document.hasFocus())publish(true)},1000);
  window.addEventListener("focus",resume);window.addEventListener("blur",pause);
  window.addEventListener("pagehide",pause);window.addEventListener("pageshow",restore);
  document.addEventListener("visibilitychange",visibility);
  return ()=>{
   if(!stopped){clock.pause(performance.now());saveDailyElapsed(storage,id,clock.elapsed(performance.now()))}
   current.current=null;clearInterval(ticker);
   window.removeEventListener("focus",resume);window.removeEventListener("blur",pause);
   window.removeEventListener("pagehide",pause);window.removeEventListener("pageshow",restore);
   document.removeEventListener("visibilitychange",visibility);
  };
 },[id]);
 return {elapsedMs:display.id===id?display.elapsedMs:0,stop:()=>current.current?.id===id?current.current.stop():undefined};
}
