import frozenCycle from "../data/dailyCycle.json" with { type: "json" };
import frozenWeeklyBands from "../data/dailyWeeklyBands.json" with { type: "json" };
import type { Problem } from "../types/amc";

// The original launch date and V1 array are permanent. New scheduling
// policies begin prospectively, without rewriting any published date.
export const DAILY_EPOCH = "2026-12-26";
export const DAILY_ZONE = "America/New_York";
export const DAILY_CYCLE: readonly string[] = Object.freeze(frozenCycle);
// Keep Dec 26's original challenge and IDs unchanged. Starting Dec 27,
// Mon–Tue use 11–15, Wed–Fri use 16–20, Sat–Sun use 21–25.
export const DAILY_WEEKLY_EPOCH = "2026-12-27";
export const DAILY_WEEKLY_BANDS: readonly (readonly string[])[] = Object.freeze(frozenWeeklyBands.map(b=>Object.freeze(b)));
const weeklyBandByDay = [2,0,0,1,1,1,2] as const; // Sunday first
const weeklyBandCounts = [2,3,2] as const;
export type SourceRef = { source: "archive"; problemId: string } | { source: "original"; originalId: string };
export type DailyOverride = { date: string; addedOn: string; ref: SourceRef };
export type DailyChallenge = { id: string; date: string; number: number; ref: SourceRef };
export type OriginalChallenge = { problem: Problem; reviewPath: string; diagramDescriptions: readonly string[]; animationPath?: string };
// Future originals must be independently reviewed before adding to this registry.
export const DAILY_ORIGINALS: Readonly<Record<string, OriginalChallenge>> = Object.freeze({});
export const DAILY_OVERRIDES: readonly DailyOverride[] = Object.freeze([]);
const dayMs = 86400000;
const eastern = new Intl.DateTimeFormat("en-CA",{ timeZone: DAILY_ZONE, year:"numeric",month:"2-digit",day:"2-digit" });

export function easternDate(now: number | Date = Date.now()): string {
 const parts = Object.fromEntries(eastern.formatToParts(now).map(p=>[p.type,p.value]));
 return `${parts.year}-${parts.month}-${parts.day}`;
}
export function dayNumber(date: string): number | null {
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date))return null;
 const value=Date.parse(date+"T00:00:00.000Z");
 return Number.isFinite(value)&&new Date(value).toISOString().slice(0,10)===date?value/dayMs:null;
}
export function addDays(date: string, days: number): string {
 const number=dayNumber(date);
 if(number===null||!Number.isSafeInteger(days))throw Error("Invalid calendar day");
 return new Date((number+days)*dayMs).toISOString().slice(0,10);
}
export function millisecondsUntilNextEasternDay(now: number): number {
 const day=easternDate(now);let lo=now,hi=now+27*3600000;
 // Search the first millisecond with a new Eastern civil date, including DST.
 while(hi-lo>1){const mid=Math.floor((lo+hi)/2);if(easternDate(mid)===day)lo=mid;else hi=mid;}
 return hi-now;
}
export function weeklyArchiveBand(date: string): number | null {
 const n=dayNumber(date),epoch=dayNumber(DAILY_WEEKLY_EPOCH)!;
 if(n===null||n<epoch)return null;
 return weeklyBandByDay[(n-epoch)%7];
}
export function weeklyArchiveProblem(date: string): string | null {
 const n=dayNumber(date),epoch=dayNumber(DAILY_WEEKLY_EPOCH)!;
 if(n===null||n<epoch)return null;
 const offset=n-epoch,weekday=offset%7,band=weeklyBandByDay[weekday];
 const count=Math.floor(offset/7)*weeklyBandCounts[band]+weeklyBandByDay.slice(0,weekday).filter(b=>b===band).length;
 const pool=DAILY_WEEKLY_BANDS[band];
 return pool[count%pool.length];
}
export function validOverrides(overrides: readonly DailyOverride[], archiveIds: ReadonlySet<string>, originals: Readonly<Record<string, OriginalChallenge>>, prior: readonly DailyOverride[] = [], today?: string) {
 const known=new Map(prior.map(o=>[o.date,o]));
 const seen=new Set<string>();
 for(const o of overrides){
  if(dayNumber(o.date)===null||dayNumber(o.addedOn)===null||o.date<DAILY_EPOCH||o.addedOn>=o.date||seen.has(o.date))throw Error("Invalid daily override date");
  const old=known.get(o.date);
  if(old&&JSON.stringify(old)!==JSON.stringify(o))throw Error("Existing daily override cannot change");
  if(!old&&today&&o.date<=today)throw Error("New daily override must be prospective");
  if(o.ref.source==="archive"?!archiveIds.has(o.ref.problemId):!Object.hasOwn(originals,o.ref.originalId))throw Error("Unknown daily override source");
  const band=weeklyArchiveBand(o.date);
  if(band!==null&&o.ref.source==="archive"&&!DAILY_WEEKLY_BANDS[band].includes(o.ref.problemId))throw Error("Archive override must use the scheduled weekday's question range");
  seen.add(o.date);
 }
 if(prior.some(o=>!seen.has(o.date)))throw Error("Cannot remove an existing daily override");
}
export function resolveChallenge(date: string, overrides: readonly DailyOverride[]=DAILY_OVERRIDES, cycle: readonly string[]=DAILY_CYCLE): DailyChallenge|null {
 const n=dayNumber(date),epoch=dayNumber(DAILY_EPOCH)!;
 if(n===null||n<epoch||!cycle.length)return null;
 const offset=n-epoch;
 const ref=overrides.find(o=>o.date===date)?.ref??{source:"archive",problemId:weeklyArchiveProblem(date)??cycle[offset%cycle.length]} as const;
 return {id:`daily-v1:${date}:${ref.source}:${ref.source==="archive"?ref.problemId:ref.originalId}`,date,number:offset+1,ref};
}
export function selectDailyDate(search: string, today: string): {date:string;invalid:boolean} {
 const params=new URLSearchParams(search);
 const dates=params.getAll("date");
 if(!dates.length)return {date:today,invalid:today<DAILY_EPOCH};
 const date=dates[0];
 return dates.length===1&&dayNumber(date)!==null&&date>=DAILY_EPOCH&&date<=today?{date,invalid:false}:{date:today,invalid:true};
}
