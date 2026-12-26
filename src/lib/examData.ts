import { sampleProblems } from "../data/sampleProblems";
import { buildExamBank } from "./examEngine";

export const examBank = buildExamBank(sampleProblems);
export const examYears = [...examBank.keys()].sort((a,b) => b-a);
