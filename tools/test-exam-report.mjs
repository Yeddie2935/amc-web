import assert from "node:assert/strict";
import {createServer} from "vite";
const vite=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
try{
const {examBank}=await vite.ssrLoadModule("/src/lib/examData.ts");
const {newExamAttempt,finishAttempt}=await vite.ssrLoadModule("/src/lib/examEngine.ts");
const {scoreExam}=await vite.ssrLoadModule("/src/lib/examReport.ts");
for(const [year,qs] of examBank){
 let a=newExamAttempt(year,"timed",examBank,1000,"score-test");
 assert.throws(()=>scoreExam(a,qs),/only after submission/);
 a={...a,answers:Object.fromEntries(qs.slice(0,20).map((q,i)=>[q.id,i<10?q.answer:q.choices.find(c=>c.label!==q.answer).label]))};
 a=finishAttempt(a,61000);
 const r=scoreExam(a,qs);assert.equal(r.correct,10);assert.equal(r.incorrect,10);assert.equal(r.unanswered,5);assert.equal(r.elapsed,60);
 for(const key of ["correct","incorrect","unanswered","total"])assert.equal(r.topics.reduce((s,t)=>s+t[key],0),r[key]);
 assert.deepEqual(r.outcomes.map(o=>o.outcome),[...Array(10).fill("correct"),...Array(10).fill("incorrect"),...Array(5).fill("unanswered")]);
 const perfect=scoreExam({...a,answers:Object.fromEntries(qs.map(q=>[q.id,q.answer]))},qs);assert.equal(perfect.correct,25);assert.equal(perfect.incorrect+perfect.unanswered,0);
 const empty=scoreExam({...a,answers:{}},qs);assert.equal(empty.correct,0);assert.equal(empty.unanswered,25);
}
console.log("Score/report checked for all years: 10/10/5, perfect, empty, elapsed time and topic denominators.");
}finally{await vite.close()}
