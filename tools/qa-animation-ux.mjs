import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { once } from "node:events";
const port=Number(process.env.PORT??4291);
const base=`http://127.0.0.1:${port}`;
const profile=await fs.mkdtemp(path.join(os.tmpdir(),"animation-ux-"));
const pause=ms=>new Promise(r=>setTimeout(r,ms));
let server,chrome,ws;
async function wait(fn,label,timeout=20000){const start=Date.now();while(Date.now()-start<timeout){try{if(await fn())return;}catch{}await pause(80)}throw Error("Timed out: "+label)}
try {
  server=spawn(process.execPath,["tools/serve-static.mjs"],{env:{...process.env,PORT:String(port)},stdio:"ignore"});
  await wait(async()=> (await fetch(base)).ok,"local server");
  chrome=spawn(process.env.CHROME_PATH??"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",["--headless=new","--disable-gpu","--remote-debugging-port=0","--user-data-dir="+profile,"about:blank"],{stdio:"ignore"});
  let cdp;await wait(async()=>{cdp=(await fs.readFile(profile+"/DevToolsActivePort","utf8")).split("\n")[0];return cdp},"Chrome");
  const target=await(await fetch(`http://127.0.0.1:${cdp}/json/new?about:blank`,{method:"PUT"})).json();
  ws=new WebSocket(target.webSocketDebuggerUrl);await once(ws,"open");
  let n=0,errors=[],requests=[];const pending=new Map();
  ws.addEventListener("message",e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result)}if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.exception?.description??m.params.exceptionDetails.text);if(m.method==="Network.requestWillBeSent")requests.push(m.params.request.url)});
  const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}))});
  const ev=async expression=>{const r=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text);return r.result.value};
  await send("Page.enable");await send("Runtime.enable");await send("Network.enable");await send("Network.setBlockedURLs",{urls:["*/_vercel/insights/*","*vercel-insights.com/*","*/_vercel/speed-insights/*","*/api/daily-community*"]});
  const click=async selector=>{assert(await ev(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});if(!e||e.disabled)return false;e.click();return true})()`),selector);await pause(120)};
  const goto=async(route,selector)=>{requests=[];await send("Page.navigate",{url:base+route});await wait(()=>ev(`location.pathname===${JSON.stringify(route.split(/[?#]/)[0])}&&document.readyState!=="loading"&&!!document.querySelector(${JSON.stringify(selector)})`),route);await pause(120)};
  const view=(width,height)=>send("Emulation.setDeviceMetricsOverride",{width,height,deviceScaleFactor:1,mobile:width<=768});
  const noOverflow=async label=>assert(await ev("document.documentElement.scrollWidth<=innerWidth+1"),label+": "+await ev("document.documentElement.scrollWidth+' vs '+innerWidth"));
  const loaded=()=>wait(()=>ev("!!document.querySelector('.fmj-fixed-stage')"),"lazy animated player");
  await view(390,844);
  const route="/problems/amc8-2026-12";
  await goto(route,".fmj-review-watch");
  assert.equal(await ev("document.querySelector('.fmj-review-watch').getAttribute('aria-expanded')"),"false");
  assert.equal(await ev("getComputedStyle(document.querySelector('.fmj-review-watch'),'::before').content"),"none","duplicate animation icon");
  assert(await ev("!document.querySelector('.fmj-fixed-animation')&&!document.querySelector('#written-solution').open"));
  assert(!requests.some(x=>/AnimationRenderer|ProblemAnimationStage/.test(x)),"closed explanation downloaded animation");
  await click(".fmj-problem-watch-link");await loaded();assert.equal(await ev("location.hash"),"#animated-explanation");
  assert(await ev("document.querySelector('#animated-explanation').getBoundingClientRect().top>=0&&document.querySelector('#animated-explanation').getBoundingClientRect().top<innerHeight/2"),"animation hash visible");
  assert(await ev("!document.querySelector('#written-solution').open"));
  await click(".fmj-animation-controls button:nth-child(2)"); // explicit pause immediately
  assert.equal(await ev("document.querySelector('.fmj-animation-controls button:nth-child(2)').textContent"),"Play");
  await click(".fmj-animation-controls button:nth-child(3)");
  assert.equal(await ev("+document.querySelector('.fmj-fixed-stage').dataset.step"),1);
  assert.equal(await ev("document.querySelector('.fmj-animation-dots button[aria-current=step]').textContent"),"2");
  await click(".fmj-animation-controls button:nth-child(1)");
  assert.equal(await ev("+document.querySelector('.fmj-fixed-stage').dataset.step"),0);
  await click(".fmj-animation-controls button:nth-child(2)");
  // Simulate the visibility event without changing global browser focus.
  await ev("Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'))");
  await pause(3400);
  assert.equal(await ev("+document.querySelector('.fmj-fixed-stage').dataset.step"),0,"hidden tab advanced animation");
  assert.equal(await ev("document.querySelector('.fmj-animation-controls button:nth-child(2)').textContent"),"Play");
  await ev("delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))");
  await click(".fmj-animation-dots button:last-child");assert(await ev("document.querySelector('.fmj-animation-controls button:last-child').disabled"));
  await click(".fmj-animation-controls button:nth-child(2)");assert.equal(await ev("+document.querySelector('.fmj-fixed-stage').dataset.step"),0,"replay didn't reset");
  await click(".fmj-animation-controls button:nth-child(2)");
  for (const [width,height] of [[320,720],[390,844],[768,1024],[1024,850],[1440,950]]){
    await view(width,height);await pause(120);await noOverflow("open standalone animation "+width);
    assert(await ev("[...document.querySelectorAll('.fmj-animation-controls button,.fmj-animation-dots button')].every(b=>b.getBoundingClientRect().height>=44&&b.getBoundingClientRect().width>=44)"),"tap target "+width);
  }
  await click(".fmj-review-watch");assert(await ev("!document.querySelector('.fmj-fixed-animation')"));
  await click(".fmj-problem-watch-link");await loaded(); // same-hash reopening
  await click(".fmj-problem-read-link");await wait(()=>ev("document.querySelector('#written-solution').open"),"written solution opens");
  await view(320,720);await goto(route+"#written-solution",".fmj-problem-review");assert(await ev("document.querySelector('#written-solution').open"));
  assert(await ev("document.querySelector('#written-solution').getBoundingClientRect().top>=0&&document.querySelector('#written-solution').getBoundingClientRect().top<innerHeight/2"),"written hash visible after lazy mount");
  assert(await ev("!document.querySelector('.fmj-fixed-animation')"));
  await send("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"reduce"}]});
  await goto(route+"#animated-explanation",".fmj-review-watch");await loaded();
  assert.equal(await ev("document.querySelector('.fmj-animation-controls button:nth-child(2)').textContent"),"Play","reduced-motion animation autoplayed");
  await send("Emulation.setEmulatedMedia",{features:[]});
  // Direct interactive question, selected archive and focused topic practice.
  for(const [r,ready] of [["/problems?problem=amc8-2026-12",".fmj-workspace"],["/archive",".fmj-archive-workspace"],["/practice?skill=geometry&difficulty=3",".fmj-workspace"]]){
    await goto(r,ready);await wait(()=>ev("!!document.querySelector('.fmj-workspace .fmj-review-watch')"),r+" animation button");
    assert(await ev("!document.querySelector('.fmj-fixed-stage')&&!document.querySelector('.fmj-solution-reveal')"));
    assert.equal(await ev("document.querySelectorAll('.fmj-workspace h2').length"),1,"duplicate workspace heading");
    assert(await ev("!!(document.querySelector('.fmj-review-watch').compareDocumentPosition(document.querySelector('.fmj-written-toggle'))&Node.DOCUMENT_POSITION_FOLLOWING)"));
    await click(".fmj-workspace .fmj-review-watch");await loaded();await noOverflow(r);
    await click(".fmj-workspace .fmj-review-watch");assert(await ev("!document.querySelector('.fmj-fixed-stage')"));
    await click(".fmj-written-toggle");assert(await ev("!!document.querySelector('.fmj-solution-reveal')"));
    if(r.startsWith('/archive')||r.startsWith('/problems')){
      await click(".fmj-workspace .fmj-review-watch");await loaded();
      await click(".fmj-compact-row-wrapper:nth-child(2) .fmj-compact-row");
      assert(await ev("!document.querySelector('.fmj-fixed-stage')&&!document.querySelector('.fmj-solution-reveal')"),"new question retained old disclosure");
    }
  }
  // Ordinary bank row selection reaches the selected workspace and back button
  // restores the row, including if filtering changes the list on desktop.
  for(const [w,h] of [[320,720],[390,844],[768,1024]]){
    await view(w,h);await goto("/problems?year=2026",".fmj-compact-row");
    await click(".fmj-compact-row-wrapper:nth-child(2) .fmj-compact-row");
    assert(await ev("document.querySelector('.fmj-bank-workspace').contains(document.activeElement)"),"bank focus "+w);
    assert(await ev("document.querySelector('.fmj-bank-workspace').getBoundingClientRect().top>=0&&document.querySelector('.fmj-bank-workspace').getBoundingClientRect().top<innerHeight/2"),"bank scroll "+w);
    assert(await ev("document.querySelector('.fmj-workspace h2').textContent.includes('Problem 2:')"));
    await click(".fmj-bank-workspace .fmj-archive-back");
    assert(await ev("document.activeElement.matches('.fmj-compact-row')"),"return-to-row focus "+w);
  }
  await view(1440,950);await goto("/problems?year=2026",".fmj-compact-row");
  await ev("document.querySelector('.fmj-compact-row-wrapper:nth-child(2)').scrollIntoView({block:'center'});window.__beforeBankScroll=scrollY");
  await click(".fmj-compact-row-wrapper:nth-child(2) .fmj-compact-row");
  assert(await ev("Math.abs(scrollY-window.__beforeBankScroll)<5"),"desktop bank jumped");
  await view(390,844);
  await goto("/topics/geometry",".fmj-topic-animation-link");
  const topicLink=await ev("document.querySelector('.fmj-topic-animation-link').getAttribute('href')");assert.match(topicLink,/#animated-explanation$/);await goto(topicLink,".fmj-review-watch");await loaded();
  await goto("/daily",".fmj-daily-choices");
  assert(await ev("!document.querySelector('[href*=animated-explanation]')"),"daily spoilers before answer");
  await click(".fmj-daily-choices input");await click(".fmj-daily-primary");
  const dailyPath=await ev("document.querySelector('.fmj-daily-watch')?.getAttribute('href')");assert.match(dailyPath,/#animated-explanation$/);
  assert(await ev("!!(document.querySelector('.fmj-daily-watch').compareDocumentPosition(document.querySelector('.fmj-daily-solution details'))&Node.DOCUMENT_POSITION_FOLLOWING)"));
  await goto(dailyPath,".fmj-review-watch");await loaded();
  await goto("/archive/2026",".fmj-year-problems a");assert.equal(await ev("document.querySelectorAll('.fmj-year-problems a').length"),25);
  const archivePath=await ev("document.querySelector('.fmj-year-problems a').getAttribute('href')");await goto(archivePath,".fmj-problem-watch-link");await click(".fmj-problem-watch-link");await loaded();
  assert.deepEqual(errors,[]);
  console.log("PASS animation-first across standalone, bank, archive, topic links/practice and daily; explicit spoiler disclosure, lazy load, playback/seek/replay/pause/background, reduced motion, written/animated anchors and same-hash reopening, bank selection/back focus and desktop stability, touch targets and five widths, zero uncaught JS errors.");
  // Per-scene lazy loading can be slower than one playback interval. The
  // first scene's pending Suspense must therefore prevent the timeline from
  // advancing behind its loading placeholder.
  if((await fs.readdir("dist/assets")).some(name=>/Scene-.*\.js$/.test(name))){
    let held;
    const onPaused=e=>{const m=JSON.parse(e.data);if(m.method==="Fetch.requestPaused")held=m.params.requestId;};
    ws.addEventListener("message",onPaused);
    await send("Network.setCacheDisabled",{cacheDisabled:true});
    await goto("/problems/amc8-2020-17",".fmj-review-watch");
    await send("Fetch.enable",{patterns:[{urlPattern:"*/assets/*Scene-*.js",requestStage:"Request"}]});
    await click(".fmj-review-watch");await wait(()=>Boolean(held),"selected scene chunk intercepted");
    await pause(3500);
    assert(await ev("!!document.querySelector('.fmj-animation-loading')&&!document.querySelector('.fmj-fixed-stage')"));
    await send("Fetch.continueRequest",{requestId:held});await send("Fetch.disable");ws.removeEventListener("message",onPaused);
    await loaded();assert.equal(await ev("+document.querySelector('.fmj-fixed-stage').dataset.step"),0,"autoplay advanced during scene loading");
    console.log("PASS 3.5-second delayed scene download starts visible playback on step 1.");
  }
  // A failed visual chunk must not remove the answer picker or written help.
  await send("Network.setCacheDisabled",{cacheDisabled:true});
  await send("Network.setBlockedURLs",{urls:["*/_vercel/insights/*","*vercel-insights.com/*","*/assets/AnimationRenderer-*.js"]});
  await goto(route,".fmj-review-watch");await click(".fmj-review-watch");
  await wait(()=>ev("document.querySelector('.fmj-review-animation [role=alert]')?.textContent.includes('animation could not load')"),"visual chunk failure fallback");
  assert(await ev("!!(document.querySelector('.fmj-review-check')&&document.querySelector('#written-solution'))"));
  await click(".fmj-problem-read-link");await wait(()=>ev("document.querySelector('#written-solution').open"),"written solution survives visual failure");
  console.log("PASS blocked animation download leaves practice and written solution usable.");
}finally{ws?.close();chrome?.kill();server?.kill();await fs.rm(profile,{recursive:true,force:true}).catch(()=>{})}
