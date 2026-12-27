import type { Problem } from "../types/amc";
import { elapsedSeconds, EXAM_LENGTH, type ExamAttemptCore } from "./examEngine";

export type ExamOutcome = "correct" | "incorrect" | "unanswered";
export function scoreExam(attempt: ExamAttemptCore, questions: readonly Problem[]) {
  if (attempt.submittedAt===null) throw Error("Exam results are available only after submission.");
  if(questions.length!==EXAM_LENGTH||questions.some((q,i)=>q.id!==attempt.questionIds[i]))throw Error("Exam questions changed.");
  const outcomes=questions.map(problem=>{
    const chosen=attempt.answers[problem.id]??null;
    const outcome:ExamOutcome=chosen===null?"unanswered":chosen===problem.answer?"correct":"incorrect";
    return {problem,chosen,outcome};
  });
  const correct=outcomes.filter(o=>o.outcome==="correct").length;
  const incorrect=outcomes.filter(o=>o.outcome==="incorrect").length;
  const unanswered=outcomes.filter(o=>o.outcome==="unanswered").length;
  const topics=[...new Set(questions.map(q=>q.category))].sort().map(category=>{
    const rows=outcomes.filter(o=>o.problem.category===category);
    return {category,total:rows.length,correct:rows.filter(o=>o.outcome==="correct").length,incorrect:rows.filter(o=>o.outcome==="incorrect").length,unanswered:rows.filter(o=>o.outcome==="unanswered").length};
  });
  return {correct,incorrect,unanswered,total:EXAM_LENGTH,elapsed:elapsedSeconds(attempt,attempt.submittedAt),outcomes,topics};
}
export type ExamReport = ReturnType<typeof scoreExam>;
