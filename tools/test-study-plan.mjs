import assert from "node:assert/strict";import {createServer} from "vite";
const v=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
try{
 const e=await v.ssrLoadModule("/src/lib/studyEvidence.ts"),p=await v.ssrLoadModule("/src/lib/studyPlan.ts"),s=await v.ssrLoadModule("/src/lib/studyStore.ts"),{studyCatalog:c}=await v.ssrLoadModule("/src/lib/studyContent.ts"),{examBank}=await v.ssrLoadModule("/src/lib/examData.ts"),x=await v.ssrLoadModule("/src/lib/examEngine.ts");
 const now=1700000000000;let example;
 for(const [year,qs] of examBank){
  let a=x.newExamAttempt(year,"untimed",examBank,now,"test-"+year);
  for(const q of qs){if(q.problemNumber>18)continue;a=x.changeAttempt(a,{type:"answer",id:q.id,choice:q.category==="Geometry"||q.category==="Counting & Probability"?q.choices.find(c=>c.label!==q.answer).label:q.answer},now+1)}
  a=x.finishAttempt(a,now+10);const ev=e.examEvidence(a);
  for(const minutes of [10,20,30]){
   const plan=p.createStudyPlan(ev,minutes,new Set(qs.map(q=>q.id)),"plan-"+year,now+11,c);assert(plan);assert(s.validatePlan(plan));assert.deepEqual(plan,p.createStudyPlan(ev,minutes,new Set(qs.map(q=>q.id)),"plan-"+year,now+11,c));
   const follow=plan.tasks.find(t=>t.kind==="exam");assert(follow&&follow.year!==year);
   const lessonIds=new Set(plan.tasks.filter(t=>t.kind==="lesson").flatMap(t=>c.lessons[t.lessonId].bankIds));
   const tests=plan.tasks.filter(t=>t.kind==="practice"||t.kind==="check"),ids=tests.flatMap(t=>t.exercises.map(x=>x.id));
   assert.equal(ids.length,new Set(ids).size);assert(ids.every(id=>!a.questionIds.includes(id)&&!examBank.get(follow.year).some(q=>q.id===id)&&!lessonIds.has(id)));assert(tests.every(t=>t.exercises.every(x=>plan.focus.some(f=>f.category===c.bank.get(x.id).category))));
   assert(tests.find(t=>t.kind==="check")?.exercises.every(x=>!x.repeated));
   const trained=[...tests.filter(t=>t.kind==="practice").flatMap(t=>t.exercises.map(x=>x.id)),...lessonIds];
   assert(tests.find(t=>t.kind==="check")?.exercises.every(q=>!trained.some(id=>c.similar[id]===q.id||c.similar[q.id]===id)));example=plan;
  }
 }
 for(const category of ["Geometry","Counting & Probability","Algebra","Number Theory","Logic","Other"]){const plan=p.createStudyPlan(e.manualEvidence(category),20,new Set(),"manual-"+category.replace(/[^a-z]/gi,""),now);assert(plan&&s.validatePlan(plan));assert(plan.tasks.filter(t=>t.kind==="practice"||t.kind==="check").flatMap(t=>t.exercises).every(x=>c.bank.get(x.id).category===category))}
 const scarce={...c,bank:new Map([...c.bank].filter(([id,q])=>q.category==="Geometry").slice(0,4)),mappings:new Map()};
 const shrink=p.createStudyPlan(e.manualEvidence("Geometry"),20,new Set([...scarce.bank.keys()]),"sparse",now,scarce);assert(shrink);assert(!shrink.tasks.some(t=>t.kind==="check"));assert(shrink.tasks.flatMap(t=>t.exercises??[]).every(x=>x.repeated));
 let raw=null;const storage={getItem:k=>k===s.STUDY_KEY?raw:null,setItem(k,v){assert.equal(k,s.STUDY_KEY);raw=v},removeItem(){raw=null}};let state=s.emptyStudy();assert(s.saveStudy(storage,state));state=s.updateStudy(storage,state,x=>s.replacePlan(x,example,now)).state;assert.equal(s.readStudy(storage).state.plan.id,example.id);
 const newer=s.updateStudy(storage,state,x=>({...x,seen:["amc8-1999-01"]}));const fromOther=s.updateStudy(storage,state,x=>({...x,seen:[...x.seen,"amc8-1999-02"]}));assert.deepEqual(fromOther.state.seen,["amc8-1999-01","amc8-1999-02"]);
 const bad={...fromOther.state,plan:{...example,tasks:[...example.tasks,example.tasks[0]]}};raw=JSON.stringify(bad);assert(s.readStudy(storage).warning);assert.equal(s.readStudy(storage).state.plan,null);assert.deepEqual(s.readStudy(storage).state.seen,bad.seen);
 const blocked={getItem(){throw Error()},setItem(){throw Error()},removeItem(){throw Error()}};const mem=s.updateStudy(blocked,state,x=>({...x,seen:["amc8-1999-01"]}));assert(!mem.saved&&mem.warning&&mem.state.seen.length);
 const follow=example.tasks.find(t=>t.kind==="exam");s.saveStudy(storage,{...state,plan:example});const hash="#study-followup="+example.id+":"+follow.id;let linked=x.newExamAttempt(follow.year,"untimed",examBank,now+100,"followup");assert(s.associateFollowup(storage,hash,linked));
 let plan=s.readStudy(storage).state.plan;const other=x.finishAttempt(x.newExamAttempt(follow.year,"untimed",examBank,now+100,"other"),now+110);assert.equal(s.reconcilePlan(plan,[other],now+111).tasks.find(t=>t.kind==="exam").result,null);linked=x.finishAttempt(linked,now+120);plan=s.reconcilePlan(plan,[linked],now+121);assert.equal(plan.tasks.find(t=>t.kind==="exam").result.unanswered,25);
 const lesson=plan.tasks.find(t=>t.kind==="lesson");if(lesson){assert.equal(s.reconcilePlan(plan,[],now,()=>-1).tasks.find(t=>t.id===lesson.id).completedAt,null);assert.equal(s.reconcilePlan(plan,[],now,(_,beats)=>beats.length-1).tasks.find(t=>t.id===lesson.id).completedAt,now)}
 console.log("Plan engine: all 27 years × three durations, deterministic stable snapshots, no source, lesson-exposed or reserved follow-up IDs in practice/check, no duplicate content, sparse reuse labeled, manual topics, corrupted/blocked/cross-tab state, exact follow-up ID matching and verified lesson prefix.");
}finally{await v.close()}
