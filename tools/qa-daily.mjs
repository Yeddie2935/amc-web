import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {spawn} from "node:child_process";
import {once} from "node:events";
import {createServer} from "vite";

// Only local generated builds: never generate fake attempts on production.
const base="http://127.0.0.1:"+(process.env.PORT??4173);
const profile=await fs.mkdtemp(path.join(os.tmpdir(),"mathinking-daily-qa-"));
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
 const fetchOrig=window.fetch.bind(window);
 window.fetch=(input,options)=>String(input)==='/api/daily-community'?Promise.resolve(new Response('{}',{status:503})):fetchOrig(input,options);
 const dateNow=Date.now.bind(Date);Date.now=()=>Number(sessionStorage.getItem('qa-daily-now'))||dateNow();
 const get=Storage.prototype.getItem,set=Storage.prototype.setItem,remove=Storage.prototype.removeItem;
 if(sessionStorage.getItem('qa-fail-storage')==='yes'){
  Storage.prototype.getItem=function(k){if(k==='mathinking-daily-challenge-v1')throw Error('Test storage denied');return get.call(this,k)};
  Storage.prototype.setItem=function(k,v){if(k==='mathinking-daily-challenge-v1')throw Error('Test storage denied');return set.call(this,k,v)};
  Storage.prototype.removeItem=function(k){if(k==='mathinking-daily-challenge-v1')throw Error('Test storage denied');return remove.call(this,k)};
 } else if(sessionStorage.getItem('qa-fail-storage')==='writes'){
  Storage.prototype.setItem=function(k,v){if(k==='mathinking-daily-challenge-v1')throw Error('Test storage writes denied');return set.call(this,k,v)};
  Storage.prototype.removeItem=function(k){if(k==='mathinking-daily-challenge-v1')throw Error('Test storage writes denied');return remove.call(this,k)};
 }
 })()`});
 const key="mathinking-daily-challenge-v1";
 const saved=()=>ev(`JSON.parse(localStorage.getItem(${JSON.stringify(key)}))`);
 async function goto(route,selector){await send("Page.navigate",{url:base+route});await wait(()=>ev(`location.pathname===${JSON.stringify(route.split(/[?#]/)[0])}&&document.readyState!=="loading"&&!!document.querySelector(${JSON.stringify(selector)})`),route);await pause(130)}
 async function click(text){assert(await ev(`(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()===${JSON.stringify(text)}&&!b.disabled);if(!b)return false;b.click();return true})()`),text);await pause(90)}
 async function clickSelector(selector){assert(await ev(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});if(!e)return false;e.click();return true})()`),selector);await pause(70)}
 async function view(w,h){await send("Emulation.setDeviceMetricsOverride",{width:w,height:h,deviceScaleFactor:1,mobile:w<=768})}
 async function noOverflow(label){assert(await ev("document.documentElement.scrollWidth<=innerWidth+1"),label)}
 async function shot(name,selector){if(selector)await ev(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:"start"})`);await pause(150);const s=await send("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});await fs.writeFile(path.join(".seo-build",`daily-${name}.png`),Buffer.from(s.data,"base64"))}
 const d=i=>new Date(Date.UTC(2026,11,26+i)).toISOString().slice(0,10);
 const vite=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
 let cycle;
 try{const {resolveChallenge}=await vite.ssrLoadModule("/src/lib/dailySchedule.ts");cycle=Array.from({length:10},(_,i)=>resolveChallenge(d(i)).ref.problemId);}finally{await vite.close()}
 const problem=async i=>JSON.parse(await fs.readFile("dist/content/problems/"+cycle[i]+".json","utf8"));
 const at=(i,h=17)=>Date.parse(d(i)+"T"+String(h).padStart(2,"0")+":00:00Z");
 const clock=async ms=>{await ev(`sessionStorage.setItem('qa-daily-now',${ms})`);await ev("window.dispatchEvent(new Event('focus'))");await pause(120)};
 const choose=c=>clickSelector(`.fmj-daily-choices input[value=${c}]`);
 const stats=()=>ev("[...document.querySelectorAll('.fmj-daily-stats strong')].map(e=>+e.textContent)");
 const streak=()=>ev("document.querySelector('.fmj-daily-streak strong').textContent");
 const state=async()=>{const value=await saved();return value?.records??{}};
 await view(1440,950);await goto("/","a.fmj-home-daily-cta");
 assert.equal(await ev("document.querySelector('.fmj-home-daily-cta').getAttribute('href')"),"/daily");
 await shot("home-cta",".fmj-home-daily-cta");
 for(const [w,h] of [[320,720],[390,844],[768,1024],[1440,950]]){await view(w,h);await noOverflow("home "+w)}
 await goto("/practice","a[href='/daily']");assert(await ev("!!document.querySelector('.fmj-daily-practice-link a[href=\"/daily\"]')"));
 await clock(at(0));await goto("/daily",".fmj-daily-choices");
 const p0=await problem(0);
 // Simulated elapsed time from a previously unfinished visit, retained after reload.
 await ev("localStorage.setItem('mathinking-daily-timing-v1:daily-v1:"+d(0)+":archive:"+cycle[0]+"','75400')");
 await goto("/daily",".fmj-daily-choices");
 assert.match(await ev("document.querySelector('.fmj-daily-timer').textContent"),/1:15|1:16/);
 assert.equal(await ev("document.querySelector('.fmj-daily-question').textContent"),p0.statement);
 assert.equal(await ev("document.querySelectorAll('.fmj-daily-choices input').length"),5);
 assert.equal(await ev("document.querySelectorAll('.fmj-daily-feedback,.fmj-daily-solution,.fmj-answer-line,.fmj-daily-review-links').length"),0);
 assert(await ev("document.querySelector('.fmj-daily-primary').disabled"));
 assert.deepEqual(await stats(),[0,0]);assert.equal(await streak(),"0 days");
 assert.equal(await ev("document.querySelector('link[rel=canonical]').href"),"https://www.mathinking.org/daily");
 await shot("desktop-question",".fmj-page-heading");
 for(const [w,h] of [[320,720],[390,844],[768,1024]]){await view(w,h);await noOverflow("question "+w);if(w===390)await shot("mobile-question",".fmj-daily-meta")}
 await view(1440,950);
 // Preserve other browser stores, including newly added exam history.
 const protectedKeys=["fmj-amc8-progress-v2","mathinking-mock-exam-v1","mathinking-mock-exam-history-v1","fmj-amc8-lesson-progress-v1:G4","fmj-amc8-quick-session-v1"];
 const before=await ev(`(()=>{const keys=${JSON.stringify(protectedKeys)};keys.forEach((k,i)=>localStorage.setItem(k,"qa-seed-"+i));return keys.map(k=>localStorage.getItem(k))})()`);
 await ev("document.querySelector('.fmj-daily-choices input[value=A]').focus()");
 await send("Input.dispatchKeyEvent",{type:"rawKeyDown",key:" ",code:"Space",windowsVirtualKeyCode:32});await send("Input.dispatchKeyEvent",{type:"keyUp",key:" ",code:"Space",windowsVirtualKeyCode:32});await pause(130);
 assert(await ev("document.querySelector('.fmj-daily-choices input[value=A]').checked"));
 await choose(p0.answer);await ev("document.querySelector('.fmj-daily-primary').click();document.querySelector('.fmj-daily-primary')?.click()");
 await wait(()=>ev("!!document.querySelector('.fmj-daily-feedback')"),"correct");
 assert.match(await ev("document.querySelector('.fmj-daily-feedback h2').textContent"),/Correct/);
 assert.equal((await state())[d(0)].choice,p0.answer);assert.equal(await streak(),"1 day");assert.deepEqual(await stats(),[1,1]);
 assert(await ev("[...document.querySelectorAll('.fmj-daily-choices input')].every(e=>e.disabled)"));
 await clickSelector(".fmj-daily-solution summary");assert(await ev("document.querySelector('.fmj-daily-solution details').open"));
 assert.equal(await ev("getComputedStyle(document.querySelector('.fmj-daily-solution .fmj-solution-steps code')).color"),"rgb(23, 32, 51)","Expanded worked equation must have readable dark text on the light surface");
 await shot("desktop-result",".fmj-daily-feedback");await view(390,844);await noOverflow("mobile result");await shot("mobile-result",".fmj-daily-feedback");
 await ev("Object.defineProperty(navigator,'share',{configurable:true,value:undefined});Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw Error()}}})");
 await click("Share result");await wait(()=>ev("!!document.querySelector('.fmj-daily-share textarea')"),"manual share");
 const share=await ev("document.querySelector('.fmj-daily-share textarea').value");
 const elapsed=await ev("document.querySelector('.fmj-daily-time-result strong').textContent");
 assert.equal(share,`Mathinking Daily Challenge #1\n${d(0)}\nSolved ✓\nTime: ${elapsed}\nStreak: 1 day\nCan you solve it too?\nhttps://www.mathinking.org/daily?date=${d(0)}`);
 assert.equal(await ev("document.querySelector('.fmj-daily-share-preview').textContent"),share);
 assert(await ev("document.activeElement===document.querySelector('.fmj-daily-share textarea')&&document.activeElement.selectionStart===0&&document.activeElement.selectionEnd===document.activeElement.value.length"));
 assert((await state())[d(0)].elapsedMs>=75400);
 assert(!share.includes(p0.statement));assert(!share.includes("Correct answer"));assert(!share.includes("communityToken"));
 await ev("Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>window.__qaCopied=text}})");
 await click("Copy text");assert.equal(await ev("window.__qaCopied"),share);assert.match(await ev("document.querySelector('.fmj-daily-share [role=status]').textContent"),/copied/);
 // Real native-share call via a test stub; no device or network share.
 await ev("Object.defineProperty(navigator,'share',{configurable:true,value:async data=>window.__qaShared=data.text})");await click("Share result");assert.equal(await ev("window.__qaShared"),share);
 await ev("window.__qaCopied=null;Object.defineProperty(navigator,'share',{configurable:true,value:async()=>{throw new DOMException('cancelled','AbortError')}})");
 await click("Share result");assert.equal(await ev("window.__qaCopied"),null);assert.match(await ev("document.querySelector('.fmj-daily-share [role=status]').textContent"),/cancelled/);
 await click("Copy text");
 for(const [w,h] of [[320,720],[390,844],[768,1024],[1440,950]]){await view(w,h);await noOverflow("share result "+w);if(w===390)await shot("mobile-share",".fmj-daily-share");}

 await goto("/daily",".fmj-daily-feedback");assert.equal(await streak(),"1 day");
 assert.deepEqual(await ev(`[${protectedKeys.map(k=>`localStorage.getItem(${JSON.stringify(k)})`).join(",")}]`),before);
 // Actual review links reach the old published page and animation.
 const review=await ev("document.querySelector('.fmj-daily-review-links a[href*=written-solution]').getAttribute('href')");
 const animation=await ev("document.querySelector('.fmj-daily-review-links a[href*=animated-explanation]').getAttribute('href')");
 await goto(review,"#written-solution");await wait(()=>ev("document.querySelector('#written-solution').open"),"written opens");
 await goto(animation,"#animated-explanation");await wait(()=>ev("!!document.querySelector('.fmj-fixed-stage')"),"animation opens");
 // Clock in two unrelated browser timezones, same Eastern challenge.
 await clock(at(1));await send("Emulation.setTimezoneOverride",{timezoneId:"Asia/Tokyo"});await goto("/daily",".fmj-daily-choices");
 assert.equal(await ev("document.querySelector('.fmj-daily-question').textContent"),(await problem(1)).statement);assert.equal(await streak(),"1 day");
 await send("Emulation.setTimezoneOverride",{timezoneId:"America/Los_Angeles"});await goto("/daily",".fmj-daily-choices");assert.equal(await ev("document.querySelector('.fmj-daily-question').textContent"),(await problem(1)).statement);
 const wrong=(await problem(1)).answer==="A"?"B":"A";
 await choose(wrong);await click("Check answer");assert.match(await ev("document.querySelector('.fmj-daily-feedback h2').textContent"),/Not quite/);assert.equal(await streak(),"2 days");assert.deepEqual(await stats(),[2,1]);
 const attemptedShare=await ev("document.querySelector('.fmj-daily-share-preview').textContent");
 assert.match(attemptedShare,/Challenge #2/);assert.match(attemptedShare,/Attempted/);assert.match(attemptedShare,/Streak: 2 days/);assert(!attemptedShare.includes("Correct answer"));
 // Miss one day, archive practice never repairs it. Select past date via recent list.
 await clock(at(3));await goto("/daily",".fmj-daily-choices");assert.equal(await streak(),"0 days");
 await choose("E");await clickSelector(".fmj-daily-archive button:nth-child(2)");
 assert.equal(await ev("location.search"),"?date="+d(2));assert.equal(await ev("document.querySelector('meta[name=robots]').content"),"noindex, follow");
 assert.equal(await ev("document.querySelector('.fmj-daily-question').textContent"),(await problem(2)).statement);
 assert.equal(await ev("document.querySelectorAll('.fmj-daily-choices input:checked').length"),0);
 await choose((await problem(2)).answer);await click("Check answer");assert.equal(await streak(),"0 days");assert.deepEqual(await stats(),[3,2]);
 const archiveShare=await ev("document.querySelector('.fmj-daily-share-preview').textContent");assert.match(archiveShare,/Challenge #3/);assert(!archiveShare.includes("Streak:"));assert(archiveShare.endsWith("?date="+d(2)));
 await ev("history.back()");await wait(()=>ev("!location.search&&document.querySelector('.fmj-daily-choices input[value=E]').checked"),"back preserves choice");
 assert.equal(await ev("document.querySelector('meta[name=robots]').content"),"index, follow");
 await clickSelector(".fmj-daily-archive button:nth-child(2)");await goto("/daily?date="+d(2),".fmj-daily-feedback");assert.match(await ev("document.querySelector('.fmj-daily-feedback p').textContent"),/Archive practice only/);
 await view(390,844);await shot("mobile-archive",".fmj-daily-sidebar");await view(1440,950);await shot("desktop-archive",".fmj-daily-layout");
 for(const bad of ["bad",d(4),"2026-12-25","2027-02-29"]){await goto("/daily?date="+bad,".fmj-daily-back");assert.match(await ev("document.querySelector('.fmj-daily-panel h2').textContent"),/unavailable/);await click("View today's challenge");assert.equal(await ev("location.search"),"")}
 // Opening an old shared URL with no prior local record must show the original
 // question, not today's question or any answer/solution. Restore state later.
 const savedHistory=await ev("localStorage.getItem('"+key+"')");
 await ev("localStorage.removeItem('"+key+"')");
 await goto("/daily?date="+d(0),".fmj-daily-choices");
 assert.equal(await ev("document.querySelector('.fmj-daily-question').textContent"),p0.statement);
 assert(await ev("!document.querySelector('.fmj-daily-feedback,.fmj-daily-solution,.fmj-daily-share-preview')"));
 await ev("localStorage.setItem('"+key+"',"+JSON.stringify(savedHistory)+")");
 await goto("/daily?date="+d(0),".fmj-daily-feedback");
 assert.match(await ev("document.querySelector('.fmj-daily-share-preview').textContent"),/Streak: 1 day/,"Historical streak is not today's streak");
 await goto("/daily",".fmj-daily-choices");
 // A second same-origin browsing context creates a real storage event.
 const day3=await problem(3),record={date:d(3),challengeId:`daily-v1:${d(3)}:archive:${cycle[3]}`,choice:day3.answer,submittedAt:at(3)};
 await ev(`(()=>{const f=document.createElement("iframe");f.src="/404";f.style.display="none";document.body.append(f);f.onload=()=>{const h=JSON.parse(f.contentWindow.localStorage.getItem("${key}"));h.records[${JSON.stringify(d(3))}]=${JSON.stringify(record)};f.contentWindow.localStorage.setItem("${key}",JSON.stringify(h));};})()`);
 await wait(()=>ev("!!document.querySelector('.fmj-daily-feedback')"),"storage event");assert.equal(await streak(),"1 day");assert.deepEqual(await stats(),[4,3]);
 // Open an unfinished day across midnight. Do not silently replace the question.
 await clock(Date.parse(d(5)+"T04:59:59.900Z"));await goto("/daily",".fmj-daily-choices");assert.equal(await ev("document.querySelector('.fmj-daily-question').textContent"),(await problem(4)).statement);
 await choose("A");await ev(`sessionStorage.setItem('qa-daily-now',${Date.parse(d(5)+"T05:00:00.000Z")})`);
 await wait(()=>ev("[...document.querySelectorAll('.fmj-daily-notice')].some(e=>e.textContent.includes('A new challenge'))"),"midnight timer");
 assert.equal(await ev("document.querySelector('.fmj-daily-question').textContent"),(await problem(4)).statement);assert(await ev("document.querySelector('.fmj-daily-choices input[value=A]').checked"));
 await click("Check answer");assert.match(await ev("document.querySelector('.fmj-daily-feedback p').textContent"),/Archive practice only/);await click("View today's challenge");
 await wait(()=>ev("!!document.querySelector('.fmj-daily-diagrams img')"),"diagram");
 await wait(()=>ev("[...document.querySelectorAll('.fmj-daily-diagrams img')].every(i=>i.complete&&i.naturalWidth>0&&i.alt.length>10)"),"diagram asset and alt");
 for(const [w,h] of [[320,720],[390,844],[768,1024],[1440,950]]){await view(w,h);await noOverflow("diagram "+w);if(w===390)await shot("mobile-diagram",".fmj-daily-question")}
 // Corruption preserves valid records; denied reads/writes remain playable.
 await ev(`(()=>{const h=JSON.parse(localStorage.getItem("${key}"));h.records["invalid"]={choice:"F"};localStorage.setItem("${key}",JSON.stringify(h));})()`);
 await goto("/daily",".fmj-daily-choices");assert.match(await ev("document.querySelector('.fmj-daily-notice').textContent"),/incompatible/);
 await ev("sessionStorage.setItem('qa-fail-storage','writes')");await goto("/daily",".fmj-daily-choices");await choose("A");await click("Check answer");assert.match(await ev("document.querySelector('.fmj-daily-notice').textContent"),/could not be saved/);
 await ev("sessionStorage.setItem('qa-fail-storage','yes')");await goto("/daily",".fmj-daily-choices");assert.match(await ev("document.querySelector('.fmj-daily-notice').textContent"),/cannot be read/);await choose("B");await click("Check answer");assert.match(await ev("document.querySelector('.fmj-daily-feedback h2').textContent"),/Not quite|Correct/);
 assert.equal(errors.length,0,errors.join("\n"));
 console.log("Daily browser QA passed: desktop 320/390/768, choices/keyboard, no spoilers, score lock, local storage isolation, share fallbacks, real review links, archive/history/canonical, wrong/correct streaks, missed-day, cross-document storage event, timezone, midnight timer, diagram, corrupt/blocked/read-only storage.");
}finally{ws?.close();chrome?.kill();server?.kill();await fs.rm(profile,{recursive:true,force:true}).catch(()=>{})}
