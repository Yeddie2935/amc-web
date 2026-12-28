import assert from "node:assert/strict";import {createServer} from "vite";
const vite=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
try{
 const {dailyShareText,shareDaily,copyDaily,dailyStreakOnDate}=await vite.ssrLoadModule("/src/lib/dailyShare.ts");
 const {DAILY_CYCLE,DAILY_EPOCH,addDays,resolveChallenge}=await vite.ssrLoadModule("/src/lib/dailySchedule.ts");
 const {dailyRecommendations}=await vite.ssrLoadModule("/src/lib/dailyRecommendations.ts");
 const date="2026-12-26";const text=dailyShareText(date,"attempted");
 assert.equal(text,"Mathinking Daily Challenge #1\n2026-12-26\nAttempted\nCan you solve it too?\nhttps://www.mathinking.org/daily?date=2026-12-26");
 assert.equal(dailyShareText("2026-12-28","solved",false,95400,3),"Mathinking Daily Challenge #3\n2026-12-28\nSolved ✓\nTime: 1:35\nStreak: 3 days\nCan you solve it too?\nhttps://www.mathinking.org/daily?date=2026-12-28");
 assert(!dailyShareText(date,null,false,5000,1).match(/Time:|Streak:|Solved|Attempted/));
 assert(!dailyShareText(date,"solved",false,NaN,999).match(/Time:|Streak:/));
 assert(!dailyShareText("2026-12-26&token=private","solved").includes("private"));
 const onDay=new Set(["2026-12-26","2026-12-27","2026-12-29","2026-12-30"]);
 assert.equal(dailyStreakOnDate("2026-12-27",onDay),2);
 assert.equal(dailyStreakOnDate("2026-12-28",onDay),0);
 assert.equal(dailyStreakOnDate("2026-12-30",onDay),2);
 assert.equal(dailyStreakOnDate("bad",onDay),0);
 assert(!dailyShareText(date,"solved",true).includes("https://"));
 let sent;assert.equal(await shareDaily(text,{share:async p=>{sent=p.text}}),"shared");assert.equal(sent,text);
 let copied;assert.equal(await shareDaily(text,{share:async()=>{throw Error()},clipboard:{writeText:async t=>{copied=t}}}),"copied");assert.equal(copied,text);
 assert.equal(await shareDaily(text,{share:async()=>{throw new DOMException("Cancelled","AbortError")},clipboard:{writeText:async()=>{throw Error("Should not copy")}}}),"cancelled");
 assert.equal(await shareDaily(text,{clipboard:{writeText:async()=>{throw Error()}}}),"manual");
 assert.equal(await copyDaily(text,{share:async()=>{throw Error("Copy must not use native sharing")},clipboard:{writeText:async t=>{copied=t}}}),"copied");assert.equal(copied,text);
 assert.equal(await copyDaily(text,{}),"manual");
 let lessons=0,practice=0;
 for(let i=0;i<DAILY_CYCLE.length;i++){
  const picks=dailyRecommendations({id:"legacy:"+DAILY_CYCLE[i],date:addDays(DAILY_EPOCH,i),number:i+1,ref:{source:"archive",problemId:DAILY_CYCLE[i]}});
  if(picks.lesson){assert(/^\/learn\/[A-Z]\d+$/.test(picks.lesson.path));lessons++}
  if(picks.practice){assert(picks.practice.path.startsWith("/problems?"));assert(picks.practice.path.includes("trail="+DAILY_CYCLE[i]));practice++}
 }
 assert.equal(practice,509);assert(lessons>0);
 for(let i=0;i<945;i++){
  const challenge=resolveChallenge(addDays(DAILY_EPOCH,i+1)),picks=dailyRecommendations(challenge);
  if(picks.practice)assert(picks.practice.path.includes("trail="+challenge.ref.problemId));
 }
console.log("Share: native, copied, cancelled, manual fallback, exact dated spoiler-free URL; "+lessons+" approved lesson matches, "+practice+" reviewed similar links.");
}finally{await vite.close()}
