import type { Problem } from "../types/amc";
import approved from "../data/original-approved-papers.json";
import privatePreview from "../data/original-private-preview.json";
import studyLessonManifest from "../data/studyLessonManifest.json";
export type OriginalPaperRef={kind:"original";id:string;version:number};
export type OriginalVisualFrame={imageUrl:string;alt:string;narration:string};
export type OriginalVisualExplanation={title:string;frames:OriginalVisualFrame[]};
export type OriginalLessonMatch={lessonId:string;reason:string};
export type OriginalPaper={
 id:string;title:string;description:string;version:number;reviewState:"candidate"|"human-approved";problems:Problem[];
 diagramAlt:Record<string,string[]>;lessonMatches?:Record<string,OriginalLessonMatch[]>;visualExplanations?:Record<string,OriginalVisualExplanation>;humanSignoff?:{reviewer:string;approvedAt:string;contentDigest:string}
};
const object=(x:unknown):x is Record<string,any>=>!!x&&typeof x==="object"&&!Array.isArray(x);
const text=(x:unknown):x is string=>typeof x==="string"&&x.trim().length>0;
// Exact numeric-choice canonicalization detects obvious equivalent distractors
// (1/2, 0.50, 50%, mixed numbers, and a:b ratio notation). This is not a
// general symbolic algebra checker; the independent math review remains required.
export function originalChoiceKey(raw:string){
 const normalized=raw.trim().replace(/\s+/g," ").toLowerCase();
 const simple=normalized.replace(/−/g,"-").replace(/^\$/,"").replace(/°$/,"").replace(/(?<=\d),(?=\d{3}(?:\D|$))/g,"");
 if(simple.length>100)return "text:"+normalized;
 let n:bigint,d=1n;let m:RegExpMatchArray|null;
 if((m=simple.match(/^([+-]?)(\d+) (\d+)\s*\/\s*(\d+)$/))){
  d=BigInt(m[4]);if(!d)return "text:"+normalized;
  n=(BigInt(m[2])*d+BigInt(m[3]))*(m[1]==="-"?-1n:1n);
 }else if((m=simple.match(/^([+-]?\d+)\s*[/:]\s*([+-]?\d+)$/))){
  n=BigInt(m[1]);d=BigInt(m[2]);if(!d)return "text:"+normalized;
 }else if((m=simple.match(/^([+-]?)(\d*)(?:\.(\d+))?(%)?$/))&&(m[2]||m[3])){
  d=10n**BigInt(m[3]?.length??0);n=BigInt((m[2]||"0")+(m[3]??""))*(m[1]==="-"?-1n:1n);
  if(m[4])d*=100n;
 }else return "text:"+normalized;
 if(d<0n){d=-d;n=-n}
 let a=n<0n?-n:n,b=d;while(b){const r=a%b;a=b;b=r}
 return "rational:"+String(n/a)+"/"+String(d/a);
}
export const ORIGINAL_ID=/^mathinking-mock-[0-9]{3,}$/;
const categories=["Algebra","Geometry","Number Theory","Counting & Probability","Logic","Other"];
// No hidden runtime switch. Private JSON is substituted only by the local Vite
// serve plugin when explicitly supplied. Production imports only the empty file.
export function validateOriginalPapers(input:unknown,allowCandidate=false,lessonIds:ReadonlySet<string>=new Set(Object.keys(studyLessonManifest))):OriginalPaper[]{
 if(!Array.isArray(input))throw Error("Original registry must be an array");
 const versionIds=new Set<string>(),questionIds=new Set<string>();
 for(const paper of input){
  if(!object(paper)||!ORIGINAL_ID.test(paper.id)||!text(paper.title)||!text(paper.description)||!Number.isSafeInteger(paper.version)||paper.version<1)throw Error("Invalid original paper identity");
  const key=paper.id+"@"+paper.version;
  if(versionIds.has(key))throw Error("Duplicate original version: "+key);versionIds.add(key);
  if(paper.reviewState!=="human-approved"&&!(allowCandidate&&paper.reviewState==="candidate"))throw Error("Human sign-off required: "+key);
  if(paper.reviewState==="human-approved"&&(!object(paper.humanSignoff)||!text(paper.humanSignoff.reviewer)||!text(paper.humanSignoff.approvedAt)||!/^\d{4}-\d{2}-\d{2}/.test(paper.humanSignoff.approvedAt)||!/^([a-f0-9]{64})$/.test(paper.humanSignoff.contentDigest)))throw Error("Missing approval record: "+key);
  if(!Array.isArray(paper.problems)||paper.problems.length!==25||!object(paper.diagramAlt))throw Error("Expected exactly 25 original problems: "+key);
  let previous=0;
  for(let i=0;i<25;i++){
   const p=paper.problems[i],id=paper.id+(paper.version===1?"":"-v"+paper.version)+"-q"+String(i+1).padStart(2,"0");
   if(!object(p)||p.id!==id||questionIds.has(id)||p.sourceType!=="Original"||p.contest!=="Original"||p.license!=="Original"||p.sourceName!=="Mathinking"||p.year!==undefined||p.sourceUrl!==undefined||p.aopsUrl!==undefined||p.answerKeyUrl!==undefined||p.problemNumber!==i+1||!text(p.title)||!text(p.statement)||!categories.includes(p.category)||!text(p.subcategory)||!Array.isArray(p.tags)||!p.tags.every(text))throw Error("Invalid original problem: "+id);
   questionIds.add(id);
   if(!Number.isInteger(p.difficulty)||p.difficulty<1||p.difficulty>5||p.difficulty<previous)throw Error("Invalid difficulty progression: "+id);previous=p.difficulty;
   if(!Array.isArray(p.choices)||p.choices.length!==5||p.choices.some((x:any)=>!object(x)||!text(x.text))||p.choices.map((x:any)=>x.label).join("")!=="ABCDE"||new Set(p.choices.map((x:any)=>originalChoiceKey(x.text))).size!==5||!p.choices.some((x:any)=>x.label===p.answer))throw Error("Invalid choices or answer: "+id);
   if(!Array.isArray(p.hints)||!p.hints.length||!p.hints.every(text)||!Array.isArray(p.solutionSteps)||!p.solutionSteps.length||p.solutionSteps.some((x:any)=>!object(x)||!text(x.title)||!text(x.body)))throw Error("Missing hint or worked solution: "+id);
   if(p.animation||p.animationFrames)throw Error("Original animation must use a separately reviewed renderer; unsupported scene: "+id);
   const images=p.imageUrls??[],alternatives=paper.diagramAlt[id]??[];
   if(!Array.isArray(images)||!Array.isArray(alternatives)||images.length!==alternatives.length||!alternatives.every(text)||p.needsDiagram&&!images.length||images.some((x:any)=>typeof x!=="string"||!/^\/original-diagrams\/[\w/-]+\.(svg|png)$/.test(x)))throw Error("Missing or unsafe diagram metadata: "+id);
  }
  if(Object.keys(paper.diagramAlt).some(id=>!paper.problems.some((p:Problem)=>p.id===id)))throw Error("Unknown diagram ID: "+key);
  // Lesson matches are curated paper metadata, covered by the existing paper
  // digest/human sign-off. They cannot reference a different paper or invented lesson.
  if(paper.lessonMatches!==undefined){
   if(!object(paper.lessonMatches))throw Error("Invalid original lesson-match registry: "+key);
   for(const [id,matches] of Object.entries(paper.lessonMatches)){
    if(!paper.problems.some((p:Problem)=>p.id===id)||!Array.isArray(matches)||matches.length<1||matches.length>2||
      matches.some((m:any)=>!object(m)||!text(m.lessonId)||!lessonIds.has(m.lessonId)||!text(m.reason)||m.reason.length>500)||
      new Set(matches.map((m:any)=>m.lessonId)).size!==matches.length)throw Error("Invalid original lesson match: "+id);
   }
  }
  // A visual must use validated local stage images, explicitly reviewed with
  // the paper's digest. No answer-bearing visual is a prompt diagram.
  if(paper.visualExplanations!==undefined){
   if(!object(paper.visualExplanations))throw Error("Invalid original visual registry: "+key);
   const promptImages=new Set(paper.problems.flatMap((p:Problem)=>p.imageUrls??[]));
   for(const [id,visual] of Object.entries(paper.visualExplanations)){
    if(!paper.problems.some((p:Problem)=>p.id===id)||!object(visual)||!text(visual.title)||!Array.isArray(visual.frames)||visual.frames.length<2||visual.frames.length>10)throw Error("Invalid original visual: "+id);
    if(visual.frames.some((f:any)=>!object(f)||!text(f.alt)||!text(f.narration)||typeof f.imageUrl!=="string"||!/^\/original-diagrams\/[\w/-]+\.(svg|png)$/.test(f.imageUrl)||promptImages.has(f.imageUrl))||new Set(visual.frames.map((f:any)=>f.imageUrl)).size!==visual.frames.length)throw Error("Invalid or reused original visual frame: "+id);
   }
  }
 }
 return input as OriginalPaper[];
}
export const approvedOriginalPapers=validateOriginalPapers(approved);
export const privateOriginalPreview=validateOriginalPapers(privatePreview,true);
export const originalPapers:readonly OriginalPaper[]=[...approvedOriginalPapers,...privateOriginalPreview];
// Check cross-registry collisions without approving candidate content.
validateOriginalPapers(originalPapers,true);
const originalMatches=new Map<string,readonly OriginalLessonMatch[]>();
for(const paper of originalPapers)for(const [id,matches] of Object.entries(paper.lessonMatches??{}))originalMatches.set(id,matches);
export function originalLessonMatchesFor(problemId:string):readonly OriginalLessonMatch[]{return originalMatches.get(problemId)??[]}
export function originalQuestionLabel(problemId:string){
 const m=/^mathinking-mock-(\d+)(?:-v(\d+))?-q(\d{2})$/.exec(problemId);
 return m?`Original Mock ${Number(m[1])}, question ${Number(m[3])} (v${m[2]??1})`:problemId;
}
export function originalVisualForProblem(problemId:string){
 return originalPapers.find(p=>Object.hasOwn(p.visualExplanations??{},problemId))?.visualExplanations?.[problemId];
}

