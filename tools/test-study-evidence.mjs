import assert from "node:assert/strict";import {createServer} from "vite";
const v=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
try{
 const e=await v.ssrLoadModule("/src/lib/studyEvidence.ts"),{studyCatalog:c,isStudyProblem}=await v.ssrLoadModule("/src/lib/studyContent.ts"),{examBank}=await v.ssrLoadModule("/src/lib/examData.ts"),x=await v.ssrLoadModule("/src/lib/examEngine.ts");
 assert.equal(c.bank.size,675);assert.equal(Object.keys(c.lessons).length,50);assert.equal(c.mappings.size,50);
 const now=1700000000000;
 for(const [year,questions] of examBank){
  let a=x.newExamAttempt(year,"untimed",examBank,now,"test-"+year);assert.equal(e.examEvidence(a),null);
  for(let i=0;i<10;i++){const q=questions[i];a=x.changeAttempt(a,{type:"answer",id:q.id,choice:i<5?q.answer:q.choices.find(c=>c.label!==q.answer).label},now+1)}
  a=x.finishAttempt(a,now+2);const ev=e.examEvidence(a),r=e.recommendStudy(ev);assert.equal(ev.observations.length,25);assert.equal(ev.source.id,a.attemptId);assert.equal(r.kind,"review");assert.equal(r.topics.reduce((n,t)=>n+t.incorrect,0),5);assert.equal(r.topics.reduce((n,t)=>n+t.unanswered,0),15);assert(r.focus.every(f=>f.sourceIds.every(id=>c.bank.get(id).category===f.category)&&f.lessonIds.every(id=>c.lessons[id])));assert.deepEqual(r,e.recommendStudy(ev));
  let perfect=x.newExamAttempt(year,"timed",examBank,now,"perfect-"+year);for(const q of questions)perfect=x.changeAttempt(perfect,{type:"answer",id:q.id,choice:q.answer},now+1);perfect=x.finishAttempt(perfect,now+3);assert.equal(e.recommendStudy(e.examEvidence(perfect)).kind,"stretch");
  let blank=x.finishAttempt(x.newExamAttempt(year,"untimed",examBank,now,"blank"),now+3);assert.equal(e.recommendStudy(e.examEvidence(blank)).kind,"insufficient");
  let small=x.newExamAttempt(year,"untimed",examBank,now,"small");small=x.changeAttempt(small,{type:"answer",id:questions[0].id,choice:questions[0].answer},now+1);small=x.finishAttempt(small,now+3);assert.equal(e.recommendStudy(e.examEvidence(small)).kind,"insufficient");
  const re=e.examEvidence({...a,startedAt:now+100,submittedAt:now+105},[perfect]);assert(re.observations.every(x=>x.repeated));
 }
 const d=e.chooseDiagnostic(new Set());assert.equal(d.ids.length,10);assert.equal(new Set(d.ids).size,10);assert.equal(new Set(d.ids.map(id=>c.bank.get(id).category)).size,6);assert.deepEqual(d,e.chooseDiagnostic(new Set()));
 const seen=new Set(d.ids),fresh=e.chooseDiagnostic(seen);assert(fresh.ids.every(id=>!seen.has(id)));let run=e.newRun("diag","diagnostic",d.ids,d.repeatedIds,now);
 run=e.changeRun(run,{kind:"choice",choice:c.bank.get(d.ids[0]).answer},now+1);assert.equal(e.validateRun(run).items[d.ids[0]].state,"open");run=e.changeRun(run,{kind:"record"},now+2);assert.equal(e.changeRun(run,{kind:"reveal"},now+3),run);run=e.changeRun(run,{kind:"finish"},now+5);assert.equal(e.diagnosticEvidence(run).observations.filter(o=>o.outcome==="correct").length,1);assert.equal(e.recommendStudy(e.diagnosticEvidence(run)).kind,"insufficient");assert(!e.validateRun({...run,ids:[...run.ids,run.ids[0]]}));
 assert.equal(e.recommendStudy(e.manualEvidence("Geometry")).kind,"manual");assert(e.recommendStudy(e.manualEvidence("Geometry")).focus[0].lessonIds.length);
 console.log("Evidence/diagnostic: all 27 actual years, wrong vs skipped, perfect and insufficient, tied deterministic rank, prior-repeat context, 10 unique questions across six categories, locked submissions and explicit manual choice.");
}finally{await v.close()}
