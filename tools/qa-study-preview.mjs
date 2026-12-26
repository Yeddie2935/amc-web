import assert from "node:assert/strict";import fs from "node:fs/promises";import{spawn}from"node:child_process";import{once}from"node:events";import{pathToFileURL}from"node:url";
const profile=await fs.mkdtemp("/tmp/study-preview-");let chrome,ws;const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function wait(fn,label){for(let i=0;i<240;i++){try{const r=await fn();if(r)return r}catch{}await pause(100)}throw Error("Timed out "+label)}
try{
 chrome=spawn(process.env.CHROME_PATH??"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",["--headless=new","--remote-debugging-port=0","--user-data-dir="+profile,"about:blank"],{stdio:"ignore"});
 const port=await wait(async()=>(await fs.readFile(profile+"/DevToolsActivePort","utf8")).split("\n")[0],"chrome");const target=await(await fetch("http://127.0.0.1:"+port+"/json/new?about:blank",{method:"PUT"})).json();
 ws=new WebSocket(target.webSocketDebuggerUrl);await once(ws,"open");let id=0,errors=[],requests=[];const pending=new Map();
 ws.addEventListener("message",e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result)}if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.exception?.description??m.params.exceptionDetails.text);if(m.method==="Network.requestWillBeSent")requests.push(m.params.request.url)});
 const send=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}))});
 const ev=async expression=>{const r=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text);return r.result.value};
 async function click(text){assert(await ev(`(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()===${JSON.stringify(text)}&&!b.disabled);if(!b)return false;b.click();return true})()`),text);await pause(90)}
 async function clickSelector(selector){assert(await ev(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});if(!e)return false;e.click();return true})()`),selector);await pause(100)}
 const state=()=>ev("JSON.parse(localStorage.getItem('mathinking-study-plan-v1'))");
 async function scenario(value){await ev(`(()=>{const s=[...document.querySelectorAll('select')].find(x=>[...x.options].some(o=>o.textContent.includes('New student')));s.value=${JSON.stringify(value)};s.dispatchEvent(new Event('change',{bubbles:true}))})()`);await pause(150)}
 await send("Page.enable");await send("Runtime.enable");await send("Network.enable");await send("Network.setBlockedURLs",{urls:["http://*","https://*"]});
 const url=pathToFileURL(process.argv[2]??"../Mathinking-Adaptive-Study-Plan-Working-Preview.html").href;await send("Page.navigate",{url});
 await wait(()=>ev("!!document.querySelector('.fmj-study-result-summary')"),"sample diagnostic results");assert.match(await ev("document.querySelector('.fmj-study-result-summary').textContent"),/Speed practice signal/);await send("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:1,mobile:true});assert(await ev("document.documentElement.scrollWidth<=innerWidth+1"));await ev("document.querySelector('.fmj-study-timing-table').scrollIntoView({block:'start'})");const screenshot=await send("Page.captureScreenshot",{format:"png"});await fs.writeFile("../Mathinking-Diagnostic-Timing-Results.png",Buffer.from(screenshot.data,"base64"));await click("See recommendations");await wait(()=>ev("!!document.querySelector('.fmj-study-focus')"),"timing recommendations");assert.match(await ev("document.querySelector('.fmj-study-focus article:first-child').textContent"),/incorrect/);assert.match(await ev("document.querySelector('.fmj-study-focus article:nth-child(2)').textContent"),/Speed practice/);await ev("document.querySelector('.fmj-study-focus').scrollIntoView({block:'start'})");const recommendation=await send("Page.captureScreenshot",{format:"png"});await fs.writeFile("../Mathinking-Diagnostic-Timing-Recommendations.png",Buffer.from(recommendation.data,"base64"));await scenario("new");await wait(()=>ev("!!document.querySelector('.fmj-study-builder')"),"new student");assert.equal(await ev("Object.keys(window.__STUDY_DIAGRAMS__).length"),250);
 await ev("document.querySelectorAll('input[name=study-source]')[1].click()");await click("Start diagnostic");await wait(()=>ev("!!document.querySelector('.fmj-study-choices')"),"diagnostic");
 await clickSelector(".fmj-study-choices input[value=A]");await click("Record answer");await click("Next question →");assert.equal((await state()).diagnostic.cursor,1);
 await send("Page.reload");await wait(()=>ev("!!document.querySelector('.fmj-study-choices')"),"diagnostic resume");assert.equal((await state()).diagnostic.cursor,1);
 await scenario("exam");await wait(()=>ev("!!document.querySelector('.fmj-study-builder')&&!!document.querySelector('.fmj-study-evidence')"),"example evidence");assert.match(await ev("document.querySelector('.fmj-study-evidence').textContent"),/2025 AMC 8/);
 await click("Create my study plan");await wait(()=>ev("!!document.querySelector('.fmj-study-hero')"),"plan created");const plan=(await state()).plan;assert.equal(plan.evidence.source.id,"preview-example-2025");
 const lesson=plan.tasks.find(t=>t.kind==="lesson");assert(lesson);
 await clickSelector(`.fmj-study-timeline>li:nth-child(${plan.tasks.indexOf(lesson)+1}) a.fmj-study-primary`);
 await wait(()=>ev("!!document.querySelector('.fmj-lesson-renderer [aria-current=step]')"),"real offline lesson");
 // Selected lesson's first beat is a noninteractive introduction; if gated,
 // simply verify the matching actual lesson and use its existing return link.
 assert.equal(await ev("document.querySelector('.fmj-lesson-heading h2').id"),lesson.lessonId+"-title");
 const advanced=await ev("(()=>{const b=document.querySelector('.fmj-lesson-renderer [aria-current=step] .fmj-lesson-advance button:not(:disabled)');if(!b)return false;b.click();return true})()");
 if(advanced)await wait(()=>ev(`JSON.parse(localStorage.getItem("fmj-amc8-lesson-progress-v1:${lesson.lessonId}"))?.length===1`),"lesson beat stored");
 await clickSelector('a[href="/dashboard#study-plan"]');await wait(()=>ev("!!document.querySelector('.fmj-study-hero')"),"lesson return");
 const task=plan.tasks.find(t=>t.kind==="practice");assert(task);
 await clickSelector(`.fmj-study-timeline>li:nth-child(${plan.tasks.indexOf(task)+1}) button.fmj-study-primary`);
 await wait(()=>ev("!!document.querySelector('.fmj-study-choices')"),"real practice");
 const problem=JSON.parse(await fs.readFile("dist/content/problems/"+task.exercises[0].id+".json","utf8"));
 assert.equal(await ev("document.querySelector('.fmj-study-prompt').textContent"),problem.statement);
 if(problem.imageUrls?.length){await wait(()=>ev("document.querySelector('.fmj-study-diagrams img')?.naturalWidth>0"),"embedded diagram");assert(await ev("document.querySelector('.fmj-study-diagrams img').src.startsWith('data:image/')"))}
 await clickSelector(`.fmj-study-choices input[value=${problem.answer}]`);await click("Check answer");await wait(()=>ev("!!document.querySelector('.fmj-study-feedback')"),"real feedback");
 await send("Page.reload");await wait(()=>ev("!!document.querySelector('.fmj-study-feedback')"),"practice feedback restored");
 assert.equal((await state()).plan.tasks.find(t=>t.id===task.id).run.items[problem.id].state,"answered");
 await click("← Back to study plan");await wait(()=>ev("!!document.querySelector('.fmj-study-hero')"),"back to plan");
 const follow=plan.tasks.find(t=>t.kind==="exam");await clickSelector(`.fmj-study-timeline>li:nth-child(${plan.tasks.indexOf(follow)+1}) a.fmj-study-primary`);await wait(()=>ev("!!document.querySelector('.fmj-exam-setup')"),"offline followup setup");
 assert.equal(Number(await ev("document.querySelector('.fmj-exam-select select').value")),follow.year);await click(`Start ${follow.year} exam`);await wait(()=>ev("!!document.querySelector('.fmj-exam-question')"),"offline exam");
 assert((await state()).plan.tasks.find(t=>t.id===follow.id).attemptId);await clickSelector(".fmj-exam-choices input[value=A]");await click("Submit exam");await click("Submit and see score");await wait(()=>ev("!!document.querySelector('.fmj-exam-results')"),"offline exam result");
 await clickSelector('a[href="/dashboard#study-plan"]');await wait(async()=> (await state()).plan.tasks.find(t=>t.id===follow.id).result!==null,"exact linked result");
 await scenario("new");await wait(()=>ev("!!document.querySelector('.fmj-study-builder')"),"scenario separate");assert.equal((await state()).diagnostic.cursor,1);assert.equal((await state()).plan,null);
 assert.deepEqual(errors,[]);assert(!requests.some(x=>x.startsWith("https://")||x.startsWith("http://")),requests.filter(x=>x.startsWith("http")).join("\n"));
 console.log("Offline actual-component preview passed: diagnostic state survives reload and scenario change; synthetic exam grounded in real questions creates plan; mapped lesson starts and returns; real practice/feedback reload; linked follow-up exam submits and updates plan; separate local stores; 250 embedded diagrams, zero HTTP requests or JS exceptions.");
}finally{ws?.close();chrome?.kill();await fs.rm(profile,{recursive:true,force:true}).catch(()=>{})}