export const originalPaperKey=(ref:OriginalPaperRef)=>ref.id+"@"+ref.version;
export const originalPaperRef=(p:OriginalPaper):OriginalPaperRef=>({kind:"original",id:p.id,version:p.version});
export function getOriginalPaper(ref:unknown,papers=originalPapers){
 if(!object(ref)||ref.kind!=="original"||!ORIGINAL_ID.test(ref.id)||!Number.isSafeInteger(ref.version))return undefined;
 return papers.find(p=>p.id===ref.id&&p.version===ref.version);
}
export function latestOriginalPapers(papers=originalPapers){
 const map=new Map<string,OriginalPaper>();for(const p of papers)if((map.get(p.id)?.version??0)<p.version)map.set(p.id,p);
 return [...map.values()].sort((a,b)=>a.id.localeCompare(b.id));
}
export function originalHref(id?:string,mode?:"timed"|"untimed",version?:number){
 return "/exams?original="+encodeURIComponent(id??"browse")+(version?"&version="+version:"")+(mode?"&mode="+mode:"");
}
export function parseOriginalEntry(search:string,papers=originalPapers):{paper?:OriginalPaper;mode?:"timed"|"untimed";invalid:boolean}|null{
 const params=new URLSearchParams(search);if(!params.has("original"))return null;
 const ids=params.getAll("original"),versions=params.getAll("version"),modes=params.getAll("mode");
 if(ids.length!==1||versions.length>1||modes.length>1||params.has("year")||modes.some(x=>x!=="timed"&&x!=="untimed")||versions.some(x=>!/^\d+$/.test(x)||Number(x)<1)||ids[0]==="browse"&&versions.length)return {invalid:true};
 const mode=modes[0] as "timed"|"untimed"|undefined;
 if(ids[0]==="browse")return {invalid:false,mode};
 const paper=versions.length?getOriginalPaper({kind:"original",id:ids[0],version:Number(versions[0])},papers):latestOriginalPapers(papers).find(p=>p.id===ids[0]);
 return paper?{paper,mode,invalid:false}:{invalid:true};
}
