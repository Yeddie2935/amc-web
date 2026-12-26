import { sampleProblems } from "../data/sampleProblems";
import { getReviewedStatement, getReviewedWrittenSolution } from "../data/reviewedWrittenSolutions";
import overrides from "../seo/content-overrides.json";
import manifest from "../data/studyLessonManifest.json";
import { curriculumProblemMappings } from "../data/curriculum/problemMappings";
import reviewedSimilar from "../data/similarProblems.json";
import type { Problem } from "../types/amc";
export type StudyLesson={title:string;minutes:number;beatIds:readonly string[];bankIds:readonly string[]};
export type StudyCatalog={bank:ReadonlyMap<string,Problem>;lessons:Readonly<Record<string,StudyLesson>>;mappings:ReadonlyMap<string,readonly string[]>;similar:Readonly<Record<string,string|null|undefined>>};
const descriptions:Readonly<Record<string,readonly string[]>>=overrides.diagramDescriptions;
const published=new Set(overrides.problemIds);
export function isStudyProblem(p:Problem,diagrams:Readonly<Record<string,readonly string[]>>=descriptions){
 return p.contest==="AMC 8"&&published.has(p.id)&&!!p.statement&&p.choices?.map(c=>c.label).join("")==="ABCDE"&&p.choices.every(c=>!!c.text)&&p.choices.some(c=>c.label===p.answer)&&!!getReviewedWrittenSolution(p).length&&(!p.needsDiagram||!!p.imageUrls?.length)&&(!p.imageUrls?.length||p.imageUrls.every((_,i)=>!!diagrams[p.id]?.[i]));
}
const bank=new Map(sampleProblems.filter(p=>isStudyProblem(p)).map(p=>[p.id,p]));
const lessons:Readonly<Record<string,StudyLesson>>=manifest;
const mappings=new Map<string,readonly string[]>(curriculumProblemMappings.filter(m=>m.reviewStatus==="approved"&&Object.hasOwn(lessons,m.lessonId)).map(m=>[m.lessonId,[...new Set([m.bestBankCandidate?.problemId,...m.additionalBankCandidates.map(c=>c.problemId)].filter((id):id is string=>!!id&&bank.has(id)))]]));
export const studyCatalog:StudyCatalog={bank,lessons,mappings,similar:reviewedSimilar};
export function studyProblem(id:string,catalog=studyCatalog){
 const p=catalog.bank.get(id);return p?{...p,statement:getReviewedStatement(p),solutionSteps:getReviewedWrittenSolution(p)}:undefined;
}
export function studyDiagrams(id:string){return descriptions[id]??[]}
export const studyCategories=(catalog=studyCatalog)=>[...new Set([...catalog.bank.values()].map(p=>p.category))].sort();
