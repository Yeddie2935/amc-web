import {formatDailyTime,validDailyElapsed} from "./dailyTiming";
import {addDays,DAILY_EPOCH,resolveChallenge} from "./dailySchedule";
import { SITE } from "../seo/site";

// Report the streak earned on this challenge's date, never a later streak.
// Archive-only attempts do not earn a streak.
export function dailyStreakOnDate(date:string,onDay:ReadonlySet<string>):number {
 if(!resolveChallenge(date)||!onDay.has(date))return 0;
 let streak=0,cursor=date;
 while(cursor>=DAILY_EPOCH&&onDay.has(cursor)){
  streak++;cursor=addDays(cursor,-1);
 }
 return streak;
}

export function dailyShareText(date:string,status:"solved"|"attempted"|null,preview=false,elapsedMs?:number,streak?:number){
 const challenge=resolveChallenge(date);
 // Refuse to build a query string from an invalid date. The UI only calls
 // this with a resolved challenge, but keep this boundary safe on its own.
 if(!challenge)return "Mathinking Daily Challenge";
 const lines=[`Mathinking Daily Challenge #${challenge.number}`,challenge.date];
 if(status)lines.push(status==="solved"?"Solved ✓":"Attempted");
 if(status&&validDailyElapsed(elapsedMs))lines.push(`Time: ${formatDailyTime(elapsedMs)}`);
 if(status&&typeof streak==="number"&&Number.isSafeInteger(streak)&&streak>0&&streak<=challenge.number)lines.push(`Streak: ${streak} ${streak===1?"day":"days"}`);
 lines.push(status?"Can you solve it too?":"Try this problem with me!");
 if(preview)lines.push("Private preview — not a live challenge link.");
 else lines.push(`${SITE.origin}/daily?date=${challenge.date}`);
 return lines.join("\n");
}
type ShareTarget={share?:(data:{text:string})=>Promise<void>;clipboard?:{writeText:(text:string)=>Promise<void>}};
export async function copyDaily(text:string,target:ShareTarget):Promise<"copied"|"manual">{
 try{if(target.clipboard){await target.clipboard.writeText(text);return "copied"}}catch{/* manual text fallback */}
 return "manual";
}
export async function shareDaily(text:string,target:ShareTarget):Promise<"shared"|"copied"|"cancelled"|"manual">{
 if(target.share){
  try{await target.share({text});return "shared"}catch(e){if(e&&typeof e==="object"&&"name" in e&&e.name==="AbortError")return "cancelled"}
 }
 return copyDaily(text,target);
}
