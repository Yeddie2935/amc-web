// Run after npm run build. Static discoverability, real published metadata,
// private content protection, and browser-local daily status.
import assert from "node:assert/strict";
import fs from "node:fs";
import {load} from "cheerio";
import {createServer} from "vite";
const report=JSON.parse(fs.readFileSync(".seo-build/report.json","utf8"));
const pages=report.pages;
const page=path=>{
 const $=load(fs.readFileSync(path==="/"? "dist/index.html":"dist"+path+".html","utf8"));
 return {$,data:JSON.parse($("#page-data").text())};
};
const { $:home }=page("/");
for(const [selector,href] of [[".fmj-home-daily-cta","/daily"],[".fmj-home-exam-cta","/exams"],[".fmj-home-study-link .fmj-home-feature-main","/dashboard#study-plan"],[".fmj-home-diagnostic-link","/dashboard#study-diagnostic"]])assert.equal(home(selector).attr("href"),href);
assert(home(".fmj-home-daily-cta").text().includes("Can you solve"));
assert.equal(home(".fmj-home-hero .fmj-home-feature-grid").length,1);
assert.equal(home(".fmj-home-hero .fmj-home-preview-c5").length,1);
for(const href of ["/learn","/practice","/daily","/exams","/archive","/dashboard","/topics","/tips","/license"])assert.equal(home(`nav[aria-label="Main navigation"] a[href="${href}"]`).length,1,href);
const archive=page("/archive").$;assert.equal(archive(".fmj-archive-exam-entry a").attr("href"),"/exams");
let animations=0,exactLessons=0,topicLinks=0,similar=0;
for(const entry of pages.filter(p=>p.kind==="problem")){
 const {$,data}=page(entry.path);
 const interaction=JSON.parse(fs.readFileSync("dist/content/problems/"+data.problem.id+".json","utf8"));
 const animated=Boolean(interaction.animation||interaction.animationFrames?.length);
 assert.equal(data.problemHasAnimation,animated);
 assert.equal($(".fmj-problem-watch-link").length,animated?1:0);
 assert.equal($(".fmj-problem-read-link").attr("href"),"#written-solution");
 assert.equal($("#written-solution").length,1);assert(!$("#written-solution").attr("open"));
 assert.equal($(".fmj-problem-next a[href='/daily']").length,1);
 assert.equal($(".fmj-problem-next a[href='/exams?year="+data.problem.year+"&mode=timed']").length,1);
 if(animated){animations++;assert.equal($(".fmj-problem-watch-link").attr("href"),"#animated-explanation")}
 for(const lesson of data.problemLessonLinks??[]){exactLessons++;assert.equal($(`.fmj-problem-next a[href="${lesson.path}"]`).length,1);assert(pages.some(p=>p.path===lesson.path&&p.kind==="lesson"))}
 if(!data.problemLessonLinks?.length&&data.problemTopicLink){topicLinks++;assert.equal($(`.fmj-problem-next a[href="${data.problemTopicLink.path}"]`).length,1);assert(pages.some(p=>p.path===data.problemTopicLink.path&&p.kind==="topic"))}
 if(data.followUpPractice){similar++;assert.equal($(".fmj-problem-next a.fmj-follow-up-practice").attr("href"),data.followUpPractice.path)}
 assert(!$("#written-solution .fmj-follow-up-practice").length);
 assert(!Object.hasOwn(data.problem,"animation")&&!Object.hasOwn(data.problem,"animationFrames"),"No eager animation payload");
}
assert.equal(pages.filter(p=>p.kind==="problem").length,675);assert.equal(pages.filter(p=>p.kind==="lesson").length,50);assert(animations&&exactLessons&&topicLinks&&similar);
const server=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
try{
 const {readHomeDailyStatus}=await server.ssrLoadModule("/src/lib/homeDailyStatus.ts");
 const {resolveChallenge}=await server.ssrLoadModule("/src/lib/dailySchedule.ts");
 const now=Date.parse("2026-12-27T16:00:00Z"),date="2026-12-27",challenge=resolveChallenge(date);
 let raw=null;const storage={getItem:()=>raw};
 assert.deepEqual(readHomeDailyStatus(storage,now),{date,number:challenge.number,completed:false});
 raw=JSON.stringify({version:1,records:{[date]:{date,challengeId:challenge.id,choice:"E",submittedAt:now-1000,elapsedMs:75000}}});
 assert.deepEqual(readHomeDailyStatus(storage,now),{date,number:challenge.number,completed:true,time:"1:15"});
 assert.equal(readHomeDailyStatus(storage,now+86400000).completed,false);
 raw=JSON.stringify({version:1,records:{[date]:{date,challengeId:"wrong",choice:"E",submittedAt:now-1000}}});
 assert.equal(readHomeDailyStatus(storage,now).completed,false);
 raw="{bad";assert.equal(readHomeDailyStatus(storage,now).completed,false);
 assert.equal(readHomeDailyStatus({getItem(){throw Error("Blocked")}},now).completed,false);
}finally{await server.close()}
console.log("Feature discovery verified across 675 pages:",{animations,exactLessons,topicLinks,similar,preview:report.preview});
