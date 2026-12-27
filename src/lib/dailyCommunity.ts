import {validDailyElapsed} from "./dailyTiming.js";
export const COMMUNITY_CHOICES=["A","B","C","D","E"] as const;
export const TIME_BIN_LABELS=["<30s","30–59s","1–2m","2–3m","3–5m","5m+"] as const;
const boundaries=[30_000,60_000,120_000,180_000,300_000];
export const MIN_COMMUNITY_SUBMISSIONS=10;
export const MIN_TIMED_CORRECT=10;
export type CommunityResult={answerCounts:number[]|null;correctTimedCounts:number[]|null};
export function dailyTimeBin(ms:number){const i=boundaries.findIndex(boundary=>ms<boundary);return i===-1?boundaries.length:i}
export function validCommunityToken(token:unknown):token is string{return typeof token==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(token)}
export function usableCommunityTime(ms:unknown):ms is number{return validDailyElapsed(ms)&&ms>=1000}
export const sumCounts=(counts:readonly number[])=>counts.reduce((a,b)=>a+b,0);
function counts(x:unknown,size:number):x is number[]{return Array.isArray(x)&&x.length===size&&x.every(n=>Number.isSafeInteger(n)&&n>=0)}
export function validCommunityResult(x:unknown):x is CommunityResult{
 if(!x||typeof x!=="object")return false;
 const v=x as CommunityResult;
 return (v.answerCounts===null||(counts(v.answerCounts,5)&&sumCounts(v.answerCounts)>=MIN_COMMUNITY_SUBMISSIONS))&&
  (v.correctTimedCounts===null||(counts(v.correctTimedCounts,6)&&sumCounts(v.correctTimedCounts)>=MIN_TIMED_CORRECT))&&
  (v.correctTimedCounts===null||(v.answerCounts!==null&&sumCounts(v.correctTimedCounts)<=sumCounts(v.answerCounts)));
}
export function publishCommunityCounts(raw:unknown):CommunityResult{
 if(!counts(raw,11))throw Error("Invalid aggregate counts");
 const answer=raw.slice(0,5),times=raw.slice(5);
 if(sumCounts(times)>sumCounts(answer))throw Error("Inconsistent aggregate");
 return {answerCounts:sumCounts(answer)>=MIN_COMMUNITY_SUBMISSIONS?answer:null,correctTimedCounts:sumCounts(times)>=MIN_TIMED_CORRECT?times:null};
}
