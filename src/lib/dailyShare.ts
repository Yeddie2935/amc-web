import {formatDailyTime,validDailyElapsed} from "./dailyTiming";
import { SITE } from "../seo/site";
export function dailyShareText(date:string,status:"solved"|"attempted"|null,preview=false,elapsedMs?:number){
 const lines=[`Mathinking Daily Challenge · ${date}`];
 if(status)lines.push(status==="solved"?"Solved ✓":"Attempted");
 if(status&&validDailyElapsed(elapsedMs))lines.push(`Time: ${formatDailyTime(elapsedMs)}`);
 if(preview)lines.push("Private preview — not a live challenge link.");
 else lines.push(`${SITE.origin}/daily?date=${date}`);
 return lines.join("\n");
}
type ShareTarget={share?:(data:{text:string})=>Promise<void>;clipboard?:{writeText:(text:string)=>Promise<void>}};
export async function shareDaily(text:string,target:ShareTarget):Promise<"shared"|"copied"|"cancelled"|"manual">{
 if(target.share){
  try{await target.share({text});return "shared"}catch(e){if(e instanceof Error&&e.name==="AbortError")return "cancelled"}
 }
 try{if(target.clipboard){await target.clipboard.writeText(text);return "copied"}}catch{/* manual text fallback */}
 return "manual";
}
