// Actual two-tab bank workflow on local built pages, never on production.
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {spawn} from "node:child_process";
import {once} from "node:events";
const port=Number(process.env.PORT??4294),base="http://127.0.0.1:"+port;
const profile=await fs.mkdtemp(path.join(os.tmpdir(),"bank-continuity-"));
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const wait=async(fn,label)=>{for(let i=0;i<80;i++){try{const r=await fn();if(r)return r}catch{}await pause(100)}throw Error("Timed out "+label)};
let server,chrome;const sockets=[];
try{
 server=spawn(process.execPath,["tools/serve-static.mjs"],{env:{...process.env,PORT:String(port)},stdio:"ignore"});await wait(async()=>(await fetch(base)).ok,"server");
 chrome=spawn(process.env.CHROME_PATH??"chromium",["--headless","--disable-gpu","--disable-background-networking","--disable-extensions","--disable-sync","--no-first-run","--no-default-browser-check","--remote-debugging-port=0",`--user-data-dir=${profile}`,"about:blank"],{stdio:"ignore"});
 const debugPort=await wait(async()=>(await fs.readFile(path.join(profile,"DevToolsActivePort"),"utf8")).split("\n")[0],"chrome");
 async function tab(){
  const target=await(await fetch("http://127.0.0.1:"+debugPort+"/json/new?about:blank",{method:"PUT"})).json(),ws=new WebSocket(target.webSocketDebuggerUrl);sockets.push(ws);await once(ws,"open");
  let id=0;const pending=new Map();
  ws.addEventListener("message",e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result)}});
  const send=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}))});
  const ev=async expression=>{const r=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text);return r.result.value};
  await send("Page.enable");await send("Runtime.enable");await send("Network.enable");await send("Network.setBlockedURLs",{urls:["*/_vercel/insights/*","*vercel-insights.com/*","*/api/daily-community*"]});
  const goto=async(route,selector)=>{await send("Page.navigate",{url:base+route});await wait(()=>ev(`location.pathname===${JSON.stringify(route)}&&!!document.querySelector(${JSON.stringify(selector)})`),route);await pause(100)};
  return {ev,goto};
 }
 const a=await tab(),b=await tab(),dashboard=await tab();
 await a.goto("/problems/amc8-2026-01",".fmj-review-answers");
 await b.goto("/problems/amc8-2026-02",".fmj-review-answers");
 await dashboard.goto("/dashboard",".fmj-dashboard-stats");
 const answer=async(t,p)=>{
  const q=JSON.parse(await fs.readFile("dist/content/problems/"+p+".json","utf8"));
  await t.ev(`document.querySelector('.fmj-review-answers input[value=${q.answer}]').click()`);await pause(100);
  await t.ev("document.querySelector('.fmj-review-check').click()");await pause(100);
 };
 const bank=()=>a.ev("JSON.parse(localStorage.getItem('fmj-amc8-progress-v2'))");
 await answer(a,"amc8-2026-01");
 assert.equal((await bank()).attempts.length,1);
 await answer(b,"amc8-2026-02");
 assert.equal((await bank()).attempts.length,2,"second tab must not overwrite first attempt");
 assert.deepEqual((await bank()).solvedIds.sort(),["amc8-2026-01","amc8-2026-02"]);
 await wait(()=>dashboard.ev("document.querySelector('.fmj-dashboard-stats article:nth-child(2) strong').textContent==='2'"),"dashboard reflects second tab without reload");
 await b.ev("document.querySelector('.fmj-review-bookmark').click()");
 await wait(()=>dashboard.ev("document.querySelector('.fmj-dashboard-stats article:nth-child(4) strong').textContent==='1'"),"bookmark sync");
 console.log("Two real problem tabs retained both correct attempts; open dashboard synced solved count/bookmark without reload");
}finally{sockets.forEach(ws=>ws.close());chrome?.kill();server?.kill();await pause(250);await fs.rm(profile,{recursive:true,force:true}).catch(()=>{})}
