import assert from "node:assert/strict";
import {createServer} from "vite";
import fs from "node:fs/promises";
const v=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
try{
 const e=await v.ssrLoadModule("/src/lib/examEngine.ts");
 const r=await v.ssrLoadModule("/src/lib/originalPaperRegistry.ts"),s=await v.ssrLoadModule("/src/lib/originalExamStore.ts");
 const report=await v.ssrLoadModule("/src/lib/examReport.ts");
 const {examBank}=await v.ssrLoadModule("/src/lib/examData.ts");
 const evidence=await v.ssrLoadModule("/src/lib/studyEvidence.ts");
 const store=await v.ssrLoadModule("/src/lib/studyStore.ts");
 const plan=await v.ssrLoadModule("/src/lib/studyPlan.ts");
 const rec=await v.ssrLoadModule("/src/lib/examRecommendations.ts");
 const c=await v.ssrLoadModule("/src/lib/studyContent.ts");
 const paper=r.originalPapers[0]??{id:"mathinking-mock-999",title:"QA structural fixture (not an exam)",version:1,description:"Structural validator fixture",reviewState:"candidate",diagramAlt:{},problems:Array.from({length:25},(_,i)=>({id:"mathinking-mock-999-q"+String(i+1).padStart(2,"0"),title:"QA row "+i,problemNumber:i+1,sourceType:"Original",contest:"Original",license:"Original",sourceName:"Mathinking",statement:"Structural fixture",difficulty:1+Math.floor(i/5),category:"Algebra",subcategory:"Fixture",choices:["A","B","C","D","E"].map((label,j)=>({label,text:String(j)})),answer:"A",hints:["Fixture hint"],solutionSteps:[{title:"Fixture step",body:"No mathematical content."}],tags:["fixture"]}))};
 const candidate={...structuredClone(paper),reviewState:"candidate"};delete candidate.humanSignoff;
 const fixtures=[candidate];
 assert.throws(()=>r.validateOriginalPapers(fixtures));for(const variant of [".5","0.500","50%","2/4","1:2"])assert.equal(r.originalChoiceKey(variant),r.originalChoiceKey("1/2"));assert.equal(r.originalChoiceKey("2 1/2"),r.originalChoiceKey("2.5"));assert.equal(r.validateOriginalPapers(fixtures,true).length,1);
 for(const modify of [p=>p.problems.pop(),p=>p.problems.push(p.problems[0]),p=>p.problems[1].id=p.problems[0].id,p=>p.problems[0].year=2021,p=>p.problems[0].answer="F",p=>{p.problems[0].choices[0].text="1/2";p.problems[0].choices[1].text="0.50"},p=>p.problems[0].choices[1].text=p.problems[0].choices[0].text,p=>p.problems[0].solutionSteps=[],p=>p.problems[0].needsDiagram=true,p=>p.visualExplanations={unknown:{title:"bad",frames:[]}},p=>p.visualExplanations={[p.problems[0].id]:{title:"bad",frames:[{imageUrl:"https://example.com/x.svg",alt:"a",narration:"b"}]}},p=>p.problems[0].difficulty=5,p=>p.reviewState="human-approved"]){
  const copy=structuredClone(candidate);modify(copy);assert.throws(()=>r.validateOriginalPapers([copy],true));
 }
 const exampleLesson=Object.keys(c.studyCatalog.lessons)[0];
 const exampleId=candidate.problems[0].id;
 for(const bad of [null,[],{unknown:[{lessonId:exampleLesson,reason:"test"}]},{[exampleId]:[]},{[exampleId]:[{lessonId:"unknown-lesson",reason:"test"}]},{[exampleId]:[{lessonId:exampleLesson,reason:" "}]},{[exampleId]:[{lessonId:exampleLesson,reason:"test"},{lessonId:exampleLesson,reason:"duplicate"}]},{[exampleId]:Array.from({length:3},(_,i)=>({lessonId:Object.keys(c.studyCatalog.lessons)[i],reason:"test"}))}]){
  assert.throws(()=>r.validateOriginalPapers([{...candidate,lessonMatches:bad}],true));
 }
 assert.equal(r.validateOriginalPapers([{...candidate,lessonMatches:{[exampleId]:[{lessonId:exampleLesson,reason:"valid structural fixture"}]}}],true).length,1);
 assert.throws(()=>r.validateOriginalPapers([candidate,candidate],true));
 assert(!r.parseOriginalEntry("?original="+paper.id+"&version="+(paper.version+1),fixtures).paper);
 assert.equal(r.parseOriginalEntry("?original="+paper.id+"&version="+paper.version+"&mode=timed",fixtures).paper.id,paper.id);
 for(const bad of ["&mode=no","&version=0","&original=browse","&year=2026","&version=1&version=1"])assert(r.parseOriginalEntry("?original="+paper.id+bad,fixtures).invalid);
 const date=1700000000000,a=s.newOriginalAttempt(paper,"timed",date,"original-fixture");
 assert.equal(a.deadline,date+2400000);assert.equal(s.originalAttemptFingerprint(a),s.originalAttemptFingerprint(s.validateOriginalAttempt(a,fixtures)));assert.equal(a.year,undefined);assert.equal(s.validateOriginalAttempt({...a,paper:{...a.paper,version:2}},fixtures),null);
 assert.equal(s.validateOriginalAttempt({...a,questionIds:a.questionIds.toReversed()},fixtures),null);
 assert.equal(e.validateAttempt(a,examBank),null);
 let current=e.changeAttempt(a,{type:"answer",id:a.questionIds[0],choice:paper.problems[0].answer},date+1);
 current=e.changeAttempt(current,{type:"flag",id:a.questionIds[1]},date+2);
 current=e.changeAttempt(current,{type:"navigate",index:24},date+3);
 const data=new Map(),storage={getItem:k=>data.get(k)??null,setItem:(k,val)=>data.set(k,val),removeItem:k=>data.delete(k)};
 const archive=e.newExamAttempt(2026,"untimed",examBank,date,"archive-test");
 assert(e.saveExamAttempt(storage,archive));assert(s.saveOriginalAttempt(storage,current));assert.deepEqual(s.readOriginalAttempt(storage,date+4,fixtures).attempt,current);assert.deepEqual(e.readExamAttempt(storage,examBank,date+4).attempt,archive);
 const timed=s.readOriginalAttempt(storage,date+2400001,fixtures).attempt;assert.equal(timed.reason,"timeout");assert.equal(timed.submittedAt,date+2400000);assert.equal(e.changeAttempt(timed,{type:"flag",id:a.questionIds[2]},date+9999999),timed);
 assert.equal(report.scoreExam(timed,paper.problems).correct,1);assert.equal(report.scoreExam(timed,paper.problems).unanswered,24);
 const history=s.archiveOriginal(storage,[],timed,fixtures);assert(history.saved);assert.equal(s.archiveOriginal(storage,history.attempts,timed,fixtures).attempts.length,1);
 data.set(s.ORIGINAL_HISTORY_KEY,JSON.stringify({version:1,attempts:[timed,{...timed,paper:{...timed.paper,version:999}}]}));assert(s.readOriginalHistory(storage,fixtures).warning);const before=data.get(s.ORIGINAL_HISTORY_KEY);assert(!s.archiveOriginal(storage,history.attempts,timed,fixtures).saved);assert.equal(data.get(s.ORIGINAL_HISTORY_KEY),before);
 const blocked={getItem(){throw Error()},setItem(){throw Error()},removeItem(){throw Error()}};assert(s.readOriginalAttempt(blocked,date,fixtures).warning);assert(!s.saveOriginalAttempt(blocked,current));
 let b=s.newOriginalAttempt(paper,"untimed",date,"original-completed");
 for(let i=0;i<10;i++)b=e.changeAttempt(b,{type:"answer",id:b.questionIds[i],choice:i===0?paper.problems[i].choices.find(q=>q.label!==paper.problems[i].answer).label:paper.problems[i].answer},date+10);
 b=e.changeAttempt(b,{type:"submit"},date+20);
 assert.equal(report.scoreExam(b,paper.problems).correct,9);assert.equal(report.scoreExam(b,paper.problems).incorrect,1);
 // Runtime-approved/private candidate data can drive adaptive evidence; test
 // on the actual candidate when explicitly provided, never load draft data by default.
 if(r.originalPapers.length){
  for(const p of r.originalPapers){
   let a=s.newOriginalAttempt(p,"untimed",date,"original-"+p.id);
   for(let i=0;i<25;i++)a=e.changeAttempt(a,{type:"answer",id:a.questionIds[i],choice:i%3===0?p.problems[i].choices.find(q=>q.label!==p.problems[i].answer).label:p.problems[i].answer},date+1);
   a=e.changeAttempt(a,{type:"submit"},date+3);
   const ev=evidence.examEvidence(a);assert.equal(ev.source.kind,"original-exam");assert.deepEqual(ev.source.paper,a.paper);
   const recommended=evidence.recommendStudy(ev);assert(recommended.note.includes("not calibrated"));
   for(const minutes of [10,20,30]){
    const p=plan.createStudyPlan(ev,minutes,new Set(),"plan-"+minutes,date+5);
    assert(p);assert(store.validatePlan(p));assert(p.tasks.filter(t=>t.kind==="practice"||t.kind==="check").flatMap(t=>t.exercises).every(x=>c.studyCatalog.bank.get(x.id).contest==="AMC 8"&&!ev.observations.some(o=>o.id===x.id)));
   }
   for(const [pid,matches] of Object.entries(p.lessonMatches??{})){
    for(const m of matches)assert(c.studyCatalog.mappings.get(m.lessonId).includes(pid));
    assert([...c.archiveExamplesForOriginal(pid)].every(([id])=>c.studyCatalog.bank.get(id).contest==="AMC 8"));
    let targeted=s.newOriginalAttempt(p,"untimed",date,"targeted-"+pid);
    for(const q of p.problems)targeted=e.changeAttempt(targeted,{type:"answer",id:q.id,choice:q.id===pid?q.choices.find(c=>c.label!==q.answer).label:q.answer},date+1);
    targeted=e.changeAttempt(targeted,{type:"submit"},date+2);
    const tEv=evidence.examEvidence(targeted),focus=evidence.recommendStudy(tEv).focus[0];
    assert(matches.some(m=>focus.lessonIds.includes(m.lessonId)),pid+" adaptive match");
    const rNext=rec.recommendExamNext(report.scoreExam(targeted,p.problems),null);
    assert(matches.some(m=>rNext.lessons[0]?.id===m.lessonId)&&rNext.lessons[0].reason.includes("Reviewed Mathinking Original match"),pid+" result match");
    assert(rNext.practice.every(x=>c.studyCatalog.bank.get(x.id).contest==="AMC 8"&&!x.reason.includes("Same broad topic")));
    const tPlan=plan.createStudyPlan(tEv,10,new Set(),"targeted-"+pid,date+3);
    assert(tPlan&&store.validatePlan(tPlan));
    assert(tPlan.tasks.some(t=>t.kind==="lesson"&&matches.some(m=>t.lessonId===m.lessonId)&&t.reason.includes("Reviewed match for Original Mock")),pid+" plan match");
   }
   const ds=evidence.chooseDiagnostic(new Set());assert(ds.ids.every(id=>c.studyCatalog.bank.get(id).contest==="AMC 8"));
  }
 }else{
  assert.equal(r.originalPapers.length,0);assert.equal(c.studyCatalog.bank.size,675);assert.equal(c.studyCatalog.originalLessonMatches.size,0);
  assert.equal(evidence.examEvidence(b),null);
 }
 console.log("PASS original registry rejection gates, stable version/link validation, shared exact score, timed/untimed resume, archive storage isolation, preserved stale history, adaptive candidate evidence and archive-only fresh practice.");
}finally{await v.close()}
