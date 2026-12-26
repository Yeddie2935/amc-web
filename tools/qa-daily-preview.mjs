import assert from "node:assert/strict";import fs from "node:fs/promises";import {spawn} from "node:child_process";import{once}from"node:events";import{pathToFileURL}from"node:url";
const profile=await fs.mkdtemp("/tmp/daily-preview-");let chrome,ws;const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function wait(fn,label){for(let i=0;i<200;i++){try{const r=await fn();if(r)return r}catch{}await pause(100)}throw Error("Timed out "+label)}
try{
 chrome=spawn(process.env.CHROME_PATH??"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",["--headless=new","--remote-debugging-port=0","--user-data-dir="+profile,"about:blank"],{stdio:"ignore"});
 const port=await wait(async()=>(await fs.readFile(profile+"/DevToolsActivePort","utf8")).split("\n")[0],"chrome");const target=await(await fetch("http://127.0.0.1:"+port+"/json/new?about:blank",{method:"PUT"})).json();
 ws=new WebSocket(target.webSocketDebuggerUrl);await once(ws,"open");let id=0,errors=[],requests=[];const pending=new Map();
 ws.addEventListener("message",e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result)}if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.exception?.description??m.params.exceptionDetails.text);if(m.method==="Network.requestWillBeSent")requests.push(m.params.request.url)});
 const send=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}))});
 const ev=async expression=>{const r=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value};
 await send("Page.enable");await send("Runtime.enable");await send("Network.enable");await send("Network.setBlockedURLs",{urls:["http://*","https://*"]});
 const url=pathToFileURL(process.argv[2]??"../Mathinking-Daily-Challenge-Working-Preview.html").href;await send("Page.navigate",{url});
 await wait(()=>ev("!!document.querySelector('.fmj-daily-choices')"),"real-date challenge");assert.equal(await ev("Object.keys(window.__DAILY_DIAGRAMS__).length"),250);
 // Actual app component, simulated first week, frozen real archive dates.
 await ev("(()=>{const s=document.querySelector('#preview-date');s.value='week';s.dispatchEvent(new Event('change',{bubbles:true}))})()");
 await wait(()=>ev("document.querySelector('.fmj-daily-archive')?.children.length===7"),"archive");
 await ev("document.querySelectorAll('.fmj-daily-archive button')[1].click()");
 await wait(()=>ev("document.querySelector('.fmj-daily-diagrams img')?.complete&&document.querySelector('.fmj-daily-diagrams img')?.naturalWidth>0"),"embedded diagram");
 assert(await ev("document.querySelector('.fmj-daily-diagrams img').src.startsWith('data:image/')"));assert.equal(await ev("location.hash"),"#date=2026-12-31");
 await ev("document.querySelector('.fmj-daily-choices input[value=A]').click()");await pause(100);await ev("document.querySelector('.fmj-daily-primary').click()");
 await wait(()=>ev("!!document.querySelector('.fmj-daily-feedback')"),"result");assert.match(await ev("document.querySelector('.fmj-daily-feedback p').textContent"),/Archive practice only/);
 assert(await ev("document.querySelector('.fmj-daily-review-links a').href.startsWith('https://www.mathinking.org/problems/')"));
 await ev("Object.defineProperty(navigator,'share',{configurable:true,value:undefined});Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw Error()}}});document.querySelector('.fmj-daily-share button').click()");
 await wait(()=>ev("!!document.querySelector('.fmj-daily-share textarea')"),"manual share");
 assert(!await ev("document.querySelector('.fmj-daily-share textarea').value.includes('https://')"));
 await send("Page.reload");await wait(()=>ev("!!document.querySelector('.fmj-daily-feedback')"),"preview reload");
 assert.equal(await ev("location.hash"),"#date=2026-12-31");
 await ev("document.querySelector('.fmj-daily-back').click()");await wait(()=>ev("!!document.querySelector('.fmj-daily-primary')"),"return to simulated today");
 await ev("history.back()");await wait(()=>ev("!!document.querySelector('.fmj-daily-feedback')"),"preview Back");
 assert.deepEqual(errors,[]);assert(!requests.some(x=>x.startsWith("https://")||x.startsWith("http://")),requests.filter(x=>x.startsWith("http")).join("\n"));
 console.log("Working HTML offline: real archive dates, seven-day simulated preview, embedded diagram, submit and reload, archive date Back, spoiler-free preview share, actual existing review links, no network or JS exceptions.");
}finally{ws?.close();chrome?.kill();await fs.rm(profile,{recursive:true,force:true}).catch(()=>{})}
