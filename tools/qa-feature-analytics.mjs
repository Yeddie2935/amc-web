import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {spawn} from "node:child_process";
import {once} from "node:events";

// Run only against a local test build: MATHINKING_FEATURE_EVENT_TEST=1 npm run build
// Then CHROME_PATH=<Chrome> node tools/qa-feature-analytics.mjs
// With FEATURE_QA_DISABLED=1, use a normal/preview build and assert that no
// debug or analytics events occur for the same real UI actions.
const disabled = process.env.FEATURE_QA_DISABLED === "1";
const port = process.env.FEATURE_QA_PORT ?? "4189";
const base = "http://127.0.0.1:" + port;
const profile = await fs.mkdtemp(path.join(os.tmpdir(),"mathinking-feature-analytics-"));
const pause = ms=>new Promise(r=>setTimeout(r,ms));
let server,chrome,ws;
async function wait(fn,label="condition"){
 for(let i=0;i<240;i++){try{if(await fn())return}catch{}await pause(100)}
 throw Error("Timed out: "+label);
}
try {
 server=spawn(process.execPath,["tools/serve-static.mjs"],{stdio:"ignore",env:{...process.env,PORT:port}});
 await wait(async()=> (await fetch(base)).ok,"server");
 chrome=spawn(process.env.CHROME_PATH??"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",["--headless=new","--disable-gpu","--disable-background-networking","--disable-extensions","--disable-sync","--no-first-run","--remote-debugging-port=0",`--user-data-dir=${profile}`,"about:blank"],{stdio:"ignore"});
 let debuggerPort;
 await wait(async()=>{debuggerPort=(await fs.readFile(path.join(profile,"DevToolsActivePort"),"utf8")).split("\n")[0];return debuggerPort},"Chrome");
 const target=await(await fetch("http://127.0.0.1:"+debuggerPort+"/json/new?about:blank",{method:"PUT"})).json();
 ws=new WebSocket(target.webSocketDebuggerUrl);await once(ws,"open");
 let id=0;const pending=new Map(),events=[],requests=[],errors=[];
 ws.addEventListener("message",e=>{
  const m=JSON.parse(e.data);
  if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result)}
  if(m.method==="Runtime.consoleAPICalled"&&m.params.args[0]?.value==="__feature_qa_event__")events.push(JSON.parse(m.params.args[1].value));
  if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.exception?.description??m.params.exceptionDetails.text);
  if(m.method==="Network.requestWillBeSent")requests.push(m.params.request.url);
 });
 const send=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}))});
 const ev=async expression=>{const r=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value};
 await send("Page.enable");await send("Runtime.enable");await send("Network.enable");
 await send("Network.setBlockedURLs",{urls:["*/_vercel/insights/*","*vercel-insights.com/*","*/_vercel/speed-insights/*","*/api/daily-community"]});
 await send("Page.addScriptToEvaluateOnNewDocument",{source:`(()=>{
  window.addEventListener("mathinking:feature-event-test",e=>console.log("__feature_qa_event__",JSON.stringify(e.detail)));
  const dateNow=Date.now.bind(Date);
  Date.now=()=>Number(sessionStorage.getItem("qa-feature-now"))||dateNow();
  Object.defineProperty(navigator,"share",{configurable:true,value:async()=>{}});
  Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async()=>{}}});
 })()`});
 async function goto(route,selector){
  await send("Page.navigate",{url:base+route});
  await wait(()=>ev(`location.pathname===${JSON.stringify(route.split(/[?#]/)[0])}&&document.readyState!=="loading"&&!!document.querySelector(${JSON.stringify(selector)})`),route);await pause(180);
 }
 async function clickSelector(selector){
  assert(await ev(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});if(!e||e.disabled)return false;e.click();return true})()`),selector);await pause(120);
 }
 async function click(text){
  assert(await ev(`(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()===${JSON.stringify(text)}&&!b.disabled);if(!b)return false;b.click();return true})()`),text);await pause(120);
 }
 async function count(name,n,detail={}){
  if(disabled){assert.equal(events.length,0);return}
  await wait(()=>events.filter(e=>e.name===name).length>=n,name);
  assert.equal(events.filter(e=>e.name===name).length,n,name);
  if(Object.keys(detail).length) assert.deepEqual(events.filter(e=>e.name===name).at(-1),{name,...detail});
 }
 await send("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:1,mobile:true});
 // An untouched problem page emits no event; actual opening emits once,
 // timer controls and closing don't emit; a deep link opens once.
 await goto("/problems/amc8-2026-12",".fmj-review-watch");
 assert.equal(events.length,0);
 await clickSelector(".fmj-review-watch");
 await wait(()=>ev("!!document.querySelector('.fmj-fixed-animation')"),"loaded animation");
 await count("animation_opened",1);
 await click("Pause");await click("Next");await click("Back");
 assert.equal(events.length,disabled?0:1,"animation controls are not opens");
 await clickSelector(".fmj-review-watch");
 await goto("/problems/amc8-2026-15#animated-explanation",".fmj-fixed-animation");
 await count("animation_opened",2);
 // Click a real resource recommendation, not a page-render event.
 await clickSelector(".fmj-problem-next-card[href='/daily']");
 await wait(()=>ev("location.pathname==='/daily'&&!!document.querySelector('.fmj-daily-choices')"),"related daily link");
 await count("related_learning_opened",1,{destination:"daily"});
 await ev(`sessionStorage.setItem("qa-feature-now",Date.parse("2026-12-27T17:00:00Z"))`);
 await goto("/daily",".fmj-daily-choices");
 // Never send community QA submissions: opt out and block API requests.
 await clickSelector(".fmj-daily-community-opt input");
 await clickSelector(".fmj-daily-choices input[value=A]");
 await click("Check answer");await wait(()=>ev("!!document.querySelector('.fmj-daily-feedback')"),"submitted daily");
 await count("daily_submitted",1);
 await click("Share result");await count("share_completed",1,{method:"native"});
 await ev("Object.defineProperty(navigator,'share',{configurable:true,value:undefined})");
 await click("Copy text");await count("share_completed",2,{method:"copy"});
 await ev("Object.defineProperty(navigator,'share',{configurable:true,value:async()=>{throw new DOMException('Cancelled','AbortError')}})");
 await click("Share result");await count("share_completed",2);
 await ev("Object.defineProperty(navigator,'share',{configurable:true,value:undefined});Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw Error('Denied')}}})");
 await click("Copy text");await count("share_completed",2);
 await goto("/daily",".fmj-daily-feedback");await count("daily_submitted",1);
 await goto("/daily?date=2026-12-26",".fmj-daily-choices");
 await clickSelector(".fmj-daily-choices input[value=A]");
 await click("Check answer");await wait(()=>ev("!!document.querySelector('.fmj-daily-feedback')"),"archive practice");
 await count("daily_submitted",1);
 // Existing saved progress and navigation do not start or submit an exam.
 await goto("/exams?year=2025&mode=untimed",".fmj-exam-setup");
 assert.equal(events.filter(e=>e.name==="exam_started").length,0);
 await click("Start 2025 exam");await wait(()=>ev("!!document.querySelector('.fmj-exam-question')"),"exam open");
 await count("exam_started",1);
 await clickSelector(".fmj-exam-choices input[value=A]");
 await goto("/exams",".fmj-exam-resume");await click("Resume exam");
 await count("exam_started",1);await click("Submit exam");await click("Submit and see score");
 await wait(()=>ev("!document.querySelector('.fmj-exam-question')"),"results");
 await count("exam_completed",1);
 await goto("/exams",".fmj-exam-review-rows");await count("exam_completed",1);
 // A started lesson means first completed beat. Reloading and subsequent
 // beats don't repeat that count. Use actual authored bundle to finish.
 const lesson=JSON.parse(await fs.readFile("dist/content/lessons/F1.json","utf8"));
 await goto("/learn/F1",".fmj-lesson-renderer");
 assert.equal(events.filter(e=>e.name==="lesson_started").length,0);
 async function activeClick(selector,index=0){
  assert(await ev(`(()=>{const a=document.querySelector('.fmj-lesson-renderer [aria-current=step]');const b=a?.querySelectorAll(${JSON.stringify(selector)})[${index}];if(!b||b.disabled)return false;b.click();return true})()`),selector+" "+index);await pause(120);
 }
 async function fill(selector,value){
  await ev(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});e.focus();const set=Object.getOwnPropertyDescriptor(e instanceof HTMLTextAreaElement?HTMLTextAreaElement.prototype:HTMLInputElement.prototype,"value").set;set.call(e,${JSON.stringify(String(value))});e.dispatchEvent(new Event("input",{bubbles:true}));})()`);await pause(80);
 }
 async function advance(beat){
  if(beat.kind==="interaction"){
   const r=beat.response;
   if(r.kind==="single-choice")await activeClick(".fmj-lesson-choice-buttons button",r.options.findIndex(o=>o.id===r.correctId));
   else if(r.kind==="multi-select"){for(let i=0;i<r.options.length;i++)if(r.correctIds.includes(r.options[i].id))await activeClick(".fmj-lesson-choice-buttons button",i)}
   else if(r.kind==="numeric")await fill(".fmj-lesson-renderer [aria-current=step] input",r.answer);
   else if(r.kind==="free-response")await fill(".fmj-lesson-renderer [aria-current=step] textarea","I compared and checked the cases.");
   else if(r.kind==="sort"){for(let i=0;i<r.items.length;i++)await activeClick(`.fmj-lesson-sort-item:nth-of-type(${i+1}) button`,r.buckets.findIndex(b=>b.id===r.correctBucketByItem[r.items[i].id]))}
   else if(r.kind!=="none")throw Error("Unsupported interaction "+r.kind);
   await activeClick(".fmj-lesson-response-actions button");
  } else if(beat.kind==="problem"){
   const p=beat.source==="bank"?lesson.bankProblems.find(p=>p.id===beat.problemId):lesson.generatedProblemArtifacts.find(x=>x.problem.id===beat.problemId).problem;
   if(p.choices?.length)await activeClick(".fmj-answer-buttons button",p.choices.findIndex(c=>String(c.label).trim().toLowerCase()===String(p.answer).trim().toLowerCase()));
   else await fill(".fmj-lesson-renderer [aria-current=step] .fmj-lesson-problem-answer input",p.answer??p.shortAnswer);
   await activeClick(".fmj-lesson-response-actions button");
  } else if(beat.kind==="reflection"&&beat.takeaway)await activeClick(".fmj-lesson-reflection button");
  await wait(()=>ev("!!document.querySelector('.fmj-lesson-renderer [aria-current=step] .fmj-lesson-advance button:not(:disabled)')"),"unlocked beat "+beat.id);
  await activeClick(".fmj-lesson-advance button");
 }
 await advance(lesson.lesson.beats[0]);await count("lesson_started",1);
 await goto("/learn/F1",".fmj-lesson-renderer [aria-current=step]");
 for(const beat of lesson.lesson.beats.slice(1))await advance(beat);
 await wait(()=>ev("!!document.querySelector('.fmj-lesson-complete')"),"lesson complete");
 await count("lesson_completed",1);
 await goto("/learn/F1",".fmj-lesson-complete");await count("lesson_started",1);await count("lesson_completed",1);
 // Diagnostic completion and plan creation, followed by a real resumed task.
 await goto("/dashboard#study-diagnostic",".fmj-study-builder");
 await click("Start diagnostic");await wait(()=>ev("!!document.querySelector('.fmj-study-choices')"),"diagnostic");
 for(let i=0;i<6;i++){
  if(i>0)await click("Next question →");
  await clickSelector(".fmj-study-choices input[value=A]");await click("Record answer");
 }
 await click("Submit set");await click("Submit and see results");
 await wait(()=>ev("!!document.querySelector('.fmj-study-result-summary')"),"diagnostic finished");
 await count("diagnostic_completed",1);
 await goto("/dashboard#study-diagnostic",".fmj-study-result-summary");await count("diagnostic_completed",1);
 await click("See recommendations");await click("Create my study plan");
 await wait(()=>ev("!!document.querySelector('.fmj-study-hero')"),"plan");
 await count("study_plan_created",1);
 // The first task starts the plan. Leave and explicitly resume that task.
 await clickSelector(".fmj-study-timeline li button.fmj-study-primary");
 await wait(()=>ev("!!document.querySelector('.fmj-study-task')"),"task");
 assert.equal(events.filter(e=>e.name==="study_plan_resumed").length,0);
 await goto("/dashboard#study-plan",".fmj-study-hero");
 await clickSelector(".fmj-study-timeline li button.fmj-study-primary");
 await wait(()=>ev("!!document.querySelector('.fmj-study-task')"),"resumed task");
 await count("study_plan_resumed",1);
 const validEvents=new Set(["animation_opened","lesson_started","lesson_completed","daily_submitted","exam_started","exam_completed","diagnostic_completed","study_plan_created","study_plan_resumed","share_completed","related_learning_opened"]);
 assert(events.every(e=>validEvents.has(e.name)&&Object.keys(e).every(k=>["name","method","destination"].includes(k))),JSON.stringify(events));
 assert(!requests.some(url=>/_vercel\/insights|vercel-insights\.com|api\/daily-community/.test(url)),"No remote analytics or community request");
 assert(!requests.some(url=>/^https?:/.test(url)&&!url.startsWith(base+"/")),"No outbound web request");
 assert.equal(errors.length,0,errors.join("\n"));
 console.log(disabled?"PASS: normal/preview build emitted no test or analytics events.":"PASS: actual mobile flows produced the 11 allowlisted event kinds, no extra counts on reload/control, no PII, no outbound requests.");
 console.log(JSON.stringify(events));
} finally {ws?.close();chrome?.kill();server?.kill();await fs.rm(profile,{recursive:true,force:true}).catch(()=>{});}
