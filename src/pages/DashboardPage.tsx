import {useLessonContinuity} from "../hooks/useLessonContinuity";
import {LessonContinuityCard} from "../components/lesson/LessonContinuityCard";
import { sampleProblems } from "../data/sampleProblems";
import { summarizeByCategory } from "../lib/problemUtils";
import { useLocalProgress } from "../hooks/useLocalProgress";
import { SiteHeader } from "../components/layout/SiteHeader";
import { SiteFooter } from "../components/layout/SiteFooter";
import { StudyPlanPanel } from "../components/study/StudyPlanPanel";

export function DashboardPage({ embedded = false }: { embedded?: boolean } = {}) {
  const lessons=useLessonContinuity();
  const Container = embedded ? "div" : "main";
  const Heading = embedded ? "h2" : "h1";
  const { progress, stats, resetProgress } = useLocalProgress(sampleProblems);
  const byCategory = summarizeByCategory(sampleProblems);

  return (
    <>
      {!embedded && <SiteHeader currentPage="dashboard" />}
      <Container className={embedded ? "fmj-interactive-body" : "fmj-page"}>
        {lessons&&<LessonContinuityCard lesson={lessons.resume} completed={lessons.completed} total={lessons.lessons.length}/>}
        <StudyPlanPanel/>
        <section className="fmj-page-heading">
          <p className="fmj-eyebrow">Dashboard</p>
          <Heading>Your bank progress.</Heading>
          <p>
            Your progress is saved on this browser.
          </p>
        </section>

        <section className="fmj-dashboard-stats">
          <article>
            <strong>{stats.percentSolved}%</strong>
            <span>Solved</span>
          </article>
          <article>
            <strong>{stats.solved}</strong>
            <span>Correctly solved</span>
          </article>
          <article>
            <strong>{stats.missed}</strong>
            <span>Missed</span>
          </article>
          <article>
            <strong>{stats.bookmarked}</strong>
            <span>Bookmarked</span>
          </article>
          <article>
            <strong>{stats.accuracy}%</strong>
            <span>Attempt accuracy</span>
          </article>
        </section>

        <section className="fmj-dashboard-grid">
          <article className="fmj-dashboard-card">
            <h2>Loaded content</h2>
            {byCategory.map(({ category, count }) => (
              <div key={category} className="fmj-topic-row">
                <span>{category}</span>
                <strong>{count}</strong>
              </div>
            ))}
          </article>

          <article className="fmj-dashboard-card">
            <h2>Recent attempts</h2>
            {progress.attempts.slice(0, 8).length === 0 && (
              <p>No attempts yet. Start a practice session to populate this.</p>
            )}
            {progress.attempts.slice(0, 8).map((attempt) => (
              <div key={`${attempt.problemId}-${attempt.attemptedAt}`} className="fmj-attempt-row">
                <span>{attempt.problemId}</span>
                <strong>{attempt.isCorrect ? "Correct" : "Missed"}</strong>
              </div>
            ))}
          </article>
        </section>

        <button type="button" className="fmj-reset-progress" onClick={()=>{if(window.confirm("Reset bank, lesson and quick-practice progress on this browser? Your study plan, exams and daily challenge will not be cleared."))resetProgress()}}>
          Reset local progress
        </button>
      </Container>
      {!embedded && <SiteFooter />}
    </>
  );
}
