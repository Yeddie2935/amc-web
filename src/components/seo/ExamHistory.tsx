import { useMemo } from "react";
import { examBank } from "../../lib/examData";
import { scoreExam } from "../../lib/examReport";
import { formatDuration, type ExamAttempt } from "../../lib/examEngine";

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" });

function completedDate(attempt: ExamAttempt) {
  const date = new Date(attempt.submittedAt!);
  return Number.isFinite(date.getTime()) ? dateFormat.format(date) : "Completion date unavailable";
}

export function ExamHistory({ attempts, onReview, onClear }: {
  attempts: readonly ExamAttempt[];
  onReview: (id: string) => void;
  onClear?: () => void;
}) {
  const rows = useMemo(() => attempts.map(attempt => ({
    attempt, report: scoreExam(attempt, examBank.get(attempt.year)!),
  })), [attempts]);
  const best = rows.length ? Math.max(...rows.map(row => row.report.correct)) : 0;
  return <section className="fmj-exam-panel fmj-exam-history" id="exam-history" aria-labelledby="exam-history-heading">
    <div className="fmj-exam-history-heading">
      <h2 id="exam-history-heading" tabIndex={-1}>Exam history</h2>
      {!!rows.length && onClear && <button className="fmj-exam-action" onClick={onClear}>Clear history</button>}
    </div>
    {!rows.length ? <p className="fmj-exam-note">Complete your first exam to start tracking your scores here.</p> : <>
      <div className="fmj-exam-history-stats">
        <div><strong>{rows.length}</strong><small>Completed exams</small></div>
        <div><strong>{rows[0].report.correct} / 25</strong><small>Latest score</small></div>
        <div><strong>{best} / 25</strong><small>Best score</small></div>
      </div>
      <ol className="fmj-exam-history-list">
        {rows.map(({ attempt, report }) => <li key={attempt.attemptId}>
          <div className="fmj-exam-history-details">
            <strong>{attempt.year} AMC 8</strong>
            <small>{attempt.mode === "timed" ? "Timed" : "Untimed"} · {formatDuration(report.elapsed)} elapsed</small>
            <small>{completedDate(attempt)}</small>
          </div>
          <strong className="fmj-exam-history-score">{report.correct}<small> / 25</small></strong>
          <button className="fmj-exam-action" aria-label={`Review ${attempt.year} AMC 8, ${completedDate(attempt)}`} onClick={() => onReview(attempt.attemptId)}>Review results</button>
        </li>)}
      </ol>
      <p className="fmj-exam-note">Scores use the current answer key. Different years and exam modes may vary in difficulty.</p>
    </>}
    <p className="fmj-exam-note">History is saved on this browser only. No account required.</p>
  </section>;
}
