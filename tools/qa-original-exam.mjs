import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {spawn} from "node:child_process";
import {once} from "node:events";

// Only local generated builds: never generate fake attempts on production.
const base="http://127.0.0.1:4192";
const registry=JSON.parse(await fs.readFile(process.argv[2],"utf8")),paper=registry[0];
assert.equal(paper.problems.length,25);
const profile=await fs.mkdtemp(path.join(os.tmpdir(),"mathinking-exam-qa-"));
const pause=ms=>new Promise(r=>setTimeout(r,ms));
let server,chrome,ws;
async function wait(fn,label="condition"){for(let i=0;i<240;i++){try{const r=await fn();if(r)return r}catch{}await pause(100)}throw Error("Timed out: "+label)}
try{
 server=spawn(process.execPath,["tools/serve-static.mjs","--private-original"],{stdio:"ignore",env:{...process.env,PORT:"4192"}});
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
  Storage.prototype.getItem=function(k){if(k==='mathinking-original-exam-v1')throw Error('Test storage denied');return get.call(this,k)};
  Storage.prototype.setItem=function(k,v){if(k==='mathinking-original-exam-v1')throw Error('Test storage denied');return set.call(this,k,v)};
  Storage.prototype.removeItem=function(k){if(k==='mathinking-original-exam-v1')throw Error('Test storage denied');return remove.call(this,k)};
 } else if(sessionStorage.getItem('qa-fail-storage')==='writes'){
  Storage.prototype.setItem=function(k,v){if(k==='mathinking-original-exam-v1')throw Error('Test storage writes denied');return set.call(this,k,v)};
  Storage.prototype.removeItem=function(k){if(k==='mathinking-original-exam-v1')throw Error('Test storage writes denied');return remove.call(this,k)};
 }
 })()`});
 const key="mathinking-original-exam-v1";
 const saved=()=>ev(`JSON.parse(localStorage.getItem(${JSON.stringify(key)}))`);
 async function goto(route,selector){await send("Page.navigate",{url:base+route});await wait(()=>ev(`location.pathname===${JSON.stringify(route.split(/[?#]/)[0])}&&document.readyState!=="loading"&&!!document.querySelector(${JSON.stringify(selector)})`),route);await pause(130)}
 async function click(text){assert(await ev(`(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()===${JSON.stringify(text)}&&!b.disabled);if(!b)return false;b.click();return true})()`),text);await pause(90)}
 async function clickSelector(selector){assert(await ev(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});if(!e)return false;e.click();return true})()`),selector);await pause(70)}
 async function view(w,h){await send("Emulation.setDeviceMetricsOverride",{width:w,height:h,deviceScaleFactor:1,mobile:w<=768})}
 async function noOverflow(label){assert(await ev("document.documentElement.scrollWidth<=innerWidth+1"),label)}
 async function shot(name,selector){if(selector)await ev(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:"start"})`);await pause(150);const s=await send("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});await fs.writeFile(path.join(".private-original-seo-build",`original-exam-${name}.png`),Buffer.from(s.data,"base64"))}
 const route="/exams?original="+paper.id+"&version="+paper.version;
 await view(1440,950);await goto("/exams",".fmj-exam-setup");
 assert(await ev("!![...document.querySelectorAll('a')].find(a=>a.href.includes('original=browse'))"));
 await goto(route+"&mode=invalid",".fmj-original-exam");assert.match(await ev("document.querySelector('.fmj-original-exam').textContent"),/invalid options/);
 await goto(route+"&mode=timed",".fmj-original-exam .fmj-exam-setup");
 assert.equal(await saved(),null);assert.equal(await ev("!!document.querySelector('.fmj-exam-clock')"),false);await shot("chooser",".fmj-exam-setup");await view(390,844);await noOverflow("mobile chooser");await shot("mobile-chooser",".fmj-exam-setup");
 await click("Start original exam");await wait(()=>ev("!!document.querySelector('.fmj-exam-question')"),"start original");assert.equal((await saved()).paper.id,paper.id);
 assert.equal(await ev("!!document.querySelector('.fmj-exam-review')"),false);
 await clickSelector(".fmj-exam-choices input[value=A]");await click("⚑ Flag for review");
 await clickSelector(".fmj-exam-choices input[value=B]");
 assert.equal((await saved()).answers[paper.problems[0].id],"B");assert((await saved()).flagged.includes(paper.problems[0].id));
 await send("Page.reload");await wait(()=>ev("!!document.querySelector('.fmj-exam-resume')"),"original resume");await shot("resume",".fmj-exam-resume");
 await click("Resume exam");await wait(()=>ev("!!document.querySelector('.fmj-exam-question')"),"resumed");
 for(let i=0;i<25;i++){
  const p=paper.problems[i];await clickSelector(".fmj-exam-grid button:nth-child("+(i+1)+")");assert.equal((await saved()).activeIndex,i);
  assert.equal(await ev("document.querySelector('.fmj-exam-prompt').textContent"),p.statement);
  if(p.imageUrls?.length){await wait(()=>ev("[...document.querySelectorAll('.fmj-exam-diagrams img')].every(x=>x.complete&&x.naturalWidth>0)"),"diagram "+i);for(const w of [320,390,768,1440]){await view(w,w<500?844:960);await noOverflow("diagram "+w)}await shot("diagram-"+i,".fmj-exam-question")}
  if(i===24)continue;
  await clickSelector(".fmj-exam-choices input[value="+(i%3===0?p.choices.find(q=>q.label!==p.answer).label:p.answer)+"]");
 }
 await view(390,844);await click("Submit exam");await click("Submit and see score");
 await wait(()=>ev("!!document.querySelector('.fmj-exam-results')"),"result");
 const a=await saved();assert(a.submittedAt!==null);assert.equal(a.questionIds.length,25);
 const score=paper.problems.filter(p=>a.answers[p.id]===p.answer).length;
 assert.match(await ev("document.querySelector('.fmj-exam-score').textContent"),new RegExp("^"+score));
 assert.match(await ev("document.querySelector('.fmj-exam-results').textContent"),/Mathinking Original/);
 if(paper.lessonMatches&&paper.problems.some(p=>a.answers[p.id]!==p.answer&&paper.lessonMatches[p.id]?.length)){
  assert.match(await ev("document.querySelector('.fmj-exam-next').textContent"),/Reviewed Mathinking Original match/);
  assert(await ev("[...document.querySelectorAll('.fmj-exam-next-list a[href*=learn]')].every(a=>a.getAttribute('href').startsWith('/learn/'))"));
 }

 assert.equal(await ev("document.querySelectorAll('.fmj-exam-review-rows > li').length"),25);
 await shot("mobile-results",".fmj-exam-results");await view(1440,950);await shot("results",".fmj-exam-results");
 await clickSelector(".fmj-exam-review-rows li:first-child summary");assert(await ev("!!document.querySelector('.fmj-exam-review-body .fmj-solution-steps')"));assert(!await ev("!!document.querySelector('.fmj-exam-review-body a[href*=animated]')"));
 await shot("review",".fmj-exam-review-rows li:first-child");
 if(paper.visualExplanations&&Object.keys(paper.visualExplanations).length){
  const [pid,visual]=Object.entries(paper.visualExplanations)[0],index=paper.problems.findIndex(p=>p.id===pid)+1;
  const selector=".fmj-exam-review-rows > li:nth-child("+index+")";
  await clickSelector(selector+" summary");
  await clickSelector(selector+" .fmj-original-visual .fmj-review-watch");
  await wait(()=>ev("!!document.querySelector('.fmj-original-frame')&&document.querySelector('.fmj-original-frame').naturalWidth>0"),"visual first frame");
  for(let i=0;i<visual.frames.length;i++){
   assert.equal(await ev("document.querySelector('.fmj-original-frame').getAttribute('src')"),visual.frames[i].imageUrl);
   assert.equal(await ev("document.querySelector('.fmj-original-frame').alt"),visual.frames[i].alt);
   await wait(()=>ev("document.querySelector('.fmj-original-frame').complete&&document.querySelector('.fmj-original-frame').naturalWidth>0"),"frame rendered "+i);
   if(i===2)await shot("visual-explanation",selector+" .fmj-original-visual");
   if(i<visual.frames.length-1)await clickSelector(selector+" .fmj-original-visual .fmj-review-actions button:last-child");
  }
  await clickSelector(selector+" .fmj-original-visual .fmj-review-actions button:nth-child(2)");await wait(()=>ev("document.querySelector('.fmj-original-frame').getAttribute('src')==="+JSON.stringify(visual.frames[0].imageUrl)),"replay restarts");
  await pause(2400);assert.equal(await ev("document.querySelector('.fmj-original-frame').getAttribute('src')"),visual.frames[1].imageUrl);
  await clickSelector(selector+" .fmj-original-visual .fmj-review-actions button:nth-child(2)");await pause(2400);assert.equal(await ev("document.querySelector('.fmj-original-frame').getAttribute('src')"),visual.frames[1].imageUrl);
  console.log("PASS original visual frames, alt, step navigation, replay and pause.");
 }

 const link=await ev("document.querySelector('.fmj-study-exam-cta').getAttribute('href')");await goto(link,".fmj-study-evidence");
 assert.match(await ev("document.querySelector('.fmj-study-evidence').textContent"),/original practice/i);
 await click("Create my study plan");await wait(()=>ev("!!document.querySelector('.fmj-study-hero')"),"original adaptive plan");
 const study=await ev("JSON.parse(localStorage.getItem('mathinking-study-plan-v1'))");assert.equal(study.plan.evidence.source.kind,"original-exam");assert.equal(study.plan.evidence.source.paper.id,paper.id);await shot("adaptive",".fmj-study-hero");
 await goto(route+"&mode=timed",".fmj-exam-results");await click("Choose another exam");await click("Cancel");assert.equal((await saved()).attemptId,a.attemptId);
 await click("Choose another exam");await click("Choose a new exam");await wait(()=>ev("!!document.querySelector('.fmj-exam-setup')"),"original retake");await click("Start original exam");await wait(()=>ev("!!document.querySelector('.fmj-exam-question')"),"new attempt");await ev("sessionStorage.setItem('qa-clock-offset','2500000')");await send("Page.reload");await wait(()=>ev("!!document.querySelector('.fmj-exam-results')"),"expired reload");assert.equal((await saved()).reason,"timeout");
 assert.equal(await ev("JSON.parse(localStorage.getItem('mathinking-original-exam-history-v1')).attempts.length"),2);
 assert.equal(errors.length,0,errors.join("\n"));console.log("PASS actual original paper: archive chooser, invalid URL, explicit start, flags/edits, reload/resume, all 25 prompts/diagrams, mobile widths, exact score and review, original-source adaptive plan, cancel/retake, expiry and history.");
}finally{ws?.close();chrome?.kill();server?.kill();await fs.rm(profile,{recursive:true,force:true}).catch(()=>{})}
