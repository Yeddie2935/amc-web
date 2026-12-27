import type { Problem } from "../types/amc";
import { curriculumProblemMappings } from "../data/curriculum/problemMappings";
import { curriculumById } from "../data/curriculum";
import { sampleProblems } from "../data/sampleProblems";
import reviewedMatches from "../data/similarProblems.json";
import { originalLessonMatchesFor } from "./originalPaperRegistry";
import type { ExamReport } from "./examReport";

const bank = new Map(sampleProblems.map(p=>[p.id,p]));
const similar: Readonly<Record<string,string|null|undefined>> = reviewedMatches;
const approvedMappings = curriculumProblemMappings.filter(m=>m.reviewStatus==="approved");
const mapped=(m:typeof approvedMappings[number])=>[m.bestBankCandidate?.problemId,...m.additionalBankCandidates.map(c=>c.problemId)].filter((id):id is string=>!!id);
type LessonPick = {id:string;title:string;sourceQuestion:number;reason:string};
type PracticePick = {id:string;year:number;problemNumber:number;category:string;sourceQuestion:number;reason:string};

export function recommendExamNext(report:ExamReport,year:number|null) {
  const misses=report.outcomes.filter(o=>o.outcome!=="correct");
  const alternativeYears=[...new Set(sampleProblems.filter(p=>p.contest==="AMC 8"&&p.year!==year).map(p=>p.year!))].sort((a,b)=>b-a);
  if(!misses.length)return {kind:"perfect" as const,lessons:[] as LessonPick[],practice:[] as PracticePick[],alternativeYear:alternativeYears[0]};
  if(report.correct+report.incorrect<5)return {kind:"insufficient" as const,lessons:[] as LessonPick[],practice:[] as PracticePick[],alternativeYear:alternativeYears[0]};
  const ordered=[...misses].sort((a,b)=>Number(a.outcome==="unanswered")-Number(b.outcome==="unanswered")||a.problem.problemNumber!-b.problem.problemNumber!);
  const examIds=new Set(report.outcomes.map(o=>o.problem.id));
  const lessonScores=new Map<string,{pick:LessonPick;weight:number;explicit:number}>();
  for(const {problem:p} of ordered){
    for(const m of originalLessonMatchesFor(p.id)){
      const l=curriculumById[m.lessonId];if(!l)continue;
      const previous=lessonScores.get(m.lessonId);
      const pick={id:m.lessonId,title:l.title,sourceQuestion:p.problemNumber!,reason:`Reviewed Mathinking Original match: ${m.reason}`};
      lessonScores.set(m.lessonId,{pick:previous?.explicit?previous.pick:pick,weight:(previous?.weight??0)+6,explicit:(previous?.explicit??0)+1});
    }
    for(const m of approvedMappings){
      const candidates=mapped(m);
      const match=candidates.includes(p.id)?3:candidates.includes(similar[p.id]??"")?2:candidates.some(id=>{const c=bank.get(id);return c&&p.subcategory&&c.category===p.category&&c.subcategory===p.subcategory})?1:0;
      if(!match||!curriculumById[m.lessonId])continue;
      const previous=lessonScores.get(m.lessonId);
      const reason=match===3?"This lesson has an approved mapping to this question.":match===2?"This lesson maps to a reviewed similar question.":"An approved lesson example shares this question’s topic and subtopic.";
      const pick={id:m.lessonId,title:curriculumById[m.lessonId].title,sourceQuestion:p.problemNumber!,reason};
      lessonScores.set(m.lessonId,{pick:previous&&(previous.explicit||previous.weight>=match)?previous.pick:pick,weight:(previous?.weight??0)+match,explicit:previous?.explicit??0});
    }
  }
  const lessons=[...lessonScores.values()].sort((a,b)=>b.explicit-a.explicit||b.weight-a.weight||a.pick.id.localeCompare(b.pick.id)).slice(0,3).map(x=>x.pick);
  const practice:PracticePick[]=[];
  const candidateIds=new Set<string>();
  function add(p:Problem,c:Problem|undefined,reason:string){
    if(!c||practice.length>=5||examIds.has(c.id)||candidateIds.has(c.id)||c.contest!=="AMC 8"||!c.year||!c.problemNumber)return;
    candidateIds.add(c.id);practice.push({id:c.id,year:c.year,problemNumber:c.problemNumber,category:c.category,sourceQuestion:p.problemNumber!,reason});
  }
  // Start with hand-reviewed similar links, then precise topic/subtopic
  // matches. Broader category matches are clearly labeled, not claims of skill equivalence.
  for(const {problem:p} of ordered){const id=similar[p.id];if(id)add(p,bank.get(id),"Reviewed similar problem");}
  for(const {problem:p} of ordered){
    if(practice.length>=5)break;
    if(p.contest==="Original"){
      const matched=originalLessonMatchesFor(p.id).flatMap(m=>approvedMappings.filter(a=>a.lessonId===m.lessonId).flatMap(a=>mapped(a).map(id=>({c:bank.get(id),m}))));
      matched.sort((a,b)=>Math.abs((a.c?.difficulty??0)-p.difficulty)-Math.abs((b.c?.difficulty??0)-p.difficulty));
      const best=matched.find(x=>x.c?.contest==="AMC 8"&&x.c.category===p.category&&!examIds.has(x.c.id)&&!candidateIds.has(x.c.id));
      if(best){add(p,best.c,`Approved archive example in ${curriculumById[best.m.lessonId].title}: ${best.m.reason}`);continue;}
    }
    const candidates=sampleProblems.filter(c=>c.contest==="AMC 8"&&!examIds.has(c.id)&&!candidateIds.has(c.id)&&c.category===p.category&&(p.contest!=="Original"||!!p.subcategory&&p.subcategory===c.subcategory)&&(p.category!=="Other"||!!p.subcategory&&p.subcategory===c.subcategory));
    candidates.sort((a,b)=>Number(b.subcategory===p.subcategory)-Number(a.subcategory===p.subcategory)||Math.abs(a.difficulty-p.difficulty)-Math.abs(b.difficulty-p.difficulty)||b.year!-a.year!||a.problemNumber!-b.problemNumber!);
    const c=candidates[0];if(c)add(p,c,p.subcategory&&p.subcategory===c.subcategory?"Matching topic and subtopic":"Same broad topic");
  }
  return {kind:"targeted" as const,lessons,practice,alternativeYear:alternativeYears[0]};
}
