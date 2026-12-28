// Loaded on demand on the home page. Never import the full problem bank here.
import {easternDate, millisecondsUntilNextEasternDay, resolveChallenge} from "./dailySchedule";
import {DAILY_STORAGE_KEY} from "./dailyProgress";
import {formatDailyTime, validDailyElapsed} from "./dailyTiming";

export type HomeDailyStatus={date:string;number:number;completed:boolean;time?:string};
export {millisecondsUntilNextEasternDay};

export function readHomeDailyStatus(storage:Pick<Storage,"getItem">,now=Date.now()):HomeDailyStatus|null{
 const date=easternDate(now),challenge=resolveChallenge(date);
 if(!challenge)return null;
 const status:HomeDailyStatus={date,number:challenge.number,completed:false};
 try{
  const raw=storage.getItem(DAILY_STORAGE_KEY);
  const history=raw?JSON.parse(raw):null;
  const attempt=history?.version===1?history.records?.[date]:null;
  if(!attempt||attempt.date!==date||attempt.challengeId!==challenge.id||!["A","B","C","D","E"].includes(attempt.choice)||
    !Number.isSafeInteger(attempt.submittedAt)||attempt.submittedAt<0||attempt.submittedAt>now||easternDate(attempt.submittedAt)!==date)return status;
  return {...status,completed:true,...(validDailyElapsed(attempt.elapsedMs)?{time:formatDailyTime(attempt.elapsedMs)}:{})};
 }catch{return status}
}
