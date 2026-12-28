import { useMemo, useState } from "react";
import { scoreExam, type ExamOutcome } from "../../lib/examReport";
import { formatDuration, type ExamAttempt } from "../../lib/examEngine";
import { examBank } from "../../lib/examData";
import {WrittenSolution} from "../problem/WrittenSolution";
import {OriginalVisualExplanation} from "./OriginalVisualExplanation";
import {getOriginalPaper,originalHref} from "../../lib/originalPaperRegistry";
import type {OriginalAttempt} from "../../lib/originalExamStore";
import { recommendExamNext } from "../../lib/examRecommendations";

const outcomeLabel:Record<ExamOutcome,string>={correct:"Correct",incorrect:"Incorrect",unanswered:"Unanswered"};
export function ExamResults({attempt,onNewExam}:{attempt:ExamAttempt|OriginalAttempt;onNewExam?:()=>void}){
  const paper="paper" in attempt?getOriginalPaper(attempt.paper):undefined;
  const year="year" in attempt?attempt.year:null;
  const title=paper?paper.title+" · v"+paper.version:year+" AMC 8";
  const report=useMemo(()=>scoreExam(attempt,paper?.problems??examBank.get(year!)!),[attempt,paper,year]);
  const next=useMemo(()=>recommendExamNext(report,year),[report,year]);
  const [filter,setFilter]=useState<"all"|"review">("all");
  const rows=report.outcomes.filter(row=>filter==="all"||row.outcome!=="correct");
  return <section className="fmj-exam-results" aria-label="Exam results">
    <div className="fmj-exam-results-top"><div><p className="fmj-eyebrow">{attempt.reason==="timeout"?"Time is up · submitted automatically":"Exam complete"}</p><h2>{title} results</h2>{paper&&<p className="fmj-exam-note">Mathinking Original • AMC 8-style practice{paper.reviewState==="candidate"?" · private editorial candidate":""}</p>}<p className="fmj-exam-note">{attempt.mode==="timed"?"Timed exam":"Untimed rehearsal"} · {formatDuration(report.elapsed)} elapsed</p></div>{onNewExam&&<div className="fmj-exam-result-actions"><a href="#exam-history">Exam history ↓</a><button className="fmj-exam-action" onClick={onNewExam}>Choose another exam</button></div>}</div>
    <div className="fmj-exam-score-layout">
      <section className="fmj-exam-panel"><p className="fmj-eyebrow">Practice score</p><div className="fmj-exam-score">{report.correct}<small> / {report.total}</small></div><p className="fmj-exam-note">One point per correct answer. This is your practice result, not an official contest score or predicted award.</p><div className="fmj-exam-score-stats">
        {([["Correct",report.correct,"correct"],["Incorrect",report.incorrect,"incorrect"],["Unanswered",report.unanswered,"unanswered"]] as const).map(([label,value,key])=><div key={key}><strong className={`fmj-exam-outcome-${key}`}>{value}</strong><small>{label}</small></div>)}
      </div><div className="fmj-exam-plan-callout"><h3>Turn your score into a study plan</h3><p>Use your performance to choose targeted lessons, practice, and a follow-up exam.</p><a className="fmj-study-exam-cta" href={`/dashboard#study-exam=${encodeURIComponent(attempt.attemptId)}`}>Build my study plan →</a></div></section>
      <section className="fmj-exam-panel"><h2>Performance by topic</h2><ul className="fmj-exam-topic-list">{report.topics.map(t=><li key={t.category}><div><strong>{t.category}</strong><span>{t.correct}/{t.total} correct</span></div><div className="fmj-exam-topic-bar" aria-hidden="true"><i style={{width:`${t.correct/t.total*100}%`}}/><b style={{width:`${t.incorrect/t.total*100}%`}}/></div><small>{t.incorrect} incorrect · {t.unanswered} unanswered</small></li>)}</ul><p className="fmj-exam-note">Topic labels reflect this paper's problems. A small number of questions is only a starting point for review, not evidence of mastery or weakness.</p></section>
    </div>
    <section className="fmj-exam-panel fmj-exam-next" aria-labelledby="exam-next-heading">
      <h2 id="exam-next-heading">What to do next</h2>
      {next.kind==="perfect"?<><p>You answered every question correctly. Try a different paper or a harder practice set to challenge yourself.</p><div className="fmj-exam-review-links">{onNewExam&&<button className="fmj-exam-action" onClick={onNewExam}>Choose another exam</button>}<a href="/practice?difficulty=5" target="_blank" rel="noopener">Explore level 5 practice ↗</a></div></>:next.kind==="insufficient"?<><p>There aren't enough attempted questions to draw useful topic conclusions. Try another paper, or an untimed rehearsal, and review the questions you skipped.</p>{onNewExam&&<button className="fmj-exam-action" onClick={onNewExam}>Choose another exam</button>}</>:<>
        <p>Start with questions you missed or skipped. These suggestions are based on this paper, not a diagnosis of your overall ability; a skipped question may simply reflect time pressure.</p>
        {!!next.lessons.length&&<><h3>Suggested lessons</h3><ul className="fmj-exam-next-list">{next.lessons.map(l=><li key={l.id}><a href={`/learn/${l.id}`} target="_blank" rel="noopener">{l.title} ↗</a><small>Question {l.sourceQuestion} · {l.reason}</small></li>)}</ul></>}
        {!next.lessons.length&&<p className="fmj-exam-note">No sufficiently specific approved lesson matches were found for these questions. Review their worked solutions first.</p>}
        {!!next.practice.length&&<><h3>Targeted practice set · {next.practice.length} questions</h3><p className="fmj-exam-note">Each is a distinct archive question outside the exam you just took.</p><ol className="fmj-exam-next-list">{next.practice.map(p=><li key={p.id}><a href={`/problems/${p.id}`} target="_blank" rel="noopener">{p.year} AMC 8 Problem {p.problemNumber} ↗</a><small>Related to question {p.sourceQuestion} · {p.reason} · {p.category}</small></li>)}</ol></>}
        {!next.practice.length&&<p className="fmj-exam-note">No distinct matching questions were found. Try another exam instead.</p>}
      </>}
    </section>
    <section className="fmj-exam-panel fmj-exam-review"><div className="fmj-exam-review-top"><h2>Review questions</h2><label>Show <select value={filter} onChange={e=>setFilter(e.target.value as "all"|"review")}><option value="all">All 25</option><option value="review">Incorrect and unanswered</option></select></label></div>
    {rows.length===0?<p>All questions were answered correctly!</p>:<ol className="fmj-exam-review-rows">{rows.map(({problem,chosen,outcome})=><li key={problem.id}><details><summary><span>Question {problem.problemNumber} <small>{problem.category}</small></span><strong className={`fmj-exam-outcome-${outcome}`}>{outcomeLabel[outcome]}</strong></summary><div className="fmj-exam-review-body"><p>Your answer: <strong>{chosen?problem.choices?.find(c=>c.label===chosen)?.label+". "+problem.choices?.find(c=>c.label===chosen)?.text:"Not answered"}</strong></p><p>Correct answer: <strong>{problem.answer}. {problem.choices?.find(c=>c.label===problem.answer)?.text}</strong></p>{paper?<><p>{problem.statement}</p>{problem.imageUrls?.map((src,i)=><img key={src} src={src} alt={paper.diagramAlt[problem.id]?.[i]} className="fmj-original-review-image"/>)}{paper.visualExplanations?.[problem.id]&&<OriginalVisualExplanation visual={paper.visualExplanations[problem.id]}/>}<details className="fmj-public-details"><summary>Read the step-by-step solution</summary><WrittenSolution problem={problem}/></details></>:<div className="fmj-exam-review-links">{(problem.animation||problem.animationFrames?.length)&&<a className="fmj-review-animation-link" href={`/problems/${problem.id}#animated-explanation`} target="_blank" rel="noopener">▶ Watch animated explanation ↗</a>}<a href={`/problems/${problem.id}#written-solution`} target="_blank" rel="noopener">Written solution ↗</a></div>}</div></details></li>)}</ol>}
    </section>
  </section>;
}
