import assert from "node:assert/strict";import {createServer} from "vite";import fs from "node:fs";import {load} from "cheerio";
const v=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
try{
 const e=await v.ssrLoadModule("/src/lib/studyEvidence.ts"),p=await v.ssrLoadModule("/src/lib/studyPlan.ts"),s=await v.ssrLoadModule("/src/lib/studyStore.ts"),{studyCatalog:c,isStudyProblem}=await v.ssrLoadModule("/src/lib/studyContent.ts"),{examBank}=await v.ssrLoadModule("/src/lib/examData.ts"),x=await v.ssrLoadModule("/src/lib/examEngine.ts");
 const now=1700000000000;
 const diagram=[...c.bank.values()].find(q=>q.imageUrls?.length&&q.needsDiagram);assert(diagram&&!isStudyProblem({...diagram,imageUrls:[]})&&!isStudyProblem(diagram,{}));
 const allIds=new Set(c.bank.keys()),d=e.chooseDiagnostic(allIds);assert.equal(d.repeatedIds.length,d.ids.length);
 let run=e.newRun("run","practice",d.ids.slice(0,3),[],now);
 assert.equal(e.changeRun(run,{kind:"choice",choice:"F"},now+1),run);
 run=e.changeRun(run,{kind:"choice",choice:"A"},now+1);run=e.changeRun(run,{kind:"record"},now+2);assert.equal(e.changeRun(run,{kind:"record"},now+3),run);
 run=e.changeRun(run,{kind:"navigate",index:1},now+4);run=e.changeRun(run,{kind:"reveal"},now+5);run=e.changeRun(run,{kind:"finish"},now-1);assert(e.validateRun(run));assert.equal(e.runObservations(run).filter(o=>o.outcome==="revealed").length,1);assert.equal(e.changeRun(run,{kind:"choice",choice:"B"},now+8),run);
 let a=x.newExamAttempt(2026,"untimed",examBank,now,"partial");
 for(const q of examBank.get(2026).slice(0,5))a=x.changeAttempt(a,{type:"answer",id:q.id,choice:q.answer},now+1);
 a=x.finishAttempt(a,now+2);const ev=e.examEvidence(a);assert.equal(e.recommendStudy(ev).kind,"coverage");assert(e.recommendStudy(ev).focus.every(f=>f.kind==="coverage"));
 const plan=p.createStudyPlan(ev,20,new Set(),"edge-plan",now+3);assert(plan&&s.validatePlan(plan));assert(s.exposedStudyIds({...s.emptyStudy(),plan}).has(a.questionIds[0]));assert(plan.tasks.length<=7);
 const lesson=plan.tasks.find(t=>t.kind==="lesson");if(lesson){const missing={...c,lessons:Object.fromEntries(Object.entries(c.lessons).filter(([id])=>id!==lesson.lessonId))};assert.equal(p.taskStatus(lesson,missing),"unavailable")}
 // The catch-all "Other" category is not a skill match: avoid unrelated
 // broad-category filler in evidence-based plans.
 for(const [year,qs] of examBank){
  if(!qs.some(q=>q.category==="Other"))continue;
  let a=x.newExamAttempt(year,"untimed",examBank,now,"other-"+year);
  for(const q of qs)a=x.changeAttempt(a,{type:"answer",id:q.id,choice:q.category==="Other"?q.choices.find(c=>c.label!==q.answer).label:q.answer},now+1);
  const plan=p.createStudyPlan(e.examEvidence(x.finishAttempt(a,now+2)),20,new Set(),"other-plan-"+year,now+3);
  assert(plan);for(const t of plan.tasks.filter(t=>t.kind==="practice"||t.kind==="check"))for(const q of t.exercises)if(c.bank.get(q.id).category==="Other")assert(!q.reason.startsWith("Same broad topic"));
 }
 // A completed migrated active exam must be offered even if no history exists.
 const raws=new Map([[x.EXAM_STORAGE_KEY,JSON.stringify(a)]]);const storage={getItem:k=>raws.get(k)??null,setItem:(k,v)=>raws.set(k,v),removeItem:k=>raws.delete(k)};
 assert.equal(s.readStudyExams(storage).attempts[0].attemptId,a.attemptId);
 const state={...s.emptyStudy(),plan};s.saveStudy(storage,state);
 const revised={...state,revision:2,seen:["amc8-1999-01"]};s.saveStudy(storage,revised);
 const staleMemory={...state,revision:1,seen:["amc8-1999-02"]};const conflict=s.updateStudy(storage,staleMemory,st=>({...st,seen:[...st.seen,"amc8-1999-03"]}),true,0);assert(!conflict.saved&&conflict.warning.includes("Another tab"));assert.deepEqual(s.readStudy(storage).state,revised);
 raws.set(s.STUDY_KEY,JSON.stringify({...state,version:99}));assert(s.readStudy(storage).warning);
 raws.set(s.STUDY_KEY,JSON.stringify({...state,plan:{...plan,tasks:[null]}}));assert(s.readStudy(storage).warning);
 // Plan link is local fragment (not an indexable personalized route).
 const html=load(fs.readFileSync("dist/dashboard.html","utf8")),home=load(fs.readFileSync("dist/index.html","utf8"));
 assert.equal(html('meta[name="robots"]').attr("content"),"noindex, follow");assert.equal(html('link[rel="canonical"]').attr("href"),"https://www.mathinking.org/dashboard");assert(!html("#root").text().includes("Your study plan")&&!html("#page-data").text().includes("attemptId"));
 assert.equal(home('a[href="/dashboard#study-plan"]').length,1);
 const report=JSON.parse(fs.readFileSync(".seo-build/report.json","utf8"));assert.equal(report.pages.length,762);assert.equal(report.pages.filter(p=>p.kind==="problem").length,675);assert.equal(report.pages.filter(p=>p.kind==="lesson").length,50);
 const manifest=JSON.parse(fs.readFileSync("dist/.vite/manifest.json","utf8"));
 function deps(key,seen=new Set()){if(seen.has(key))return seen;seen.add(key);for(const child of manifest[key]?.imports??[])deps(child,seen);return seen}
 const entry=[...deps("index.html")];assert(!entry.some(k=>/studyStore|DashboardPage|studyLessonManifest|sampleProblems|similarProblems|ProblemAnimationStage/.test(k)));
 const dashboard=[...deps("src/pages/DashboardPage.tsx")];assert(!dashboard.some(k=>/LessonFeature|ProblemAnimationStage|LessonRenderer/.test(k)));
 console.log("Edge/architecture: missing diagram, all seen diagnostic, invalid choice, double submit, clock reversal, reveal not correct, all-correct partial coverage, stale lesson, migrated exam, cross-tab unsaved conflict, invalid schema, private fragment/canonical, lazy dashboard without lesson scenes.");
}finally{await v.close()}
