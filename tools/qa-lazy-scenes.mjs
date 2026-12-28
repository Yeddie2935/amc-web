import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {spawn} from "node:child_process";
import {once} from "node:events";

const base=process.env.SEO_QA_BASE_URL??"http://127.0.0.1:4294";
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function wait(fn,label,timeout=20000) {
  const start=Date.now();
  while(Date.now()-start<timeout) { try{if(await fn())return;}catch{}await pause(50); }
  throw Error(`Timed out: ${label}`);
}
const profile=await fs.mkdtemp(path.join(os.tmpdir(),"mathinking-scene-qa-"));
const chrome=spawn(process.env.CHROME_PATH??"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",[
  "--headless=new","--disable-gpu","--disable-background-networking","--disable-extensions","--no-first-run",
  "--remote-debugging-port=0",`--user-data-dir=${profile}`,"about:blank",
],{stdio:"ignore"});
let ws;
try {
  let port;
  await wait(async()=>{port=(await fs.readFile(path.join(profile,"DevToolsActivePort"),"utf8")).split("\n")[0];return !!port;},"Chrome");
  const target=await(await fetch(`http://127.0.0.1:${port}/json/new?about:blank`,{method:"PUT"})).json();
  ws=new WebSocket(target.webSocketDebuggerUrl);await once(ws,"open");
  let sequence=0, requests=[], errors=[], delays=0;
  const pending=new Map();
  function send(method,params={}) {
    const id=++sequence;ws.send(JSON.stringify({id,method,params}));
    return new Promise((resolve,reject)=>pending.set(id,{resolve,reject}));
  }
  ws.addEventListener("message",event=>{
    const m=JSON.parse(event.data);
    if(m.id) {const p=pending.get(m.id);pending.delete(m.id);if(m.error)p?.reject(Error(m.error.message));else p?.resolve(m.result);}
    if(m.method==="Network.requestWillBeSent")requests.push(m.params.request.url);
    if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.exception?.description??m.params.exceptionDetails.text);
    if(m.method==="Fetch.requestPaused"){
      delays++;
      // Wait longer than the normal 3.2 second autoplay interval; loading
      // must not consume the first visible visual frame.
      setTimeout(()=>send("Fetch.continueRequest",{requestId:m.params.requestId}).catch(()=>{}),4500);
    }
  });
  async function evaluate(expression) {
    const r=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});
    if(r.exceptionDetails)throw Error(r.exceptionDetails.text);
    return r.result.value;
  }
  async function go(route,ready) {
    requests=[];errors=[];
    await send("Page.navigate",{url:base+route});
    await wait(()=>evaluate(`location.pathname===${JSON.stringify(route)} && Boolean(${ready})`),route);
    await pause(250);
  }
  await Promise.all([send("Runtime.enable"),send("Page.enable"),send("Network.enable"),send("Network.setCacheDisabled",{cacheDisabled:true})]);
  const sceneRequests=()=>requests.filter(u=>/\/assets\/[^/]+Scene-[\w-]+\.js/.test(u));
  const stageRequests=()=>requests.filter(u=>/\/assets\/ProblemAnimationStage-[\w-]+\.js/.test(u));
  for(const route of ["/","/learn","/learn/C5"]) {
    await go(route,route==="/learn/C5"?"document.querySelector('[aria-current=step]')":"document.querySelector('h1')");
    assert.equal(sceneRequests().length,0,`${route} eagerly downloaded scene`);
    assert.equal(stageRequests().length,0,`${route} eagerly downloaded stage`);
    assert(!requests.some(u=>/\/assets\/similarProblems-/.test(u)),`${route} eagerly downloaded problem bank`);
    assert.deepEqual(errors,[]);
  }
  await go("/problems/amc8-2026-01","document.querySelector('input[type=radio]')");
  assert.equal(stageRequests().length,0);assert.equal(sceneRequests().length,0);
  await send("Fetch.enable",{patterns:[{urlPattern:"*/assets/GroupedSumScene-*.js"}]});
  assert(await evaluate(`(()=>{const b=[...document.querySelectorAll('button')].find(b=>!b.disabled&&/^(Play|Watch|Open) animated explanation$/i.test(b.textContent.trim()));if(!b)return false;b.click();return true})()`),"animation open control");
  await wait(()=>delays===1,"selected scene request");
  await pause(3300);
  assert.equal(await evaluate("Boolean(document.querySelector('.fmj-fixed-stage'))"),false,"Scene appeared before selected module loaded");
  await wait(()=>evaluate("Boolean(document.querySelector('.fmj-fixed-stage'))"),"selected scene loaded");
  assert.equal(await evaluate("document.querySelector('.fmj-fixed-stage').dataset.step"),"0","Delayed scene skipped the first frame");
  assert.equal(sceneRequests().length,1,"Downloaded unrelated custom scenes");
  assert.match(sceneRequests()[0],/GroupedSumScene/);
  assert.deepEqual(errors,[]);
  await send("Fetch.disable");
  await send("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:1,mobile:true});
  // A real lesson opens with a problem, but its visual belongs to the answer
  // resolution; the selected scene remains unloaded until it is answered.
  await go("/learn/G4","document.querySelector('.fmj-lesson-problem-answer')");
  assert.equal(stageRequests().length,0,"Lesson loads visual before answer");
  assert.equal(sceneRequests().length,0);
  assert(await evaluate(`(()=>{const b=[...document.querySelectorAll('.fmj-lesson-problem-answer button')].find(b=>b.textContent.trim()==='A');if(!b)return false;b.click();return true})()`));
  await send("Network.setBlockedURLs",{urls:["*/assets/ShadedLSquareScene-*.js"]});
  assert(await evaluate(`(()=>{const b=[...document.querySelectorAll('.fmj-lesson-problem-answer button')].find(b=>b.textContent.trim()==='Check answer');if(!b||b.disabled)return false;b.click();return true})()`));
  await wait(()=>evaluate("document.querySelector('[role=alert]')?.textContent.includes('Could not load this visual')"),"failed lesson animation fallback");
  assert(await evaluate("document.body.innerText.includes('Subtract')||document.body.innerText.includes('subtract')"),"Written lesson explanation missing after failed visual");
  assert(await evaluate("document.documentElement.scrollWidth <= innerWidth+1"),"Mobile overflow after failed visual");
  await send("Network.setBlockedURLs",{urls:[]});
  // Reloading should recover the requested visual without discarding other
  // lesson content. The regular lesson QA verifies progress independently.
  await go("/learn/G4","document.querySelector('.fmj-lesson-problem-answer')");
  const check=await evaluate(`(()=>{const b=[...document.querySelectorAll('.fmj-lesson-problem-answer button')].find(b=>b.textContent.trim()==='A');if(!b||b.disabled)return false;b.click();return true})()`);
  if(check) await evaluate(`[...document.querySelectorAll('.fmj-lesson-problem-answer button')].find(b=>b.textContent.trim()==='Check answer')?.click()`);
  await wait(()=>evaluate("Boolean(document.querySelector('.fmj-fixed-stage'))"),"lesson visual recovered");
  assert(sceneRequests().some(u=>/ShadedLSquareScene/.test(u)), "Expected lesson scene not requested");
  assert.deepEqual(errors,[]);
  console.log("PASS lazy network boundaries, selected-scene-only load, >4s delayed scene stays on first step, mobile lesson failure fallback and reload recovery.");
} finally {
  ws?.close();chrome.kill("SIGTERM");
  setTimeout(()=>chrome.kill("SIGKILL"),1000).unref();
}
