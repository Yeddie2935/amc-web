import assert from "node:assert/strict";
import {createServer} from "vite";
const vite=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
try{
const {examBank}=await vite.ssrLoadModule("/src/lib/examData.ts");
const {newExamAttempt,finishAttempt}=await vite.ssrLoadModule("/src/lib/examEngine.ts");
const {scoreExam}=await vite.ssrLoadModule("/src/lib/examReport.ts");
const {recommendExamNext}=await vite.ssrLoadModule("/src/lib/examRecommendations.ts");
const {curriculumProblemMappings}=await vite.ssrLoadModule("/src/data/curriculum/problemMappings.ts");
const {sampleProblems}=await vite.ssrLoadModule("/src/data/sampleProblems.ts");
const bank=new Map(sampleProblems.map(p=>[p.id,p]));
const reviewed=(await vite.ssrLoadModule("/src/data/similarProblems.json")).default;
for(const [year,qs] of examBank){
 let a=finishAttempt(newExamAttempt(year,"untimed",examBank,1000,"rec-test"),61000);
 let result=recommendExamNext(scoreExam(a,qs),year);assert.equal(result.kind,"insufficient");assert.equal(result.lessons.length+result.practice.length,0);assert.notEqual(result.alternativeYear,year);
 result=recommendExamNext(scoreExam({...a,answers:Object.fromEntries(qs.map(q=>[q.id,q.answer]))},qs),year);assert.equal(result.kind,"perfect");assert.equal(result.lessons.length+result.practice.length,0);
 a={...a,answers:Object.fromEntries(qs.slice(0,20).map((q,i)=>[q.id,i<10?q.answer:q.choices.find(c=>c.label!==q.answer).label]))};
 result=recommendExamNext(scoreExam(a,qs),year);assert.equal(result.kind,"targeted");assert(result.lessons.length<=3);assert(result.practice.length<=5);assert.equal(new Set(result.practice.map(p=>p.id)).size,result.practice.length);
 for(const l of result.lessons){const m=curriculumProblemMappings.find(m=>m.lessonId===l.id);assert.equal(m.reviewStatus,"approved");const p=qs[l.sourceQuestion-1];assert(l.sourceQuestion>10);const ids=[m.bestBankCandidate?.problemId,...m.additionalBankCandidates.map(c=>c.problemId)];assert(ids.includes(p.id)||ids.includes(reviewed[p.id])||ids.some(id=>{const c=bank.get(id);return c&&p.subcategory&&c.category===p.category&&c.subcategory===p.subcategory}))}
 for(const pick of result.practice){const p=qs[pick.sourceQuestion-1],c=bank.get(pick.id);assert(pick.sourceQuestion>10);assert(c&&c.year!==year);assert(reviewed[p.id]===c.id||c.category===p.category)}
}
console.log("Recommendations checked across 27 years: approved evidence, distinct outside-exam practice, perfect/insufficient alternatives.");
}finally{await vite.close()}
