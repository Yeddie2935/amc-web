import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {spawn} from "node:child_process";
import {once} from "node:events";
import {createServer} from "vite";

// Only local generated builds: never generate fake attempts on production.
const base="http://127.0.0.1:4173";
const profile=await fs.mkdtemp(path.join(os.tmpdir(),"mathinking-study-qa-"));
const pause=ms=>new Promise(r=>setTimeout(r,ms));
let server,chrome,ws;
async function wait(fn,label="condition"){for(let i=0;i<240;i++){try{const r=await fn();if(r)return r}catch{}await pause(100)}throw Error("Timed out: "+label)}
try{
 server=spawn(process.execPath,["tools/serve-static.mjs"],{stdio:"ignore"});
 await wait(async()=> (await fetch(base)).ok,"server");
 chrome=spawn(process.env.CHROME_PATH??"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",["--headless=new","--disable-gpu","--disable-background-networking","--disable-extensions","--disable-sync","--no-first-run","--no-default-browser-check","--remote-debugging-port=0",`--user-data-dir=${profile}`,"about:blank"],{stdio:"ignore"});
 const port=await wait(async()=>(await fs.readFile(path.join(profile,"DevToolsActivePort"),"utf8")).split("\n")[0],"Chrome");
 const target=await(await fetch("http://127.0.0.1:"+port+"/json/new?about:blank",{method:"PUT"})).json();
 ws=new WebSocket(target.webSocketDebuggerUrl);await once(ws,"open");let id=0;const pending=new Map(),errors=[];
 ws.addEventListener("message",e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result)}if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.exception?.description??m.params.exceptionDetails.text)});
 const send=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}))});
 const ev=async expression=>{const r=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text);return r.result.value};
 await send("Page.enable");await send("Runtime.enable");await send("Network.enable");await send("Network.setBlockedURLs",{urls:["*/_vercel/insights/*","*vercel-insights.com/*","*/_vercel/speed-insights/*"]});
 await send("Page.addScriptToEvaluateOnNewDocument",{source:`(()=>{

 const get=Storage.prototype.getItem,set=Storage.prototype.setItem,remove=Storage.prototype.removeItem;
 if(sessionStorage.getItem('qa-fail-storage')==='yes'){
  Storage.prototype.getItem=function(k){if(k==='mathinking-study-plan-v1')throw Error('Test storage denied');return get.call(this,k)};
  Storage.prototype.setItem=function(k,v){if(k==='mathinking-study-plan-v1')throw Error('Test storage denied');return set.call(this,k,v)};
  Storage.prototype.removeItem=function(k){if(k==='mathinking-study-plan-v1')throw Error('Test storage denied');return remove.call(this,k)};
 } else if(sessionStorage.getItem('qa-fail-storage')==='writes'){
  Storage.prototype.setItem=function(k,v){if(k==='mathinking-study-plan-v1')throw Error('Test storage writes denied');return set.call(this,k,v)};
  Storage.prototype.removeItem=function(k){if(k==='mathinking-study-plan-v1')throw Error('Test storage writes denied');return remove.call(this,k)};
 }
 })()`});
 const key="mathinking-study-plan-v1";
 const saved=()=>ev(`JSON.parse(localStorage.getItem(${JSON.stringify(key)}))`);
 async function goto(route,selector){await send("Page.navigate",{url:base+route});await wait(()=>ev(`location.pathname===${JSON.stringify(route.split(/[?#]/)[0])}&&document.readyState!=="loading"&&!!document.querySelector(${JSON.stringify(selector)})`),route);await pause(130)}
 async function click(text){assert(await ev(`(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()===${JSON.stringify(text)}&&!b.disabled);if(!b)return false;b.click();return true})()`),text);await pause(90)}
 async function clickSelector(selector){assert(await ev(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});if(!e)return false;e.click();return true})()`),selector);await pause(70)}
 async function view(w,h){await send("Emulation.setDeviceMetricsOverride",{width:w,height:h,deviceScaleFactor:1,mobile:w<=768})}
 async function noOverflow(label){assert(await ev("document.documentElement.scrollWidth<=innerWidth+1"),label)}
 async function shot(name,selector){if(selector)await ev(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:"start"})`);await pause(150);const s=await send("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});await fs.writeFile(path.join(".seo-build",`study-${name}.png`),Buffer.from(s.data,"base64"))}
 const problem=async id=>JSON.parse(await fs.readFile("dist/content/problems/"+id+".json","utf8"));
 const choose=c=>clickSelector(`.fmj-study-choices input[value=${c}]`);
 async function reload(selector){await send("Page.reload");await wait(()=>ev(`!!document.querySelector(${JSON.stringify(selector)})`),"reload "+selector);await pause(140)}
 async function link(selector){const href=await ev(`document.querySelector(${JSON.stringify(selector)}).getAttribute("href")`);await clickSelector(selector);await wait(()=>ev(`location.pathname===${JSON.stringify(href.split("#")[0])}`),href);await pause(150);return href}
 async function select(selector,value){await ev(`(()=>{const s=document.querySelector(${JSON.stringify(selector)});s.value=${JSON.stringify(value)};s.dispatchEvent(new Event('change',{bubbles:true}));})()`);await pause(100)}
 async function fill(selector,value){await ev(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});e.focus();const set=Object.getOwnPropertyDescriptor(e instanceof HTMLTextAreaElement?HTMLTextAreaElement.prototype:HTMLInputElement.prototype,"value").set;set.call(e,${JSON.stringify(String(value))});e.dispatchEvent(new Event("input",{bubbles:true}));})()`);await pause(80)}
 const currentRun=async()=>{const s=await saved();return s.diagnostic&&await ev("location.hash==='#study-diagnostic'")?s.diagnostic:s.plan.tasks.find(t=>t.id===s.plan.activeTaskId)?.run};
 async function startTask(task){const selector=`.fmj-study-timeline>li:nth-child(${(await saved()).plan.tasks.findIndex(t=>t.id===task.id)+1}) button.fmj-study-primary`;await clickSelector(selector);await wait(()=>ev("!!document.querySelector('.fmj-study-run')"),"start "+task.kind)}
 async function submitSet(){await click("Submit set");await click("Submit and see results");await wait(()=>ev("!!document.querySelector('.fmj-study-result-summary')"),"set results")}
 const taskList=async()=> (await saved()).plan.tasks;
 const navPlan=async()=>{await goto("/dashboard#study-plan",".fmj-study-hero")};
 await view(1440,950);await goto("/","a.fmj-home-study-link, .fmj-home-study-link a");assert(await ev("!!document.querySelector('.fmj-home-study-link a[href=\"/dashboard#study-plan\"]')"));
 await goto("/dashboard",".fmj-study-builder");await shot("onboarding",".fmj-study-builder");
 for(const [w,h] of [[320,720],[390,844],[768,1024],[1024,768],[1440,950]]){await view(w,h);await noOverflow("onboarding "+w)}
 // First-time student: actual diagnostic UI, choose then reload, lock answer and hide feedback until set submitted.
 await ev("document.querySelectorAll('input[name=study-source]')[1].click()");await pause(100);await click("Start diagnostic");
 await wait(()=>ev("!!document.querySelector('.fmj-study-choices')"),"diagnostic");
 let run=(await saved()).diagnostic;assert.equal(run.ids.length,10);
 const timing=async(pid)=> (await saved()).diagnostic.timing.questions[pid].elapsedMs;
 await send("Page.bringToFront");await wait(()=>ev("document.hasFocus() && document.visibilityState==='visible'"),"diagnostic focused");
 await pause(2200);const initialTiming=await timing(run.ids[0]);assert(initialTiming>=1000,"foreground timer saved");
 // Headless Chrome does not reliably hide inactive tabs. Exercise the real
 // page visibility and focus event handlers with controlled browser states.
 await ev("Object.defineProperty(document,'visibilityState',{configurable:true,value:'hidden'});document.dispatchEvent(new Event('visibilitychange'))");
 const hidden=await timing(run.ids[0]);await pause(2600);assert.equal(await timing(run.ids[0]),hidden,"hidden tab time paused");
 await ev("delete document.visibilityState;document.dispatchEvent(new Event('visibilitychange'))");
 await wait(()=>ev("document.hasFocus() && document.visibilityState==='visible'"),"diagnostic resumed");
 await pause(2200);assert(await timing(run.ids[0])>hidden+1000,"resumed foreground time");
 const preReload=await timing(run.ids[0]);await reload(".fmj-study-choices");assert(await timing(run.ids[0])>=preReload,"reload preserves time");
 await click("Next question →");const q1before=await timing(run.ids[1]);await pause(2200);assert(await timing(run.ids[1])>q1before+1000,"different question timer");
 await click("← Previous");const preLeave=await timing(run.ids[0]);await click("← Back to study plan");await pause(2200);const offPage=await timing(run.ids[0]);assert(offPage-preLeave<1000,"leaving diagnostic pauses time");await click("Resume diagnostic");await wait(()=>ev("!!document.querySelector('.fmj-study-choices')"),"resume diagnostic");
 console.log("Foreground, simulated hidden-tab event, resume, reload, question revisit and leave tested.");
 const q0=await problem(run.ids[0]);
 await view(390,844);await noOverflow("diagnostic phone");await shot("mobile-diagnostic",".fmj-study-question");
 await ev("document.querySelector('.fmj-study-choices input[value=A]').focus()");
 await send("Input.dispatchKeyEvent",{type:"rawKeyDown",key:" ",code:"Space",windowsVirtualKeyCode:32});await send("Input.dispatchKeyEvent",{type:"keyUp",key:" ",code:"Space",windowsVirtualKeyCode:32});await pause(100);
 assert(await ev("document.querySelector('.fmj-study-choices input[value=A]').checked"));
 await choose(q0.answer);await reload(".fmj-study-choices");assert.equal((await saved()).diagnostic.items[run.ids[0]].choice,q0.answer);assert.equal(await ev("document.querySelectorAll('.fmj-study-feedback').length"),0);
 for(let i=0;i<run.ids.length;i++){
  if(i>0)await click("Next question →");
  const p=await problem(run.ids[i]);
  if(i===1)await click("Skip question");
  else{await choose(i%3===0?p.answer:p.choices.find(c=>c.label!==p.answer).label);await click("Record answer")}
  assert.equal(await ev("document.querySelectorAll('.fmj-study-feedback,.fmj-answer-line').length"),0);
  if(i===4){await reload(".fmj-study-choices");assert.equal((await saved()).diagnostic.cursor,4)}
 }
 await submitSet();assert.equal((await saved()).diagnostic.finishedAt!==null,true);assert.match(await ev("document.querySelector('.fmj-study-result-summary').textContent"),/Solving times by question/);const lockedTime=await timing(run.ids[0]);await pause(2200);assert.equal(await timing(run.ids[0]),lockedTime);assert(await ev("document.querySelector('.fmj-study-feedback')!==null"));
 await click("See recommendations");await wait(()=>ev("!!document.querySelector('.fmj-study-builder')"),"diagnostic recommendations");
 assert.match(await ev("document.querySelector('.fmj-study-evidence').textContent"),/diagnostic/i);
 await ev("document.querySelector('input[name=study-duration]:nth-of-type(1)').click()");await pause(60);
 // Explicit 10-minute option.
 await ev("document.querySelectorAll('input[name=study-duration]')[0].click()");await pause(80);await click("Create my study plan");
 await wait(()=>ev("!!document.querySelector('.fmj-study-hero')"),"active plan");let plan=(await saved()).plan;assert.equal(plan.evidence.source.kind,"diagnostic");assert.equal(plan.minutes,10);
 await view(1440,950);await shot("dashboard",".fmj-study-hero");
 for(const [w,h] of [[320,720],[390,844],[768,1024],[1024,768],[1440,950]]){await view(w,h);await noOverflow("plan "+w);if(w===390)await shot("mobile-dashboard",".fmj-study-hero")}
 const lesson=plan.tasks.find(t=>t.kind==="lesson");assert(lesson,"expected mapped actual lesson");
 const lessonIndex=plan.tasks.findIndex(t=>t.id===lesson.id)+1;
 const lessonHref=await link(`.fmj-study-timeline>li:nth-child(${lessonIndex}) a.fmj-study-primary`);
 await wait(()=>ev("!!document.querySelector('.fmj-lesson-renderer [aria-current=step]')"),"actual lesson");
 const bundle=JSON.parse(await fs.readFile("dist/content/lessons/"+lesson.lessonId+".json","utf8"));
 const active=()=>ev("document.querySelector('.fmj-lesson-renderer [aria-current=step]')?.getAttribute('data-beat-id')");
 async function activeClick(selector,index=0){assert(await ev(`(()=>{const a=document.querySelector('.fmj-lesson-renderer [aria-current=step]');const b=a?.querySelectorAll(${JSON.stringify(selector)})[${index}];if(!b||b.disabled)return false;b.click();return true})()`),selector+" "+index);await pause(110)}
 async function advanceBeat(beat){
   if(beat.kind==="interaction"){const r=beat.response;
    if(r.kind==="single-choice"){await activeClick(".fmj-lesson-choice-buttons button",r.options.findIndex(o=>o.id===r.correctId))}
    else if(r.kind==="multi-select"){const sel=await ev("[...document.querySelector('.fmj-lesson-renderer [aria-current=step]').querySelectorAll('.fmj-lesson-choice-buttons button')].map(b=>b.getAttribute('aria-pressed')==='true')");for(let i=0;i<r.options.length;i++)if(sel[i]!==r.correctIds.includes(r.options[i].id))await activeClick(".fmj-lesson-choice-buttons button",i)}
    else if(r.kind==="numeric")await fill(".fmj-lesson-renderer [aria-current=step] input",r.answer);
    else if(r.kind==="free-response")await fill(".fmj-lesson-renderer [aria-current=step] textarea","I compared the structure and checked the cases.");
    else if(r.kind==="sort"){for(let i=0;i<r.items.length;i++)await activeClick(`.fmj-lesson-sort-item:nth-of-type(${i+1}) button`,r.buckets.findIndex(b=>b.id===r.correctBucketByItem[r.items[i].id]))}
    else if(r.kind!=="none")throw Error("Unsupported interaction "+r.kind);
    await activeClick(".fmj-lesson-response-actions button");
   }else if(beat.kind==="problem"){
    const pr=beat.source==="bank"?bundle.bankProblems.find(p=>p.id===beat.problemId):bundle.generatedProblemArtifacts.find(x=>x.problem.id===beat.problemId).problem;
    if(pr.choices?.length)await activeClick(".fmj-answer-buttons button",pr.choices.findIndex(c=>String(c.label).trim().toLowerCase()===String(pr.answer).trim().toLowerCase()));
    else await fill(".fmj-lesson-renderer [aria-current=step] .fmj-lesson-problem-answer input",pr.answer??pr.shortAnswer);
    await activeClick(".fmj-lesson-response-actions button");
   }else if(beat.kind==="reflection"&&beat.takeaway)await activeClick(".fmj-lesson-reflection button");
   await wait(()=>ev("!!document.querySelector('.fmj-lesson-renderer [aria-current=step] .fmj-lesson-advance button:not(:disabled)')"),"unlocked beat "+beat.id);
   await activeClick(".fmj-lesson-advance button");
 }
 // Complete first real lesson beat, leave to dashboard, confirm progress persisted
 // and open again. Then finish the real authored interactive lesson.
 await advanceBeat(bundle.lesson.beats[0]);
 assert.equal(await ev(`JSON.parse(localStorage.getItem("fmj-amc8-lesson-progress-v1:${lesson.lessonId}")).length`),1);
 await navPlan();assert.match(await ev(`document.querySelector('.fmj-study-timeline>li:nth-child(${lessonIndex})').textContent`),/In progress/);
 await shot("lesson-return",".fmj-study-timeline");
 await link(`.fmj-study-timeline>li:nth-child(${lessonIndex}) a.fmj-study-primary`);await wait(()=>ev("!!document.querySelector('.fmj-lesson-renderer [aria-current=step]')"),"lesson resumed");
 assert(await ev("!!document.querySelector('.fmj-lesson-heading button')"));
 for(const beat of bundle.lesson.beats.slice(1))await advanceBeat(beat);
 await wait(()=>ev("!!document.querySelector('.fmj-lesson-complete')"),"complete actual lesson");
 await navPlan();await wait(async()=> (await saved()).plan.tasks.find(t=>t.id===lesson.id).completedAt!==null,"verified lesson completion");
 const protectedKeys=["fmj-amc8-progress-v2","fmj-amc8-quick-session-v1","mathinking-mock-exam-v1","mathinking-mock-exam-history-v1","mathinking-daily-challenge-v1",`fmj-amc8-lesson-progress-v1:${lesson.lessonId}`];
 const before=await ev(`${JSON.stringify(protectedKeys)}.map(k=>localStorage.getItem(k))`);
 plan=(await saved()).plan;
 for(const t of plan.tasks.filter(t=>t.kind==="practice")){
  await startTask(t);run=await currentRun();const q=await problem(run.ids[0]);
  for(const [w,h] of [[320,720],[390,844],[768,1024],[1440,950]]){await view(w,h);await noOverflow("practice "+w);if(w===390)await shot("mobile-practice",".fmj-study-question")}
  await choose(q.answer);await reload(".fmj-study-choices");assert.equal((await currentRun()).items[q.id].choice,q.answer);
  await click("Check answer");await wait(()=>ev("!!document.querySelector('.fmj-study-feedback')"),"practice feedback");await shot("practice-feedback",".fmj-study-feedback");
  await reload(".fmj-study-feedback");assert.equal((await currentRun()).items[q.id].state,"answered");
  await clickSelector(".fmj-study-feedback summary");assert(await ev("!!document.querySelector('.fmj-solution-steps')"));await shot("practice-worked",".fmj-study-feedback");
  await click("Next question →");await click("Reveal solution (review only)");assert.equal((await currentRun()).items[run.ids[1]].state,"revealed");
  await click("Next question →");await click("Skip question");await submitSet();await click("Continue studying");await wait(()=>ev("!!document.querySelector('.fmj-study-hero')"),"return to plan");
 }
 assert.deepEqual(await ev(`${JSON.stringify(protectedKeys)}.map(k=>localStorage.getItem(k))`),before);
 // Independent check: no solutions until submission; record late exposure but
 // never silently substitute a different question.
 const check=(await taskList()).find(t=>t.kind==="check");await startTask(check);run=await currentRun();assert.equal(run.ids.length,4);
 for(let i=0;i<run.ids.length;i++){if(i>0)await click("Next question →");const q=await problem(run.ids[i]);await choose(q.answer);await click("Record answer");assert.equal(await ev("document.querySelectorAll('.fmj-study-feedback').length"),0)}
 await submitSet();assert.equal((await currentRun()).finishedAt!==null,true);await shot("check-complete",".fmj-study-result-summary");await click("Continue studying");
 // Real follow-up exam. A different completed attempt does not satisfy the task.
 const follow=(await taskList()).find(t=>t.kind==="exam"),followIndex=(await taskList()).findIndex(t=>t.id===follow.id)+1;
 // An unrelated in-progress paper must survive entering from the plan.
 await goto("/exams",".fmj-exam-setup");const unrelatedYear=follow.year===2026?2025:2026;
 await select(".fmj-exam-select select",String(unrelatedYear));await click(`Start ${unrelatedYear} exam`);await wait(()=>ev("!!document.querySelector('.fmj-exam-question')"),"unrelated exam");
 await clickSelector(".fmj-exam-choices input[value=B]");const unrelated=await ev("JSON.parse(localStorage.getItem('mathinking-mock-exam-v1'))");
 await navPlan();await link(`.fmj-study-timeline>li:nth-child(${followIndex}) a.fmj-study-primary`);await wait(()=>ev("!!document.querySelector('.fmj-exam-resume')"),"unrelated exam preserved");
 assert.equal((await ev("JSON.parse(localStorage.getItem('mathinking-mock-exam-v1'))")).attemptId,unrelated.attemptId);
 assert.equal((await taskList()).find(t=>t.id===follow.id).attemptId,null);assert.match(await ev("document.querySelector('.fmj-exam-warning').textContent"),/already have an exam/);
 await click("Start over");await click("Cancel");assert(await ev("!!document.querySelector('.fmj-exam-resume')"));
 await click("Start over");await click("Discard and choose a new exam");
 await wait(()=>ev("!!document.querySelector('.fmj-exam-setup')"),"followup setup");
 assert.equal(Number(await ev("document.querySelector('.fmj-exam-select select').value")),follow.year);
 await ev("document.querySelectorAll('.fmj-exam-modes input')[1].click()");await pause(100);await click(`Start ${follow.year} exam`);
 await wait(()=>ev("!!document.querySelector('.fmj-exam-question')"),"followup started");
 const exam=await ev("JSON.parse(localStorage.getItem('mathinking-mock-exam-v1'))");assert.equal((await taskList()).find(t=>t.id===follow.id).attemptId,exam.attemptId);
 await clickSelector(".fmj-exam-choices input[value=A]");await click("Submit exam");await click("Submit and see score");await wait(()=>ev("!!document.querySelector('.fmj-exam-results')"),"exam result");
 await shot("exam-cta",".fmj-exam-next");assert(await ev("!!document.querySelector('.fmj-study-exam-cta')"));
 await navPlan();await wait(async()=> (await taskList()).find(t=>t.id===follow.id).result!==null,"exact follow-up result");
 assert.match(await ev("document.querySelector('.fmj-study-hero h2').textContent"),/finished/);await shot("completed-plan",".fmj-study-hero");
 // Replace requires explicit confirmation and preserves unrelated exam/lesson/daily data.
 await click("Create another plan");await wait(()=>ev("!!document.querySelector('.fmj-study-builder')"),"new plan builder");
 await ev("document.querySelectorAll('input[name=study-source]')[2].click()");await select(".fmj-study-select select","Geometry");await click("Create my study plan");await wait(()=>ev("!!document.querySelector('[role=alertdialog]')"),"replace confirmation");await click("Cancel");assert.equal((await saved()).plan.id,plan.id);
 // Real current source exam fixtures, all-perfect / tiny sample / focused misses.
 const vite=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
 let fixtures;
 try{const x=await vite.ssrLoadModule("/src/lib/examEngine.ts"),{examBank}=await vite.ssrLoadModule("/src/lib/examData.ts");fixtures=["perfect","small","focused"].map((label,i)=>{const year=2025-i,qs=examBank.get(year);let a=x.newExamAttempt(year,"untimed",examBank,Date.now()-60000,"fixture-"+label);for(const [j,q] of qs.entries()){if(label==="small"&&j>2)continue;const answer=label==="focused"&&q.category==="Geometry"?q.choices.find(c=>c.label!==q.answer).label:q.answer;a=x.changeAttempt(a,{type:"answer",id:q.id,choice:answer},Date.now()-50000)}return x.finishAttempt(a,Date.now()-40000)})}finally{await vite.close()}
 await ev(`localStorage.setItem("mathinking-mock-exam-history-v1",JSON.stringify({version:1,attempts:${JSON.stringify(fixtures)}}));localStorage.removeItem("mathinking-mock-exam-v1")`);
 await goto("/dashboard#study-exam=fixture-perfect",".fmj-study-builder");await reload(".fmj-study-builder");await wait(()=>ev("!!document.querySelector('.fmj-study-evidence h3')"),"perfect evidence");assert.match(await ev("document.querySelector('.fmj-study-evidence h3').textContent"),/Stretch/);
 await goto("/dashboard#study-exam=fixture-small",".fmj-study-builder");await wait(()=>ev("document.querySelector('.fmj-study-evidence h3')?.textContent.includes('Not enough')"),"small");assert.match(await ev("document.querySelector('.fmj-study-evidence h3').textContent"),/Not enough/);assert(await ev("[...document.querySelectorAll('button')].find(b=>b.textContent==='Create my study plan').disabled"));
 await goto("/dashboard#study-exam=fixture-focused",".fmj-study-builder");await wait(()=>ev("document.querySelector('.fmj-study-focus')?.textContent.includes('Geometry')"),"focused recommendation");assert.match(await ev("document.querySelector('.fmj-study-focus').textContent"),/incorrect/);await shot("exam-evidence",".fmj-study-evidence");
 await click("Create my study plan");
 await ev(`(()=>{const f=document.createElement('iframe');f.src='/404';f.style.display='none';document.body.append(f);f.onload=()=>{const s=JSON.parse(f.contentWindow.localStorage.getItem('${key}'));s.revision++;f.contentWindow.localStorage.setItem('${key}',JSON.stringify(s))}})()`);
 await pause(350);await click("Replace plan");await wait(()=>ev("document.querySelector('.fmj-study')?.textContent.includes('Study progress changed while')"),"stale confirmation guard");assert.equal((await saved()).plan.id,plan.id);
 await click("Create my study plan");await click("Replace plan");await wait(()=>ev("!!document.querySelector('.fmj-study-hero')"),"replaced");
 const replaced=(await saved()).plan;assert.equal(replaced.evidence.source.id,"fixture-focused");assert((await saved()).history.some(h=>h.id===plan.id&&h.status==="complete"));
 // Same-origin second document updates saved plan; dashboard sees its change.
 await ev(`(()=>{const f=document.createElement('iframe');f.src='/404';f.style.display='none';document.body.append(f);f.onload=()=>{const s=JSON.parse(f.contentWindow.localStorage.getItem('${key}'));s.revision++;s.plan.activeTaskId=s.plan.tasks.at(-1).id;f.contentWindow.localStorage.setItem('${key}',JSON.stringify(s))}})()`);
 await wait(()=>ev("document.querySelector('.fmj-study-next h3')?.textContent.includes('Follow-up')"),"cross-tab update");
 // Confirm skip and clear only plan, not existing history.
 const finalTasks=await taskList();const firstPending=finalTasks.findIndex(t=>t.skippedAt===null&&!t.result&&t.completedAt==null);
 await clickSelector(`.fmj-study-timeline>li:nth-child(${firstPending+1}) button.fmj-study-secondary:last-of-type`);
 await wait(()=>ev("!!document.querySelector('[role=alertdialog]')"),"skip confirmation");await click("Skip task");assert((await taskList())[firstPending].skippedAt!==null);
 const historyRaw=await ev("localStorage.getItem('mathinking-mock-exam-history-v1')");await click("Clear active plan");await click("Clear plan");assert.equal((await saved()).plan,null);assert.equal(await ev("localStorage.getItem('mathinking-mock-exam-history-v1')"),historyRaw);
 // Corrupt state, write-only denial and full denial remain usable.
 await ev(`localStorage.setItem('${key}','{broken')`);await goto("/dashboard",".fmj-study-builder");assert.match(await ev("document.querySelector('.fmj-study-notice').textContent"),/incompatible|damaged/);
 await ev("sessionStorage.setItem('qa-fail-storage','writes')");await reload(".fmj-study-builder");await ev("document.querySelectorAll('input[name=study-source]')[2].click()");await select(".fmj-study-select select","Number Theory");await click("Create my study plan");await wait(()=>ev("!!document.querySelector('.fmj-study-hero')"),"in-memory plan");assert.match(await ev("document.querySelector('.fmj-study-notice').textContent"),/could not be saved/);
 await ev("sessionStorage.setItem('qa-fail-storage','yes')");await reload(".fmj-study-builder");assert.match(await ev("document.querySelector('.fmj-study-notice').textContent"),/cannot be read/);
 await ev("document.querySelectorAll('input[name=study-source]')[2].click()");await select(".fmj-study-select select","Geometry");await click("Create my study plan");await wait(()=>ev("!!document.querySelector('.fmj-study-hero')"),"denied in-memory plan");
 assert.equal(errors.length,0,errors.join("\n"));
 console.log("PASS actual diagnostic, partially saved choices and mid-run reload, 10-minute plan, actual mapped interactive lesson progress/return/full completion, independent practice/reveal/skip and check, unrelated active exam preserved until explicit discard, exact linked follow-up simulator, completed plan, explicit replacement and history, perfect/insufficient/focused exam fixtures, cross-document sync, reset scope and storage failure; 320/390/768/1024/1440 layouts.");
}finally{ws?.close();chrome?.kill();server?.kill();await fs.rm(profile,{recursive:true,force:true}).catch(()=>{})}
