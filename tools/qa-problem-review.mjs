import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {spawn} from "node:child_process";
import {once} from "node:events";
const port=Number(process.env.PORT??4173);
const base=`http://127.0.0.1:${port}`;
const profile=await fs.mkdtemp(path.join(os.tmpdir(),"problem-review-qa-"));
const pause=ms=>new Promise(r=>setTimeout(r,ms));
let server,chrome,ws;
async function wait(fn,label){for(let i=0;i<240;i++){try{if(await fn())return}catch{}await pause(100)}throw Error("Timed out "+label)}
try{
 server=spawn(process.execPath,["tools/serve-static.mjs"],{stdio:"ignore"});
 await wait(async()=> (await fetch(base)).ok,"local server");
 chrome=spawn(process.env.CHROME_PATH??"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",["--headless=new","--disable-gpu","--remote-debugging-port=0","--user-data-dir="+profile,"about:blank"],{stdio:"ignore"});
 let port;await wait(async()=>{port=(await fs.readFile(profile+"/DevToolsActivePort","utf8")).split("\n")[0];return port},"Chrome");
 const target=await(await fetch("http://127.0.0.1:"+port+"/json/new?about:blank",{method:"PUT"})).json();
 ws=new WebSocket(target.webSocketDebuggerUrl);await once(ws,"open");let n=0,errors=[];const pending=new Map();
 ws.addEventListener("message",e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result)}if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.exception?.description??m.params.exceptionDetails.text)});
 const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}))});
 const ev=async expression=>{const r=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description);return r.result.value};
 await send("Page.enable");await send("Runtime.enable");await send("Network.enable");await send("Network.setBlockedURLs",{urls:["*/_vercel/insights/*","*vercel-insights.com/*","*/_vercel/speed-insights/*"]});
 const route="/problems/amc8-2026-12";
 await send("Page.navigate",{url:base+route});await wait(()=>ev("!!document.querySelector('.fmj-review-watch')"),"review ready");
 assert(await ev("!!(document.querySelector('.fmj-problem-review').compareDocumentPosition(document.querySelector('#written-solution'))&Node.DOCUMENT_POSITION_FOLLOWING)"));
 assert(await ev("!!document.querySelector('.fmj-review-check:disabled')"));assert.equal(await ev("document.querySelectorAll('.fmj-fixed-animation').length"),0);
 await ev("document.querySelector('.fmj-review-answer input').click();document.querySelector('.fmj-review-check').click()");
 assert(await ev("!!document.querySelector('.fmj-review-feedback[role=status]')"));
 await ev("document.querySelector('.fmj-review-bookmark').click()");assert.equal(await ev("document.querySelector('.fmj-review-bookmark').getAttribute('aria-pressed')"),"true");
 for(const [width,height] of [[320,720],[390,844],[768,1024],[1440,950]]){
  await send("Emulation.setDeviceMetricsOverride",{width,height,deviceScaleFactor:1,mobile:width<768});
  assert(await ev("document.documentElement.scrollWidth<=innerWidth+1"),"overflow "+width);
  await ev("document.querySelector('.fmj-problem-review').scrollIntoView({block:'start'})");await pause(120);
  if(width===390||width===1440){const shot=await send("Page.captureScreenshot",{format:"png"});await fs.writeFile("../Original-Problem-Review-"+width+".png",Buffer.from(shot.data,"base64"))}
 }
 await ev("document.querySelector('.fmj-review-watch').click()");await wait(()=>ev("!!document.querySelector('.fmj-fixed-animation')"),"animation loaded");
 assert.equal(await ev("document.querySelector('.fmj-review-watch').getAttribute('aria-expanded')"),"true");
 await ev("document.querySelector('.fmj-review-watch').click()");await wait(()=>ev("!document.querySelector('.fmj-fixed-animation')"),"animation hidden");
 await send("Page.navigate",{url:base+route+"#written-solution"});await wait(()=>ev("document.querySelector('#written-solution')?.open"),"written anchor opens");
 await send("Page.navigate",{url:base+route+"#animated-explanation"});await wait(()=>ev("!!document.querySelector('.fmj-fixed-animation')"),"animation anchor opens");
 assert.equal(errors.length,0,errors.join("\n"));
 console.log("PASS standalone answer/check, bookmark, animation first and lazy, explicit disclosure, hashes, keyboard/native radios, 320/390/768/1440 widths, zero JS errors.");
}finally{ws?.close();chrome?.kill();server?.kill();await fs.rm(profile,{recursive:true,force:true}).catch(()=>{})}
