import {useLessonContinuity} from "../hooks/useLessonContinuity";
import {LessonContinuityCard} from "../components/lesson/LessonContinuityCard";
import { SiteHeader } from "../components/layout/SiteHeader";
import { SiteFooter } from "../components/layout/SiteFooter";
import { curriculumMeta, curriculumNodes } from "../data/curriculum";

function lessonTypeLabel(type: "foundation" | "technique" | "connector") {
  if (type === "foundation") return "Foundation";
  if (type === "technique") return "Technique";
  return "Connector";
}

export function LearnPage() {
  const summary=useLessonContinuity();
  const progressById=new Map(summary?.lessons.map(l=>[l.id,l]));

  return (
    <>
      <SiteHeader currentPage="learn" />
      <main className="fmj-page">
        <section className="fmj-page-heading">
          <p className="fmj-eyebrow">Learn</p>
          <h1>Explore all {curriculumNodes.length} lessons.</h1>
          <p>
            Work through the full Mathinking curriculum, from core quantitative
            reasoning to contest-math techniques and problem-solving strategy.
            Choose any lesson below to open its interactive investigation.
          </p>
        </section>

        {summary&&<LessonContinuityCard lesson={summary.resume} completed={summary.completed} total={curriculumNodes.length}/>}
        <p><a className="fmj-topic-secondary" href="/topics">Find lessons and practice by math topic →</a></p>

        {curriculumMeta.strandOrder.map((strand) => {
          const lessons = curriculumNodes.filter((node) => node.strand === strand);
          const sectionId = `learn-${strand}`;

          return (
            <section key={strand} aria-labelledby={sectionId}>
              <div className="fmj-page-heading">
                <p className="fmj-eyebrow">
                  {lessons.length} lesson{lessons.length === 1 ? "" : "s"}
                </p>
                <h2 id={sectionId}>{curriculumMeta.strandLabels[strand]}</h2>
              </div>

              <div className="fmj-learn-grid">
                {lessons.map((lesson) => {
                  const progress=progressById.get(lesson.id);
                  const partial=progress&&progress.completed>0&&progress.completed<progress.total;
                  return (
                  <div
                    key={lesson.id}
                    className="fmj-learn-card fmj-learn-card-link"
                  >
                    <a href={`/learn/${lesson.id}${partial?"#resume-lesson":""}`}><strong>
                      {lesson.id} · {lesson.title}
                    </strong></a>
                    <p>{lesson.coreInsight}</p>
                    {progress&&progress.completed>0&&<div className="fmj-lesson-card-progress">{partial?`${progress.completed}/${progress.total} steps completed`:"Lesson complete"}<progress value={progress.completed} max={progress.total} aria-label={lesson.title+" completed steps"}/></div>}
                    <span>
                      {lessonTypeLabel(lesson.lessonType)}
                      {lesson.hardPrerequisites.length > 0 ? <> · Prerequisites: {lesson.hardPrerequisites.map((id,i) => <span key={id}>{i > 0 ? ", " : ""}<a href={`/learn/${id}`}>{id}</a></span>)}</> : " · No prerequisites"}
                    </span>
                  </div>
                )})}
              </div>
            </section>
          );
        })}
      </main>
      <SiteFooter />
    </>
  );
}
