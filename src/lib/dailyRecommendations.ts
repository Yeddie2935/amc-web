import { curriculumProblemMappings } from "../data/curriculum/problemMappings";
import { curriculumById } from "../data/curriculum";
import { getSimilarProblemLink } from "./similarProblemLinks";
import type { DailyChallenge } from "./dailySchedule";
export function dailyRecommendations(challenge:DailyChallenge){
 if(challenge.ref.source!=="archive")return {};
 const id=challenge.ref.problemId;
 const mapping=curriculumProblemMappings.find(m=>m.reviewStatus==="approved"&&(m.bestBankCandidate?.problemId===id||m.additionalBankCandidates.some(p=>p.problemId===id)));
 const node=mapping?curriculumById[mapping.lessonId]:null;
 return {practice:getSimilarProblemLink(id),lesson:node?{path:`/learn/${mapping!.lessonId}`,label:node.title}:undefined};
}
