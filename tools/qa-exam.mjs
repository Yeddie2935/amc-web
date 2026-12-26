import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {spawn} from "node:child_process";
import {once} from "node:events";

// Only local generated builds: never generate fake attempts on production.
const base="http://127.0.0.1:4173";
const profile=await fs.mkdtemp(path.join(os.tmpdir(),"mathinking-exam-qa-"));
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
 const ev=async expression=>{const r=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value};
 await send("Page.enable");await send("Runtime.enable");await send("Network.enable");await send("Network.setBlockedURLs",{urls:["*/_vercel/insights/*","*vercel-insights.com/*","*/_vercel/speed-insights/*"]});
 await send("Page.addScriptToEvaluateOnNewDocument",{source:`(()=>{
 const dateNow=Date.now.bind(Date);Date.now=()=>dateNow()+Number(sessionStorage.getItem('qa-clock-offset')||0);
 const get=Storage.prototype.getItem,set=Storage.prototype.setItem,remove=Storage.prototype.removeItem;
 if(sessionStorage.getItem('qa-fail-storage')==='yes'){
  Storage.prototype.getItem=function(k){if(k==='mathinking-mock-exam-v1')throw Error('Test storage denied');return get.call(this,k)};
  Storage.prototype.setItem=function(k,v){if(k==='mathinking-mock-exam-v1')throw Error('Test storage denied');return set.call(this,k,v)};
  Storage.prototype.removeItem=function(k){if(k==='mathinking-mock-exam-v1')throw Error('Test storage denied');return remove.call(this,k)};
 } else if(sessionStorage.getItem('qa-fail-storage')==='writes'){
  Storage.prototype.setItem=function(k,v){if(k==='mathinking-mock-exam-v1')throw Error('Test storage writes denied');return set.call(this,k,v)};
  Storage.prototype.removeItem=function(k){if(k==='mathinking-mock-exam-v1')throw Error('Test storage writes denied');return remove.call(this,k)};
 }
 })()`});
 const key="mathinking-mock-exam-v1";
 const saved=()=>ev(`JSON.parse(localStorage.getItem(${JSON.stringify(key)}))`);
 async function goto(route,selector){await send("Page.navigate",{url:base+route});await wait(()=>ev(`location.pathname===${JSON.stringify(route.split(/[?#]/)[0])}&&document.readyState!=="loading"&&!!document.querySelector(${JSON.stringify(selector)})`),route);await pause(130)}
 async function click(text){assert(await ev(`(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()===${JSON.stringify(text)}&&!b.disabled);if(!b)return false;b.click();return true})()`),text);await pause(90)}
 async function clickSelector(selector){assert(await ev(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});if(!e)return false;e.click();return true})()`),selector);await pause(70)}
 async function view(w,h){await send("Emulation.setDeviceMetricsOverride",{width:w,height:h,deviceScaleFactor:1,mobile:w<=768})}
 async function noOverflow(label){assert(await ev("document.documentElement.scrollWidth<=innerWidth+1"),label)}
 async function shot(name,selector){if(selector)await ev(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:"start"})`);await pause(150);const s=await send("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});await fs.writeFile(path.join(".seo-build",`mock-exam-${name}.png`),Buffer.from(s.data,"base64"))}
 await view(1440,950);
 await goto("/","a.fmj-home-exam-cta");
 assert.equal(await ev("document.querySelector('a.fmj-home-exam-cta').getAttribute('href')"),"/exams");
 for(const [w,h] of [[320,720],[390,844],[1440,950]]){await view(w,h);await noOverflow("home "+w);if(w===390)await shot("home-cta",".fmj-home-exam-cta")}
 // Year search landing pages link directly to a selected paper without auto-start.
 await goto("/archive/2025",".fmj-year-exam");
 assert.equal(await ev("document.querySelectorAll('.fmj-year-problems a').length"),25);
 for(const [w,h] of [[320,720],[390,844],[1440,950]]){await view(w,h);await noOverflow("year archive "+w);if(w===390||w===1440)await shot("archive-"+w,".fmj-year-exam")}
 await clickSelector(".fmj-year-exam-secondary");
 await wait(()=>ev("location.search.includes('year=2025')&&!!document.querySelector('.fmj-exam-setup')"),"untimed entry");
 assert.equal(await ev("document.querySelector('.fmj-exam-select select').value"),"2025");
 assert.equal(await ev("document.querySelector('.fmj-exam-modes input:checked').parentElement.textContent.includes('Untimed')"),true);
 assert.equal(await saved(),null);
 assert.match(await ev("document.querySelector('meta[name=robots]').content"),/noindex/);
 assert.equal(await ev("document.querySelector('link[rel=canonical]').href"),"https://www.mathinking.org/exams");
 await shot("year-preselected",".fmj-page-heading");
 await click("Start 2025 exam");await wait(()=>ev("!!document.querySelector('.fmj-exam-question')"));
 await clickSelector(".fmj-exam-choices input[value=A]");
 const previous=await saved();assert.equal(previous.year,2025);assert.equal(previous.deadline,null);
 await goto("/archive/2026",".fmj-year-exam");
 await clickSelector(".fmj-year-exam-primary");
 await wait(()=>ev("location.search.includes('year=2026')&&!!document.querySelector('.fmj-exam-resume')"),"conflicting paper");
 assert.deepEqual(await saved(),previous);
 await click("Switch to 2026 exam");await click("Cancel");assert.deepEqual(await saved(),previous);
 await click("Switch to 2026 exam");await click("Discard and choose a new exam");await wait(()=>ev("!!document.querySelector('.fmj-exam-setup')"));
 assert.equal(await saved(),null);assert.equal(await ev("document.querySelector('.fmj-exam-select select').value"),"2026");
 assert.equal(await ev("document.querySelector('.fmj-exam-modes input:checked').parentElement.textContent.includes('Timed')"),true);
 await goto("/exams?year=1999",".fmj-exam-setup");await wait(()=>ev("document.querySelector('.fmj-exam-select select').value==='1999'"),"year-only entry");assert.equal(await saved(),null);
 await goto("/exams?year=2021&mode=untimed",".fmj-exam-setup");await wait(()=>ev("document.querySelector('.fmj-exam-select select').value==='2026'"),"invalid year fallback");assert.equal(await saved(),null);
 console.log("PASS year archive responsive layout, timed/untimed deep links, no auto-start, year-only/invalid URLs, preserved existing attempt, cancel/explicit switch.");
 await goto("/exams",".fmj-exam-setup");
 assert.equal(await ev("document.querySelector('.fmj-exam-select select').options.length"),27);
 assert.equal(await ev("document.querySelector('link[rel=canonical]').href"),"https://www.mathinking.org/exams");
 await shot("setup",".fmj-page-heading");await noOverflow("setup desktop");
 await ev("localStorage.setItem('fmj-amc8-progress-v2', JSON.stringify({solvedIds:['amc8-1999-01'],missedIds:[],bookmarkedIds:[],attempts:[]}))");
 const originalProgress=await ev("localStorage.getItem('fmj-amc8-progress-v2')");
 await click("Start 2026 exam");await wait(()=>ev("!!document.querySelector('.fmj-exam-question')"),"started");
 const start=await saved();assert.equal(start.deadline-start.startedAt,2400000);
 assert.equal(await ev("document.querySelectorAll('.fmj-exam-grid button').length"),25);
 assert.equal(await ev("document.querySelectorAll('.fmj-exam-choices input[type=radio]').length"),5);
 assert.equal(await ev("document.querySelectorAll('.fmj-exam-question .fmj-problem-card-top,.fmj-exam-question .fmj-solution-steps,.fmj-exam-results').length"),0);
 await clickSelector(".fmj-exam-choices input[value=A]");await clickSelector(".fmj-exam-choices input[value=B]");assert.equal((await saved()).answers["amc8-2026-01"],"B");
 await click("Clear answer");assert.equal((await saved()).answers["amc8-2026-01"],undefined);
 await click("⚑ Flag for review");assert.deepEqual((await saved()).flagged,["amc8-2026-01"]);
 await click("Next →");assert.equal((await saved()).activeIndex,1);assert(await ev("document.activeElement.textContent.includes('Question 2 of 25')"));
 await click("← Previous");assert.equal((await saved()).activeIndex,0);
 await ev("document.querySelector('.fmj-exam-choices input[value=A]').focus()");
 await send("Input.dispatchKeyEvent",{type:"rawKeyDown",key:" ",code:"Space",windowsVirtualKeyCode:32});await send("Input.dispatchKeyEvent",{type:"keyUp",key:" ",code:"Space",windowsVirtualKeyCode:32});await pause(150);assert.equal((await saved()).answers["amc8-2026-01"],"A");
 await click("Start over");assert(await ev("document.querySelector('dialog[open]')!==null"));await click("Cancel");assert.equal((await saved()).attemptId,start.attemptId);
 await click("Next →");
 await shot("active",".fmj-exam-top");
 for(const [w,h] of [[320,720],[390,844],[768,1024]]){await view(w,h);await noOverflow("active "+w);if(w===390)await shot("mobile-active",".fmj-exam-top")}
 // Leave the route and come back; the storage and absolute deadline survive.
 await goto("/practice?session=starter",".fmj-workspace");
 await ev("sessionStorage.setItem('qa-clock-offset','60000')");
 await goto("/exams",".fmj-exam-resume");assert.equal((await saved()).deadline,start.deadline);assert.equal((await saved()).activeIndex,1);assert.equal((await saved()).answers["amc8-2026-01"],"A");assert.deepEqual((await saved()).flagged,["amc8-2026-01"]);
 const remaining=await ev("document.querySelector('.fmj-exam-resume p').textContent");assert.match(remaining,/3[89]:\d\d remaining/);
 await click("Resume exam");
 // Answer ten correctly, five incorrectly, leave ten blank by actual UI.
 for(let i=0;i<15;i++){
  const pid="amc8-2026-"+String(i+1).padStart(2,"0");const problem=JSON.parse(await fs.readFile("dist/content/problems/"+pid+".json","utf8"));
  await ev(`document.querySelectorAll('.fmj-exam-grid button')[${i}].click()`);await pause(60);
  const chosen=i<10?problem.answer:problem.choices.find(c=>c.label!==problem.answer).label;
  await clickSelector(`.fmj-exam-choices input[value=${chosen}]`);
 }
 await click("Submit exam");assert.match(await ev("document.querySelector('dialog p').textContent"),/10 unanswered/);await click("Cancel");assert.equal((await saved()).submittedAt,null);
 await click("Submit exam");await click("Submit and see score");await wait(()=>ev("!!document.querySelector('.fmj-exam-results')"),"results");
 assert.deepEqual(await ev("[...document.querySelectorAll('.fmj-exam-score-stats strong')].map(e=>Number(e.textContent))"),[10,5,10]);
 assert.equal(await ev("document.querySelectorAll('.fmj-exam-review-rows li').length"),25);
 assert(await ev("document.querySelectorAll('.fmj-exam-next-list a').length>0"));
 await view(1440,950);await shot("results",".fmj-exam-results-top");await shot("next-actions",".fmj-exam-next");
 for(const [w,h] of [[320,720],[390,844],[768,1024]]){await view(w,h);await noOverflow("report "+w);if(w===390)await shot("mobile-results",".fmj-exam-results-top")}
 await ev("(()=>{const s=document.querySelector('.fmj-exam-review-top select');s.value='review';s.dispatchEvent(new Event('change',{bubbles:true}));})()");await pause(100);assert.equal(await ev("document.querySelectorAll('.fmj-exam-review-rows li').length"),15);
 await clickSelector(".fmj-exam-review-rows summary");const written=await ev("document.querySelector('.fmj-exam-review-links a[href*=written-solution]').getAttribute('href')");const animation=await ev("document.querySelector('.fmj-exam-review-links a[href*=animated-explanation]').getAttribute('href')");
 await goto(written,"#written-solution");await wait(()=>ev("document.querySelector('#written-solution').open"),"written link expanded");
 await goto(animation,"#animated-explanation");await wait(()=>ev("!!document.querySelector('.fmj-fixed-stage')"),"animation link opens scene");
 await goto("/exams",".fmj-exam-results");assert.deepEqual(await ev("[...document.querySelectorAll('.fmj-exam-score-stats strong')].map(e=>Number(e.textContent))"),[10,5,10]);assert.equal(await ev("localStorage.getItem('fmj-amc8-progress-v2')"),originalProgress);
 console.log("PASS timed UI, keyboard, edits/flags, discard cancel, route/reload resume, exact 10/5/10 results, direct review links, 320/390/768/desktop.");
 await goto("/exams?year=2025&mode=untimed",".fmj-exam-results");
 assert.equal((await saved()).attemptId,start.attemptId);
 await click("Choose 2025 exam");await click("Cancel");assert.equal((await saved()).attemptId,start.attemptId);
 await goto("/exams",".fmj-exam-results");
 await click("Choose another exam");await click("Choose a new exam");await wait(()=>ev("!!document.querySelector('.fmj-exam-setup')"));
 await click("Start 2026 exam");await clickSelector(".fmj-exam-choices input[value=A]");const timeoutStart=await saved();await ev("sessionStorage.setItem('qa-clock-offset','2500000')");
 await wait(()=>ev("!!document.querySelector('.fmj-exam-results')"),"timeout");
 const end=await saved();assert.equal(end.reason,"timeout");assert.equal(end.submittedAt,timeoutStart.deadline);assert.deepEqual(end.answers,{"amc8-2026-01":"A"});
 await goto("/exams",".fmj-exam-results");assert.match(await ev("document.querySelector('.fmj-exam-results-top').textContent"),/Time is up/);
 const historyKey="mathinking-mock-exam-history-v1";
 const readHistory=()=>ev(`JSON.parse(localStorage.getItem('${historyKey}')).attempts`);
 assert.deepEqual((await readHistory()).map(a=>a.attemptId),[end.attemptId,start.attemptId]);
 assert.equal(await ev("document.querySelectorAll('.fmj-exam-history-list li').length"),2);
 for(const [w,h] of [[320,720],[390,844],[1440,950]]){await view(w,h);await noOverflow("history "+w);if(w===390)await shot("history",".fmj-exam-history")}
 await ev("document.querySelectorAll('.fmj-exam-history-list button')[1].click()");await wait(()=>ev("!!document.querySelector('.fmj-exam-history-back')"));
 assert.deepEqual(await ev("[...document.querySelectorAll('.fmj-exam-score-stats strong')].map(e=>Number(e.textContent))"),[10,5,10]);
 assert.equal((await saved()).attemptId,end.attemptId);
 await click("← Back to exam history");assert.equal(await ev("document.activeElement.id"),"exam-history-heading");
 console.log("PASS timed auto-submit, cumulative history, historical review, and locked result across reload.");
 await click("Choose another exam");await click("Choose a new exam");await wait(()=>ev("!!document.querySelector('.fmj-exam-setup')"));
 await clickSelector(".fmj-exam-modes label:nth-of-type(2) input");await click("Start 2026 exam");await clickSelector(".fmj-exam-choices input[value=C]");const untimed=await saved();assert.equal(untimed.deadline,null);
 await ev("sessionStorage.setItem('qa-clock-offset','10000000')");await goto("/exams",".fmj-exam-resume");await click("Resume exam");assert.equal((await saved()).answers["amc8-2026-01"],"C");assert.equal((await saved()).submittedAt,null);
 console.log("PASS untimed resume after long time away.");
 // Each real year is independently selectable; actual question IDs match contest order.
 await click("Start over");await click("Discard and choose a new exam");
 await wait(()=>ev("!!document.querySelector('.fmj-exam-setup')"));
 for(const year of Array.from({length:28},(_,i)=>2026-i).filter(y=>y!==2021)){
  await ev(`(()=>{const select=document.querySelector('.fmj-exam-select select');select.value='${year}';select.dispatchEvent(new Event('change',{bubbles:true}));})()`);await pause(40);
  await click(`Start ${year} exam`);const a=await saved();assert.equal(a.year,year);assert.deepEqual(a.questionIds,Array.from({length:25},(_,i)=>`amc8-${year}-${String(i+1).padStart(2,"0")}`));
  await click("Start over");await click("Discard and choose a new exam");
  await wait(()=>ev("!!document.querySelector('.fmj-exam-setup')"));
 }
 assert.equal((await readHistory()).length,2);
 await goto("/exams",".fmj-exam-setup");assert.equal(await ev("document.querySelectorAll('.fmj-exam-history-list li').length"),2);
 await click("Clear history");await click("Cancel");assert.equal((await readHistory()).length,2);
 await click("Clear history");await click("Clear exam history");
 assert.equal(await ev(`localStorage.getItem('${historyKey}')`),null);
 assert.equal(await ev("localStorage.getItem('fmj-amc8-progress-v2')"),originalProgress);
 console.log("PASS all 27 exams start in actual contest order from selector; abandoned attempts excluded and clearing history preserves other progress.");
 // Existing quick practice still resumes and completes its own two-question session.
 await ev("localStorage.removeItem('fmj-amc8-quick-session-v1')");
 await goto("/practice?session=starter",".fmj-workspace");
 const quick=await wait(()=>ev("JSON.parse(localStorage.getItem('fmj-amc8-quick-session-v1'))"));
 const first=JSON.parse(await fs.readFile("dist/content/problems/"+quick.problemIds[0]+".json","utf8"));
 await clickSelector(`.fmj-answer-buttons button:nth-child(${"ABCDE".indexOf(first.answer)+1})`);
 await click("Check answer");assert.match(await ev("document.querySelector('.fmj-attempt-result').textContent"),/Correct/);
 await goto("/practice?session=starter",".fmj-workspace");assert.match(await ev("document.querySelector('.fmj-attempt-result').textContent"),/Correct/);
 await click("Next problem");await click("Skip and finish");await wait(()=>ev("!!document.querySelector('#set-finish-title')"));assert.match(await ev("document.querySelector('.fmj-set-score').textContent"),/1 of 2 solved/);
 assert.equal(await ev("localStorage.getItem('mathinking-mock-exam-v1')"),null);
 console.log("PASS existing quick practice answer, reload, next, skip and finish (separate storage).");
 await goto("/exams",".fmj-exam-setup");
 await click("Start 2026 exam");await ev("sessionStorage.setItem('qa-fail-storage','writes')");await goto("/exams",".fmj-exam-resume");
 await click("Start over");await click("Discard and choose a new exam");await wait(()=>ev("!!document.querySelector('.fmj-exam-setup')"));
 await click("Start 2026 exam");await wait(()=>ev("!!document.querySelector('.fmj-exam-question')"));assert.match(await ev("document.querySelector('.fmj-exam-warning').textContent"),/unavailable/);
 await ev("sessionStorage.removeItem('qa-fail-storage')");await goto("/exams",".fmj-exam-resume");
 await click("Start over");await click("Discard and choose a new exam");
 console.log("PASS explicit discard and in-memory restart with read-only storage.");
 await ev(`localStorage.setItem('${key}','{');`);await goto("/exams",".fmj-exam-setup");assert.match(await ev("document.querySelector('.fmj-exam-warning').textContent"),/could not be read/);
 await ev("sessionStorage.setItem('qa-fail-storage','yes')");await goto("/exams",".fmj-exam-setup");assert.match(await ev("document.querySelector('.fmj-exam-warning').textContent"),/unavailable/);await click("Start 2026 exam");await clickSelector(".fmj-exam-choices input[value=A]");assert(await ev("document.querySelector('.fmj-exam-choices input[value=A]').checked"));await click("Submit exam");await click("Submit and see score");assert(await ev("!!document.querySelector('.fmj-exam-results')"));
 assert.deepEqual(errors,[]);
 console.log("PASS corrupt and blocked storage with in-memory exam, no JS exceptions.");
}finally{ws?.close();chrome?.kill();server?.kill()}
