import assert from "node:assert/strict";
import {createServer} from "vite";
const v=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
try{
 const e=await v.ssrLoadModule("/src/lib/studyEvidence.ts"),p=await v.ssrLoadModule("/src/lib/studyPlan.ts"),s=await v.ssrLoadModule("/src/lib/studyStore.ts"),t=await v.ssrLoadModule("/src/lib/diagnosticTiming.ts"),{studyCatalog:c}=await v.ssrLoadModule("/src/lib/studyContent.ts");
 const now=1700000000000,d=e.chooseDiagnostic(new Set());let r=e.newRun("timings","diagnostic",d.ids,[],now);
 const id=d.ids[0],id2=d.ids[1];const add=(r,id,elapsedMs)=>e.changeRun(r,{kind:"time",id,elapsedMs},now+1);
 assert.equal(r.timing.questions[id].benchmarkMs,t.DIAGNOSTIC_BENCHMARK_SECONDS[c.bank.get(id).difficulty]*1000);
 r=add(r,id,1200);r=add(r,id,800);assert.equal(r.timing.questions[id].elapsedMs,2000);
 assert.equal(add(r,id2,500),r);assert.equal(add(r,id,-1),r);assert.equal(add(r,id,Infinity),r);
 let raw=null;const storage={getItem:()=>raw,setItem(k,v){raw=v},removeItem(){raw=null}};
 s.saveStudy(storage,{...s.emptyStudy(),diagnostic:r});r=s.readStudy(storage).state.diagnostic;assert.equal(r.timing.questions[id].elapsedMs,2000);
 r=e.changeRun(r,{kind:"navigate",index:1},now+2);r=add(r,id2,2000);r=e.changeRun(r,{kind:"navigate",index:0},now+3);r=add(r,id,1000);assert.equal(r.timing.questions[id].elapsedMs,3000);
 for(let i=0;i<d.ids.length;i++){
  r=e.changeRun(r,{kind:"navigate",index:i},now+4);
  const q=c.bank.get(d.ids[i]);r=add(r,q.id,i===0?1:i===1?365*86400000:r.timing.questions[q.id].benchmarkMs);
  r=e.changeRun(r,{kind:"choice",choice:i===0?q.choices.find(x=>x.label!==q.answer).label:q.answer},now+5);
  r=e.changeRun(r,{kind:"record"},now+6);assert.equal(add(r,q.id,1234),r);
 }
 r=e.changeRun(r,{kind:"finish"},now+7);assert.equal(add(r,id,1000),r);
 let ev=e.diagnosticEvidence(r);const report=e.recommendStudy(ev);assert.equal(report.kind,"review");assert.equal(report.focus[0].kind,"review");assert.equal(report.focus[0].category,c.bank.get(id).category);assert(report.focus.some(f=>f.kind==="speed"));assert.equal(report.focus.find(f=>f.kind==="speed").category,c.bank.get(id2).category);
 for(const duration of [10,20,30]){const plan=p.createStudyPlan(ev,duration,new Set(),"timed-"+duration,now+8);assert(plan&&s.validatePlan(plan));assert.equal(plan.focus[0].kind,"review");assert.equal(plan.evidence.observations.find(o=>o.id===id2).timing.elapsedMs,r.timing.questions[id2].elapsedMs)}
 const perfect={...ev,observations:ev.observations.map(o=>({...o,outcome:"correct"}))};assert.equal(e.recommendStudy(perfect).kind,"speed");
 const repeated={...perfect,observations:perfect.observations.map(o=>({...o,repeated:true}))};assert.equal(e.recommendStudy(repeated).kind,"stretch");
 const old={...r};delete old.timing;assert(e.validateRun(old));assert.equal(e.recommendStudy(e.diagnosticEvidence(old)).kind,"review");assert(!e.diagnosticEvidence(old).observations.some(o=>o.timing));
 assert.equal(e.validateRun({...r,timing:{version:1,questions:{}}}).timing,undefined);
 assert.equal(t.isSlowCorrect({elapsedMs:135000,benchmarkMs:90000,slowRatio:1.5}),true);assert.equal(t.isSlowCorrect({elapsedMs:134999,benchmarkMs:90000,slowRatio:1.5}),false);
 // Same absolute elapsed time is slow at level 2, not at level 3.
 assert(t.isSlowCorrect({elapsedMs:150000,benchmarkMs:90000,slowRatio:1.5}));assert(!t.isSlowCorrect({elapsedMs:150000,benchmarkMs:150000,slowRatio:1.5}));
 console.log("Diagnostic timing: accumulation, reload, revisit, locked answers, year-long slow correct cannot outrank wrong, normalized difficulty, repeated and missing timing, validated plans for all durations.");
}finally{await v.close()}
