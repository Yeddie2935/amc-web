// Local, real-Chromium responsive/navigation regression checks.
// Build first. CHROME_PATH=/path/to/chromium MOBILE_QA_PORT=4288 node tools/qa-mobile-sprint.mjs
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { once } from "node:events";
const port = Number(process.env.MOBILE_QA_PORT ?? 4288);
const base = "http://127.0.0.1:" + port;
const profile = await fs.mkdtemp(path.join(os.tmpdir(), "mathinking-mobile-sprint-"));
const pause = ms => new Promise(r => setTimeout(r, ms));
const widths = [[320,568],[360,800],[390,844],[430,932],[768,1024],[1024,768],[1440,950]];
const evidence = [];
let server, chrome, ws, seq=0, pending=new Map(), errors=[];
async function wait(fn,label,ms=30000) {
  const start=Date.now(); while(Date.now()-start<ms){try{const val=await fn();if(val)return val}catch{}await pause(90)}throw Error("Timed out: "+label);
}
const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq;const timeout=setTimeout(()=>{pending.delete(id);reject(Error("CDP timeout: "+method))},10000);pending.set(id,{resolve:v=>{clearTimeout(timeout);resolve(v)},reject:e=>{clearTimeout(timeout);reject(e)}});ws.send(JSON.stringify({id,method,params}))});
const ev=async expression=>{const r=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text);return r.result.value};
async function view(w,h){await send("Emulation.setDeviceMetricsOverride",{width:w,height:h,deviceScaleFactor:1,mobile:w<768});await send("Emulation.setTouchEmulationEnabled",{enabled:w<768,maxTouchPoints:5});await pause(130)}
async function goto(route,selector){
  errors=[];await send("Page.navigate",{url:base+route});
  await wait(()=>ev("location.pathname==="+JSON.stringify(route.split(/[?#]/)[0])+"&&document.readyState==='complete'&&!!document.querySelector("+JSON.stringify(selector)+")"),route);
  await pause(400);
}
async function shot(name){if(!process.env.MOBILE_QA_SCREENSHOTS)return;const s=await send("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});await fs.mkdir(".seo-build/mobile-sprint",{recursive:true});await fs.writeFile(".seo-build/mobile-sprint/"+name+".png",Buffer.from(s.data,"base64"));}
async function layout(name){
 const data=await ev(`(()=>{
  const vw=innerWidth; const nav=[...document.querySelectorAll('.fmj-nav>a,.fmj-nav-more>summary')].map(e=>({text:e.textContent.trim(),height:e.getBoundingClientRect().height,width:e.getBoundingClientRect().width}));
  const overflow=[...document.querySelectorAll('main *')].filter(e=>{
    if(!(e instanceof HTMLElement)||getComputedStyle(e).visibility==='hidden'||e.closest('details:not([open])')&&!e.matches('summary')||e.closest('.fmj-compact-list'))return false;
    const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&(r.x<-.9||r.right>vw+.9);
  }).slice(0,8).map(e=>({tag:e.tagName,cls:e.className,text:e.textContent?.slice(0,80),right:e.getBoundingClientRect().right}));
  const diagrams=[...document.querySelectorAll('main img')].filter(i=>{const r=i.getBoundingClientRect();return r.width>0&&r.height>0}).map(i=>({alt:i.alt,right:i.getBoundingClientRect().right,w:i.getBoundingClientRect().width,loaded:i.complete&&i.naturalWidth>0,deferred:i.loading==='lazy'&&(i.getBoundingClientRect().top>innerHeight||i.getBoundingClientRect().bottom<0)}));
  return {vw,scrollWidth:document.documentElement.scrollWidth,nav,overflow,diagrams,visualScale:visualViewport.scale};
 })()`);
 evidence.push({name,...data});
 assert.equal(data.visualScale,1,name+" unexpected mobile zoom");
 assert(data.scrollWidth<=data.vw+1,name+" document overflow "+JSON.stringify(data.overflow));
 assert(!data.overflow.length,name+" visible elements overflow "+JSON.stringify(data.overflow));
 assert(data.nav.every(n=>n.height>=44&&n.width>=44),name+" main navigation target <44px "+JSON.stringify(data.nav));
 assert(data.diagrams.every(d=>(d.loaded||d.deferred)&&d.alt&&d.right<=data.vw+1),name+" prompt diagram missing/clipped "+JSON.stringify(data.diagrams));
 assert.deepEqual(errors,[],name+" runtime errors");
}
async function selectorInfo(selector){return ev(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});if(!e)return null;const r=e.getBoundingClientRect();return {top:r.top,bottom:r.bottom,width:r.width,height:r.height,focused:e===document.activeElement,scrollY:scrollY,viewport:innerHeight};})()`)}
async function touch(selector,{scroll=true}={}){
 console.log("Touch",selector);
 const rect=await ev(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});if(!e)return null;if(${scroll})e.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height};})()`);
 assert(rect&&rect.w>0&&rect.h>0&&rect.y>=0&&rect.y<=await ev("innerHeight"),"touch target visible: "+selector);
 const hits=await ev(`document.querySelector(${JSON.stringify(selector)}).contains(document.elementFromPoint(${rect.x},${rect.y}))`);
 assert(hits,"touch blocked by another element: "+selector);
 await send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x:rect.x,y:rect.y}]});

 await send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
 await pause(160);
}
const key="mathinking-mock-exam-v1";
const saved=()=>ev("JSON.parse(localStorage.getItem('"+key+"'))");
try{
 server=spawn(process.execPath,["tools/serve-static.mjs"],{env:{...process.env,PORT:String(port)},stdio:"ignore"});
 await wait(async()=> (await fetch(base)).ok,"static server");
 chrome=spawn(process.env.CHROME_PATH??"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",["--headless=new","--disable-gpu","--disable-background-networking","--disable-sync","--no-first-run","--remote-debugging-port=0","--user-data-dir="+profile,"about:blank"],{stdio:"ignore"});
 const cdp=await wait(async()=>(await fs.readFile(path.join(profile,"DevToolsActivePort"),"utf8")).split("\n")[0],"Chrome");
 const target=await(await fetch("http://127.0.0.1:"+cdp+"/json/new?about:blank",{method:"PUT"})).json();
 ws=new WebSocket(target.webSocketDebuggerUrl);await once(ws,"open");
 ws.addEventListener("message",e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p?.reject(Error(m.error.message)):p?.resolve(m.result)}
   if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.exception?.description??m.params.exceptionDetails.text);
   // No request to the analytics or community provider may actually leave this browser.
   if(m.method==="Fetch.requestPaused"){const u=new URL(m.params.request.url);const action=u.origin===base&&!u.pathname.startsWith("/api/")&&!u.pathname.startsWith("/_vercel/")?send("Fetch.continueRequest",{requestId:m.params.requestId}):send("Fetch.fulfillRequest",{requestId:m.params.requestId,responseCode:503,responseHeaders:[{name:"Content-Type",value:"application/json"}],body:Buffer.from('{"error":"QA network stub"}').toString("base64")});action.catch(()=>{});}
 });
 await send("Page.enable");await send("Runtime.enable");await send("Network.enable");
 await send("Fetch.enable",{patterns:[{urlPattern:"*"}]});
 // Read the Layout Instability API before resizing or interacting; these are
 // local cold-load observations, not production Core Web Vitals.
 await send("Page.addScriptToEvaluateOnNewDocument",{source:`window.__qaShifts=[];try{new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.__qaShifts.push({value:e.value,time:e.startTime,sources:e.sources.map(s=>s.node?.className??s.node?.tagName??"unknown")})}).observe({type:"layout-shift",buffered:true})}catch{}`});
 await view(390,844);
 const routes=[
 ["/",".fmj-nav"],["/learn",".fmj-nav"],["/learn/G4",".fmj-lesson-renderer"],["/learn/C5",".fmj-lesson-renderer"],
 ["/practice",".fmj-practice-grid"],["/practice?skill=geometry&difficulty=3#focused-practice",".fmj-workspace"],
 ["/practice?session=starter",".fmj-workspace"],["/topics",".fmj-topic-directory-grid"],["/topics/geometry",".fmj-topic-hero"],
 ["/archive",".fmj-archive-layout"],["/archive/2026",".fmj-year-exam"],
 ["/problems",".fmj-problem-bank-shell"],["/problems?problem=amc8-2003-10",".fmj-workspace"],
 ["/problems/amc8-2026-12",".fmj-problem-review"],["/problems/amc8-2001-09",".fmj-problem-review"],
 ["/exams",".fmj-exam-setup"],["/daily",".fmj-daily-choices"],["/dashboard",".fmj-study-builder"]
 ];
 for(const [route,ready] of (process.env.MOBILE_QA_EXAM_ONLY?[]:routes)){
  await view(390,844);await goto(route,ready);
  const shifts=await ev("window.__qaShifts||[]");
  // Standard CLS session windows: <=1s gap, up to 5s total.
  let cls=0,session=0,start=-Infinity,last=-Infinity;
  for(const shift of shifts){if(shift.time-last>1000||shift.time-start>5000){session=0;start=shift.time}session+=shift.value;last=shift.time;cls=Math.max(cls,session)}
  evidence.push({route,coldMobileLocalCLS:cls,shifts});
  for(const [w,h] of widths){await view(w,h);await layout(route+" @"+w);if(w===390)await shot(route.replace(/[^a-zA-Z0-9_-]/g,"_"));}
  console.log("PASS",route,"at",widths.map(([w])=>w).join("/"),"| cold-load local CLS",cls.toFixed(4));
 }
 await view(390,844);
 await goto("/problems?problem=amc8-2003-10",".fmj-workspace");
 const bankDeep=await selectorInfo("#problem-workspace");assert(bankDeep.focused&&bankDeep.top>=0&&bankDeep.top<bankDeep.viewport,"bank deep link visible and focused "+JSON.stringify(bankDeep));
 await goto("/practice?skill=geometry&difficulty=3#focused-practice",".fmj-workspace");
 const practiceDeep=await selectorInfo(".fmj-session-stage");assert(practiceDeep.focused&&practiceDeep.top>=0&&practiceDeep.top<145,"topic practice deep-link opens mounted question in view "+JSON.stringify(practiceDeep));
 evidence.push({bankDeep,practiceDeep});
 await goto("/practice",".fmj-practice-grid");assert(await ev("scrollY<100"),"ordinary practice directory does not auto-scroll");
 await goto("/practice?skill=geometry&difficulty=3",".fmj-workspace");assert(await ev("scrollY<100&&!document.querySelector('.fmj-session-stage').matches(':focus')"),"filtered practice without focused hash retains browsing scroll");
 await goto("/archive",".fmj-archive-layout");
 await touch(".fmj-archive-layout .fmj-compact-row:nth-of-type(1)");
 const openedArchive=await selectorInfo(".fmj-archive-workspace");assert(openedArchive.focused&&openedArchive.top>=0&&openedArchive.top<openedArchive.viewport,"archive question visible and focused "+JSON.stringify(openedArchive));
 await touch(".fmj-archive-back",{scroll:false});
 assert(await ev("document.activeElement.classList.contains('fmj-compact-row')"),"archive back restores row focus");
 await goto("/","nav.fmj-nav");
 await touch(".fmj-nav-more>summary");
 assert(await ev("document.querySelector('.fmj-nav-more').open"),"More opens by touch");
 await touch(".fmj-nav-menu a[href='/topics']", {scroll:false});
 await wait(()=>ev("location.pathname==='/topics'"),"More opens topics");
 await goto("/archive/2026",".fmj-year-exam-primary");
 await touch(".fmj-year-exam-primary");
 await wait(()=>ev("location.search.includes('year=2026')&&!!document.querySelector('.fmj-exam-setup')"),"archive starts exam selection");
 await ev("sessionStorage.setItem('qa-time-offset','0')");
 await send("Page.addScriptToEvaluateOnNewDocument",{source:`(()=>{const now=Date.now.bind(Date);Date.now=()=>now()+Number(sessionStorage.getItem('qa-time-offset')||0)})()`});
 await goto("/exams?year=2026&mode=timed",".fmj-exam-setup");
 await touch(".fmj-exam-setup .fmj-exam-primary");
 await wait(()=>ev("!!document.querySelector('.fmj-exam-question')"),"exam workspace");
 // Responsive answer targets and actual touch interactions; no synthetic DOM clicks.
 await view(320,568);await layout("timed exam active @320");
 for(const selector of [".fmj-exam-choices label",".fmj-exam-grid button",".fmj-exam-jump"]){
  const d=await selectorInfo(selector);evidence.push({selector,...d});assert(d.height>=44 && d.width>=44,"small exam target "+selector+" "+JSON.stringify(d));
 }
 const first=await saved();assert.equal(first.deadline-first.startedAt,2400000);
 await touch(".fmj-exam-choices label:nth-of-type(2)");
 assert.equal((await saved()).answers[first.questionIds[0]],"B");
 await touch(".fmj-exam-question-top button");
 assert.deepEqual((await saved()).flagged,[first.questionIds[0]]);
 await touch(".fmj-exam-jump");
 const navigator=await selectorInfo("#exam-navigator"),sticky=await selectorInfo(".fmj-exam-top");evidence.push({navigator,sticky});await shot("exam-mobile-navigator");
 assert(navigator.top>=sticky.bottom-1&&navigator.top<navigator.viewport,"jump exposes question navigator beneath sticky clock "+JSON.stringify({navigator,sticky}));
 await touch(".fmj-exam-grid button:first-child");
 const current=await selectorInfo(".fmj-exam-question-top h2");evidence.push({current});await shot("exam-mobile-question");
 assert(current.focused&&current.top>=sticky.bottom-1&&current.top<current.viewport,"selecting current question returns focus/scroll to question "+JSON.stringify({current,sticky}));
 await touch(".fmj-exam-question-nav .fmj-exam-primary");
 await wait(async()=>(await saved()).activeIndex===1,"exam next");
 const next=await selectorInfo(".fmj-exam-question-top h2");
 assert(next.top>=sticky.bottom-1&&next.top<next.viewport,"next question visible below clock");
 await goto("/topics/geometry",".fmj-topic-hero");
 await ev("sessionStorage.setItem('qa-time-offset','61000')");
 await goto("/exams",".fmj-exam-resume");
 assert.equal((await saved()).deadline,first.deadline);
 assert.equal((await saved()).answers[first.questionIds[0]],"B");
 assert.deepEqual((await saved()).flagged,[first.questionIds[0]]);
 assert.match(await ev("document.querySelector('.fmj-exam-resume p').textContent"),/3[89]:\d\d remaining/);
 await touch(".fmj-exam-resume .fmj-exam-primary");
 await wait(()=>ev("!!document.querySelector('.fmj-exam-question')"),"resumed exam");
 await ev("sessionStorage.setItem('qa-time-offset','2500000')");
 await wait(()=>ev("!!document.querySelector('.fmj-exam-results')"),"timer expiry");
 assert.equal((await saved()).submittedAt,first.deadline);
 assert.equal((await saved()).reason,"timeout");
 await layout("exam results @320");
 console.log("PASS tactile navigation, 320px timed exam controls, sticky clock scroll, answer/flag persistence, timer expiry.");
 assert.deepEqual(errors,[]);
} finally {
 await fs.mkdir(".seo-build/mobile-sprint",{recursive:true});await fs.writeFile(".seo-build/mobile-sprint/evidence.json",JSON.stringify(evidence,null,2));
 ws?.close();chrome?.kill();server?.kill();await fs.rm(profile,{recursive:true,force:true}).catch(()=>{});
}
