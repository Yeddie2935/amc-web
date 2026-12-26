import React,{useEffect,useState} from "react";
import {createRoot} from "react-dom/client";
import {DashboardPage} from "../src/pages/DashboardPage";
import {ExamPage} from "../src/pages/ExamPage";
import LessonFeature from "../src/components/seo/LessonFeature";
import {getLessonBundle} from "../src/data/lessons";
import {sampleProblems} from "../src/data/sampleProblems";
import {examBank} from "../src/lib/examData";
import {newExamAttempt,changeAttempt,finishAttempt,type ExamChoice} from "../src/lib/examEngine";
import {chooseDiagnostic,newRun,changeRun} from "../src/lib/studyEvidence";
import {emptyStudy,saveStudy,STUDY_KEY} from "../src/lib/studyStore";
import {EXAM_HISTORY_KEY,saveExamHistory} from "../src/lib/examHistory";
import {SiteHeader} from "../src/components/layout/SiteHeader";
import {SiteFooter} from "../src/components/layout/SiteFooter";
import {SITE} from "../src/seo/site";
import "../src/styles/amcComponents.css";
import "../src/styles/amcDiagramPatch.css";
import "../src/styles/fmjAnimations.css";
import "../src/styles/fmjScalablePlatform.css";
import "../src/styles/fmjAnimationFix.css";
import "../src/styles/seoPages.css";
const diagrams=(window as Window&{__STUDY_DIAGRAMS__?:Record<string,string>}).__STUDY_DIAGRAMS__??{};
for(const p of sampleProblems)if(p.imageUrls)p.imageUrls=p.imageUrls.map(url=>diagrams[url]??url);
const bank=new Map(sampleProblems.map(p=>[p.id,p]));
// Preview-local, scenario-isolated storage. Never touch live-site or other
// preview keys. File-origin browsers may deny localStorage; use memory then.
let underlying:Storage|undefined;try{underlying=window.localStorage;underlying.getItem("mathinking-diagnostic-timing-preview-mode")}catch{}
let mode="timing";try{const saved=underlying?.getItem("mathinking-diagnostic-timing-preview-mode");if(saved==="exam"||saved==="new"||saved==="timing")mode=saved}catch{}
const memory=new Map<string,string>();
const prefix=()=>`mathinking-diagnostic-timing-preview:${mode}:`;
function keys(){let result:string[]=[];try{if(underlying)for(let i=0;i<underlying.length;i++){const k=underlying.key(i);if(k?.startsWith(prefix()))result.push(k.slice(prefix().length))}}catch{}return [...new Set([...result,...[...memory.keys()].filter(k=>k.startsWith(prefix())).map(k=>k.slice(prefix().length))])]}
const privateStore={get length(){return keys().length},key:(i:number)=>keys()[i]??null,getItem(k:string){const key=prefix()+k;if(memory.has(key))return memory.get(key)!;try{return underlying?.getItem(key)??null}catch{return null}},setItem(k:string,v:string){const key=prefix()+k;memory.set(key,String(v));try{underlying?.setItem(key,String(v))}catch{}},removeItem(k:string){const key=prefix()+k;memory.delete(key);try{underlying?.removeItem(key)}catch{}},clear(){for(const k of keys())this.removeItem(k)}};
Object.defineProperty(window,"localStorage",{configurable:true,value:privateStore});
function seedExam(){
 if(mode==="timing"){
  if(privateStore.getItem(STUDY_KEY))return;
  const now=Date.now()-600000, d=chooseDiagnostic(new Set()),wrongCategory=bank.get(d.ids[0])!.category,slowCategory=bank.get(d.ids[1])!.category;
  let r=newRun("preview-timing","diagnostic",d.ids,[],now);
  for(let i=0;i<d.ids.length;i++){
   const id=d.ids[i],p=bank.get(id)!;r=changeRun(r,{kind:"navigate",index:i},now+1);
   r=changeRun(r,{kind:"time",id,elapsedMs:Math.round(r.timing!.questions[id].benchmarkMs*(p.category===slowCategory?2.4:0.8))},now+2);
   const choice=p.category===wrongCategory&&i===0?p.choices!.find(c=>c.label!==p.answer)!.label:p.answer;
   r=changeRun(r,{kind:"choice",choice:choice as ExamChoice},now+3);r=changeRun(r,{kind:"record"},now+4);
  }
  r=changeRun(r,{kind:"finish"},now+5);saveStudy(privateStore,{...emptyStudy(),diagnostic:r});return;
 }
 if(mode!=="exam"||privateStore.getItem(EXAM_HISTORY_KEY))return;
 const now=Date.now(),year=2025,qs=examBank.get(year)!;
 let a=newExamAttempt(year,"untimed",examBank,now-60000,"preview-example-2025");
 for(const [i,p] of qs.entries()){
  if(i>=21)continue;
  const chosen=(p.category==="Geometry"||p.category==="Counting & Probability"&&i%2===0)?p.choices!.find(c=>c.label!==p.answer)!.label:p.answer;
  a=changeAttempt(a,{type:"answer",id:p.id,choice:chosen as ExamChoice},now-30000);
 }
 a=finishAttempt(a,now-20000);
 saveExamHistory(privateStore,[a]);
}
seedExam();
if(mode==="timing"&&!location.hash)history.replaceState(null,"","#study-diagnostic");
type Route={kind:"dashboard"|"exam"}|{kind:"lesson";id:string};
function routeFromHash():Route{
 const hash=window.location.hash;
 const lesson=/^#preview-lesson=([A-Z]\d+)$/.exec(hash);if(lesson&&getLessonBundle(lesson[1]))return {kind:"lesson",id:lesson[1]};
 if(hash==="#preview-exams"||hash==="#exam-history"||hash.startsWith("#study-followup="))return {kind:"exam"};
 return {kind:"dashboard"};
}
function navigate(hash:string){try{window.history.pushState(null,"",location.href.split("#")[0]+hash)}catch{location.hash=hash};window.dispatchEvent(new HashChangeEvent("hashchange"))}
function Intro(){return <section className="fmj-study-card" style={{marginBottom:16}}><h1 style={{fontSize:"1.6rem",margin:"0 0 8px"}}>Mathinking diagnostic timing — private review</h1><p>This standalone preview uses real archive questions, actual existing interactive lesson bundles, the exam simulator and the study plan dashboard. No analytics. Example diagnostic times and scores are synthetic QA fixtures, not measured student data. Select New student to try live foreground timing.</p></section>}
function Preview(){
 const [scenario,setScenario]=useState(mode),[route,setRoute]=useState(routeFromHash),[generation,setGeneration]=useState(0);
 useEffect(()=>{
  const change=()=>{setRoute(routeFromHash());window.scrollTo({top:0})};
  function link(e:MouseEvent){
   const a=(e.target as HTMLElement)?.closest("a[href]") as HTMLAnchorElement|null;if(!a)return;
   const href=a.getAttribute("href")??"";if(!href.startsWith("/")||href.startsWith("//"))return;
   if(href.startsWith("/dashboard")){e.preventDefault();navigate(href.includes("#")?href.slice(href.indexOf("#")):"#study-plan")}
   else if(href.startsWith("/exams")){e.preventDefault();navigate(href.includes("#")?href.slice(href.indexOf("#")):"#preview-exams")}
   else if(/^\/learn\/[A-Z]\d+/.test(href)){e.preventDefault();navigate("#preview-lesson="+href.split(/[?#]/)[0].split("/").at(-1))}
   else{e.preventDefault();window.open(SITE.origin+href,"_blank","noopener")}
  }
  window.addEventListener("hashchange",change);window.addEventListener("popstate",change);document.addEventListener("click",link);
  return()=>{window.removeEventListener("hashchange",change);window.removeEventListener("popstate",change);document.removeEventListener("click",link)};
 },[]);
 function change(value:string){mode=value;try{underlying?.setItem("mathinking-diagnostic-timing-preview-mode",mode)}catch{}seedExam();navigate(mode==="exam"?"#study-exam=preview-example-2025":mode==="timing"?"#study-diagnostic":"#study-plan");setScenario(value);setGeneration(g=>g+1)}
 const lesson=route.kind==="lesson"?getLessonBundle(route.id):undefined;
 if(lesson)for(const item of lesson.generatedProblemArtifacts){const p=item.problem;if(p.imageUrls)p.imageUrls=p.imageUrls.map(url=>diagrams[url]??url)}
 const ids=lesson?new Set(lesson.lesson.beats.filter(b=>b.kind==="problem"&&b.source==="bank").map(b=>(b as {problemId:string}).problemId)):new Set<string>();
 return <><SiteHeader currentPage={route.kind==="exam"?"exams":route.kind==="lesson"?"learn":"dashboard"}/><main className="fmj-page fmj-public-page"><div className="fmj-study"><Intro/><div className="fmj-study-card"><label><strong>Review scenario </strong><select value={scenario} onChange={e=>change(e.target.value)}><option value="timing">Example completed diagnostic — synthetic timing</option><option value="new">New student — start from scratch</option><option value="exam">Example completed exam — synthetic score</option></select></label><div className="fmj-study-actions"><a className="fmj-study-secondary" href="/dashboard#study-plan">Study dashboard</a><a className="fmj-study-secondary" href="/exams">Practice exams</a><button className="fmj-study-secondary" onClick={()=>{if(window.confirm("Reset only this preview scenario?")){privateStore.clear();seedExam();navigate(mode==="exam"?"#study-exam=preview-example-2025":mode==="timing"?"#study-diagnostic":"#study-plan");setGeneration(g=>g+1)}}}>Reset preview scenario</button></div><p className="fmj-study-note">Preview progress is local; existing public solution links open the site only when you choose them.</p></div></div>
 <div key={scenario+"-"+generation+"-"+(route.kind==="lesson"?route.id:route.kind)}>{route.kind==="dashboard"?<DashboardPage embedded/>:route.kind==="exam"?<ExamPage/>:lesson?<><p><a href="/dashboard#study-plan">← Back to study plan</a></p><LessonFeature bundle={{lesson:lesson.lesson,generatedProblemArtifacts:lesson.generatedProblemArtifacts,bankProblems:[...ids].map(id=>bank.get(id)!).filter(Boolean)}}/></>:<p>Lesson unavailable.</p>}</div>
 </main><SiteFooter/></>;
}
createRoot(document.getElementById("root")!).render(<Preview/>);
