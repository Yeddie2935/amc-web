import { sampleProblems } from "../data/sampleProblems.js";
import { getReviewedStatement, getReviewedWrittenSolution } from "../data/reviewedWrittenSolutions.js";
import overrides from "../seo/content-overrides.json" with { type: "json" };
import { DAILY_ORIGINALS, type DailyChallenge, type OriginalChallenge } from "./dailySchedule.js";
import type { Problem } from "../types/amc.js";

const bank=new Map(sampleProblems.map(p=>[p.id,p]));
const published=new Set(overrides.problemIds);
const descriptions: Readonly<Record<string, readonly string[]>>=overrides.diagramDescriptions;
export type DailyContent={problem:Problem; reviewPath:string; animationPath?:string; diagramDescriptions:readonly string[]};
export function dailyContent(challenge:DailyChallenge, originals:Readonly<Record<string,OriginalChallenge>>=DAILY_ORIGINALS): DailyContent|null {
 if(challenge.ref.source==="original")return Object.hasOwn(originals,challenge.ref.originalId)?originals[challenge.ref.originalId]:null;
 const id=challenge.ref.problemId,p=bank.get(id);
 if(!p||!published.has(id))return null;
 const reviewPath=`/problems/${id}#written-solution`;
 return {problem:{...p,statement:getReviewedStatement(p),solutionSteps:getReviewedWrittenSolution(p)},reviewPath,animationPath:p.animation||p.animationFrames?.length?`/problems/${id}#animated-explanation`:undefined,diagramDescriptions:descriptions[id]??[]};
}
