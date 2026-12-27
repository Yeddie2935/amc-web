// Foreground time, not a time limit or a wall-clock deadline.
export const MAX_DAILY_ELAPSED_MS=24*60*60*1000;
export const DAILY_TIME_KEY="mathinking-daily-timing-v1:";
export function validDailyElapsed(ms:unknown):ms is number {
 return typeof ms==="number"&&Number.isSafeInteger(ms)&&ms>=0&&ms<=MAX_DAILY_ELAPSED_MS;
}
export function formatDailyTime(ms:number){
 const seconds=Math.floor(ms/1000), minutes=Math.floor(seconds/60);
 return minutes>=60?Math.floor(minutes/60)+":"+String(minutes%60).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0"):minutes+":"+String(seconds%60).padStart(2,"0");
}
type TimingStorage=Pick<Storage,"getItem"|"setItem"|"removeItem">;
export function loadDailyElapsed(storage:TimingStorage,id:string){
 try{const raw=storage.getItem(DAILY_TIME_KEY+id);const ms=raw===null?0:Number(raw);return validDailyElapsed(ms)?ms:0}catch{return 0}
}
export function saveDailyElapsed(storage:TimingStorage,id:string,ms:number){
 try{const merged=Math.max(loadDailyElapsed(storage,id),ms);storage.setItem(DAILY_TIME_KEY+id,String(merged));return merged}catch{return ms}
}
export function clearDailyElapsed(storage:TimingStorage,id:string){
 try{storage.removeItem(DAILY_TIME_KEY+id)}catch{/* blocked storage: progress is still in memory */}
}
export function createDailyClock(initial=0){
 let accumulated=initial, started:number|null=null;
 const elapsed=(now:number)=>Math.min(MAX_DAILY_ELAPSED_MS,Math.max(0,Math.floor(accumulated+(started===null?0:Math.max(0,now-started)))));
 return {
  resume(now:number){if(started===null)started=now},
  pause(now:number){accumulated=elapsed(now);started=null;return accumulated},
  elapsed,
  // Concurrent tabs cannot add their elapsed times together.
  merge(ms:number,now:number){if(ms>elapsed(now)){accumulated=ms;if(started!==null)started=now}},
 };
}
