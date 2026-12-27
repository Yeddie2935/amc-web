// Real Chromium browser QA. Run after npm run build:
// CHROME_PATH=/path/to/chromium TOPIC_QA_PORT=4181 node tools/qa-topic-hubs.mjs
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "vite";

const port=Number(process.env.TOPIC_QA_PORT??4181);
const base=process.env.TOPIC_QA_BASE_URL??"http://127.0.0.1:"+port;
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function wait(check,label,timeout=25000){const start=Date.now();while(Date.now()-start<timeout){try{if(await check())return;}catch{}await pause(100);}throw Error("Timed out: "+label);}
const profile=await fs.mkdtemp(path.join(os.tmpdir(),"mathinking-topic-qa-"));
const report=JSON.parse(await fs.readFile(".seo-build/report.json","utf8"));
const ids=["algebra","geometry","number-theory","counting-probability","logic"];
const titles={algebra:"Algebra",geometry:"Geometry","number-theory":"Number Theory","counting-probability":"Counting & Probability",logic:"Logic"};
let server,chrome,ws,vite;
let serial=0, pending=new Map(), errors=[],requests=[];
const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++serial;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));});
async function evaluate(expression){const r=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text);return r.result.value;}
async function navigate(url,ready){errors=[];requests=[];await send("Page.navigate",{url:base+url});await wait(()=>evaluate(`location.pathname===${JSON.stringify(url.split(/[?#]/)[0])}&&document.readyState!=='loading'&&Boolean(${ready})`),url);await pause(200);}
async function screenshot(name){const s=await send("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});await fs.writeFile(".seo-build/"+name+".png",Buffer.from(s.data,"base64"));}
async function size(width,height){await send("Emulation.setDeviceMetricsOverride",{width,height,deviceScaleFactor:1,mobile:width<768});await pause(80);}
const problems=new Map();
for(const file of await fs.readdir("dist/content/problems")){
  if(!file.endsWith(".json"))continue;
  const p=JSON.parse(await fs.readFile("dist/content/problems/"+file,"utf8"));problems.set(p.title,p);
}
try {
  if(!process.env.TOPIC_QA_BASE_URL)server=spawn(process.execPath,["tools/serve-static.mjs"],{env:{...process.env,PORT:String(port)},stdio:"ignore"});
  await wait(async()=> (await fetch(base+"/topics")).ok,"topic server");
  vite=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
  const {problemMatchesSkill}=await vite.ssrLoadModule("/src/lib/problemFilters.ts");
  chrome=spawn(process.env.CHROME_PATH??"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",["--headless=new","--disable-gpu","--disable-background-networking","--disable-sync","--remote-debugging-port=0","--user-data-dir="+profile,"about:blank"],{stdio:"ignore"});
  const cdpPort=await (async()=>{let p;await wait(async()=>{p=(await fs.readFile(path.join(profile,"DevToolsActivePort"),"utf8")).split("\n")[0];return !!p;},"Chromium");return p;})();
  const target=await(await fetch("http://127.0.0.1:"+cdpPort+"/json/new?about:blank",{method:"PUT"})).json();
  ws=new WebSocket(target.webSocketDebuggerUrl);await once(ws,"open");
  ws.addEventListener("message",e=>{const m=JSON.parse(e.data);if(m.id){const q=pending.get(m.id);pending.delete(m.id);m.error?q?.reject(Error(m.error.message)):q?.resolve(m.result)}if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.exception?.description??m.params.exceptionDetails.text);if(m.method==="Runtime.consoleAPICalled"&&m.params.type==="error")errors.push(m.params.args.map(a=>a.value??a.description).join(" "));if(m.method==="Network.requestWillBeSent")requests.push(m.params.request.url)});
  await send("Runtime.enable");await send("Page.enable");await send("Network.enable");
  await send("Network.setBlockedURLs",{urls:["*/_vercel/insights/*","*vercel-insights.com/*","*/_vercel/speed-insights/*"]});
  await size(1440,950);await navigate("/topics","document.querySelector('.fmj-topic-directory-grid')");
  assert.equal(await evaluate("document.querySelectorAll('.fmj-topic-directory-grid article').length"),5);
  assert(!requests.some(u=>/sampleProblems|ProblemAnimationStage|LessonFeature|PracticePage|ExamPage|\/content\//.test(u)),"topic directory loaded interactive payload");
  assert.deepEqual(errors,[]);
  await screenshot("topic-directory-desktop");
  for(const id of ids){
    await size(1440,950);await navigate("/topics/"+id,"document.querySelector('.fmj-topic-hero')");
    assert.equal(await evaluate("document.querySelectorAll('h1').length"),1);
    assert.equal(await evaluate("document.querySelector('meta[name=robots]').content"),report.preview?"noindex, follow":"index, follow");
    assert.equal(await evaluate("document.querySelectorAll('.fmj-topic-problem-list li').length"),9);
    assert(!requests.some(u=>/sampleProblems|ProblemAnimationStage|LessonFeature|PracticePage|ExamPage|similarProblems|\/content\//.test(u)),id+" downloaded bank/scene libraries");
    assert.deepEqual(errors,[]);
    if(id==="geometry")await screenshot("topic-geometry-desktop");
    const data=await evaluate("JSON.parse(document.querySelector('#page-data').textContent).topic");
    for(const [width,height] of [[320,720],[390,844],[768,1024],[1440,950]]){
      await size(width,height);
      assert(await evaluate("document.documentElement.scrollWidth<=innerWidth+1"),id+" horizontal overflow "+width);
      if(id==="geometry"&&width===390){
        await evaluate("document.querySelector('.fmj-topic-hero').scrollIntoView({block:'start'})");
        await screenshot("topic-geometry-mobile");
        await evaluate("document.querySelector('.fmj-topic-example').scrollIntoView({block:'start'});document.querySelector('.fmj-topic-example details').open=true");
        await screenshot("topic-worked-example-mobile");
      }
    }
    // Use a real keyboard event, then focus the link; visible focus remains.
    await send("Input.dispatchKeyEvent",{type:"rawKeyDown",key:"Tab",code:"Tab",windowsVirtualKeyCode:9});
    await send("Input.dispatchKeyEvent",{type:"keyUp",key:"Tab",code:"Tab",windowsVirtualKeyCode:9});
    assert(await evaluate("(()=>{const a=document.querySelector('.fmj-topic-hero .fmj-topic-primary');a.focus();return document.activeElement===a&&getComputedStyle(a).outlineStyle!=='none'})()"),id+" keyboard-visible CTA");
    const main=await evaluate("document.querySelector('.fmj-topic-hero .fmj-topic-primary').getAttribute('href')");
    // Use the link itself, test that real filtered session starts and reflects its lane.
    await evaluate("document.querySelector('.fmj-topic-hero .fmj-topic-primary').click()");
    await wait(()=>evaluate("location.pathname==='/practice'&&Boolean(document.querySelector('.fmj-workspace'))"),id+" deep link");
    assert.equal(await evaluate("location.search+location.hash"),main.slice("/practice".length));
    assert.match(await evaluate("document.querySelector('#focused-practice .fmj-page-heading h2').textContent"),new RegExp(titles[id].replace("&","&")+" Practice"));
    assert((await evaluate("document.querySelector('#focused-practice .fmj-page-heading p:nth-of-type(2)').textContent")).includes(String(data.counts.reduce((a,b)=>a+b,0))+" problems available"),"actual pool count differs from hub");
    assert.equal(await evaluate("document.querySelector('meta[name=robots]').content"),"noindex, follow");
    let question=problems.get(await evaluate("document.querySelector('.fmj-workspace-header h2').textContent"));
    assert(question&&problemMatchesSkill(question,id),"mixed practice wrong lane "+id);
    assert.match((await fetch(base+main)).headers.get("x-robots-tag"),/noindex/);
    assert.deepEqual(errors,[]);
    // Visit each difficulty selection via its exact hub href. The first question
    // comes from the actual shuffled filtered session, rather than a fixture.
    for(let level=1;level<=5;level++){
      if(!data.counts[level-1])continue;
      await navigate("/topics/"+id,"document.querySelector('.fmj-topic-level-row')");
      const href=await evaluate(`document.querySelector('.fmj-topic-level-row a[href*="difficulty=${level}"]').getAttribute('href')`);
      await evaluate(`document.querySelector('.fmj-topic-level-row a[href*="difficulty=${level}"]').click()`);
      await wait(()=>evaluate("location.pathname==='/practice'&&Boolean(document.querySelector('.fmj-workspace'))"),id+" level "+level);
      assert.equal(await evaluate("location.pathname+location.search+location.hash"),href);
      assert.match(await evaluate("document.querySelector('#focused-practice .fmj-page-heading h2').textContent"),new RegExp("Level "+level));
      question=problems.get(await evaluate("document.querySelector('.fmj-workspace-header h2').textContent"));
      assert(question&&problemMatchesSkill(question,id)&&question.difficulty===level,id+" wrong skill or level");
      assert((await evaluate("document.querySelector('#focused-practice .fmj-page-heading p:nth-of-type(2)').textContent")).includes(String(data.counts[level-1])+" problem"),"difficulty pool count differs from hub");
      assert.equal(await evaluate("document.querySelector('meta[name=robots]').content"),"noindex, follow");
      assert.deepEqual(errors,[]);
      if(id==="geometry"&&level===3){await size(390,844);await evaluate("document.querySelector('#focused-practice').scrollIntoView({block:'start'})");await screenshot("topic-geometry-focused-practice-mobile");}
    }
    console.log("Browser checked hub, responsive dimensions, focus, mixed and five difficulty routes:",id);
  }
  await send("Emulation.setScriptExecutionDisabled",{value:true});await navigate("/topics/geometry","document.querySelector('.fmj-topic-hero')");
  assert.equal(await evaluate("document.querySelectorAll('.fmj-topic-problem-list li').length"),9);
  assert.equal(await evaluate("document.querySelectorAll('.fmj-topic-lessons li').length"),11);
  assert(await evaluate("document.querySelector('.fmj-topic-example details').textContent.includes('3 : 2')"));
  await send("Emulation.setScriptExecutionDisabled",{value:false});
  const invalid=await fetch(base+"/topics/does-not-exist");assert.equal(invalid.status,404);assert.match(invalid.headers.get("x-robots-tag"),/noindex/);
  console.log("PASS topics: real link selection for all five lanes × mixed + five levels, actual first question matches skill/difficulty, noindex, SSR without scripts, 320/390/768/1440 widths, keyboard focus, no bank/scene requests, invalid topic 404.");
} finally {ws?.close();chrome?.kill();server?.kill();await vite?.close();await fs.rm(profile,{recursive:true,force:true}).catch(()=>{});}
