import { addDays, dayNumber, easternDate, resolveChallenge, DAILY_EPOCH } from "./dailySchedule";
import type { DailyContent } from "./dailyData";
import {validDailyElapsed} from "./dailyTiming";
import {validCommunityToken} from "./dailyCommunity";
export const DAILY_STORAGE_KEY="mathinking-daily-challenge-v1";
export type DailyChoice="A"|"B"|"C"|"D"|"E";
export type DailyRecord={date:string;challengeId:string;choice:DailyChoice;submittedAt:number;elapsedMs?:number;communityToken?:string};
export type DailyHistory=Record<string,DailyRecord>;
type ResolveContent=(challenge: NonNullable<ReturnType<typeof resolveChallenge>>)=>DailyContent|null;
type DailyStorage=Pick<Storage,"getItem"|"setItem">;
const choices=new Set(["A","B","C","D","E"]);
const obj=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==="object"&&!Array.isArray(v);
export function validDailyRecord(v:unknown, date:string, content:ResolveContent, now:number):DailyRecord|null {
 if(!obj(v)||v.date!==date||dayNumber(date)===null||typeof v.challengeId!=="string"||typeof v.choice!=="string"||!choices.has(v.choice)||typeof v.submittedAt!=="number"||!Number.isSafeInteger(v.submittedAt)||v.submittedAt<0||v.submittedAt>now)return null;
 const challenge=resolveChallenge(date);
 if(!challenge||challenge.id!==v.challengeId||easternDate(v.submittedAt)<date||!content(challenge)?.problem.choices?.some(c=>c.label===v.choice))return null;
 return {date,challengeId:v.challengeId,choice:v.choice as DailyChoice,submittedAt:v.submittedAt,...(validDailyElapsed(v.elapsedMs)?{elapsedMs:v.elapsedMs}:{}),...(validCommunityToken(v.communityToken)&&easternDate(v.submittedAt)===date?{communityToken:v.communityToken}:{})};
}
export function readDailyHistory(storage:DailyStorage,content:ResolveContent,now:number):{records:DailyHistory;warning:string|null;readable:boolean} {
 let raw:string|null;
 try{raw=storage.getItem(DAILY_STORAGE_KEY)}catch{return {records:{},warning:"Daily progress cannot be read on this browser. New attempts stay in this tab.",readable:false}}
 if(raw===null)return {records:{},warning:null,readable:true};
 try{
  const parsed:unknown=JSON.parse(raw);
  if(!obj(parsed)||parsed.version!==1||!obj(parsed.records))throw Error();
  const records:DailyHistory={};let invalid=false;
  for(const [date,v] of Object.entries(parsed.records)){
   const record=validDailyRecord(v,date,content,now);
   if(record)records[date]=record;else invalid=true;
  }
  return {records,warning:invalid?"Some incompatible daily records could not be restored. Valid history was kept.":null,readable:true};
 }catch{return {records:{},warning:"Saved daily progress is incompatible or damaged. You can still play.",readable:true}}
}
// Earliest submission wins across tabs. A simultaneous race is best effort
// local-only, not a tamper-proof score system.
export function mergeDailyHistory(...groups:DailyHistory[]):DailyHistory {
 const records:DailyHistory={};
 for(const group of groups)for(const [date,record] of Object.entries(group)){
  const previous=records[date];
  if(!previous||record.submittedAt<previous.submittedAt)records[date]=record;
 }
 return records;
}
export function saveDailyHistory(storage:DailyStorage,records:DailyHistory):boolean{
 try{storage.setItem(DAILY_STORAGE_KEY,JSON.stringify({version:1,records}));return true}catch{return false}
}
export function recordDailyAttempt(storage:DailyStorage,existing:DailyHistory,date:string,choice:DailyChoice,content:ResolveContent,now:number,options:{elapsedMs?:number;communityToken?:string}={}){
 const latest=readDailyHistory(storage,content,now);
 const records=mergeDailyHistory(latest.records,existing);
 if(records[date])return {records,saved:latest.readable,warning:latest.warning,recorded:false};
 const c=resolveChallenge(date);
 const record=c&&validDailyRecord({date,challengeId:c.id,choice,submittedAt:now,...options},date,content,now);
 if(!record)return {records,saved:false,warning:"This challenge is not available.",recorded:false};
 records[date]=record;
 const saved=latest.readable&&saveDailyHistory(storage,records);
 return {records,saved,warning:saved?latest.warning:"Daily progress could not be saved. This attempt stays in this tab.",recorded:true};
}
export function dailyStats(records:DailyHistory,today:string,content:ResolveContent){
 const entries=Object.values(records).filter(r=>r.date<=today);
 let correct=0;
 for(const r of entries){const c=resolveChallenge(r.date);if(c&&content(c)?.problem.answer===r.choice)correct++}
 const onDay=new Set(entries.filter(r=>easternDate(r.submittedAt)===r.date).map(r=>r.date));
 let cursor=onDay.has(today)?today:addDays(today,-1),streak=0;
 while(cursor>=DAILY_EPOCH&&onDay.has(cursor)){streak++;cursor=addDays(cursor,-1)}
 return {completed:entries.length,correct,streak,onDay};
}
