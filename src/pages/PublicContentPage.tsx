import { useEffect, useMemo, useState } from "react";
import {recordFeatureEvent} from "../lib/featureAnalytics";
import type { PageData, ContentLink } from "../seo/types";
import { SiteHeader } from "../components/layout/SiteHeader";
import { SiteFooter } from "../components/layout/SiteFooter";
import { AttributionNotice } from "../components/attribution/AttributionNotice";
import { ClientFeature } from "../components/seo/ClientFeature";
import { PracticeDirectory } from "../components/seo/PracticeDirectory";
import { TopicDirectory, TopicHub } from "../components/seo/TopicHub";
import { ProblemStatement } from "../components/problem/ProblemStatement";
import { WrittenSolution } from "../components/problem/WrittenSolution";
import { PlayCircle, ArrowRight, BookOpen, CalendarDays, ClipboardCheck, Shapes } from "lucide-react";
import { examEntryHref } from "../lib/examEntry";

function Links({ links }: { links: ContentLink[] }) {
  return <ul className="fmj-public-links">{links.map(l => <li key={l.path}><a href={l.path}>{l.label}{l.path.includes("?problem=") ? " — try in the problem bank" : ""}</a></li>)}</ul>;
}
function YearExamEntry({ year }: { year: number }) {
  return <section className="fmj-year-exam" aria-labelledby="year-exam-heading">
    <div>
      <h2 id="year-exam-heading">Take the full {year} AMC 8</h2>
      <p>25 problems · 40 minutes timed · Free practice</p>
      <p>Solve the whole paper, get your score, review explanations, and build a study plan.</p>
    </div>
    <div className="fmj-year-exam-actions">
      <a className="fmj-year-exam-primary" href={examEntryHref(year, "timed")}>Timed exam <span aria-hidden="true">→</span></a>
      <a className="fmj-year-exam-secondary" href={examEntryHref(year, "untimed")}>Untimed practice <span aria-hidden="true">→</span></a>
    </div>
  </section>;
}
function ProblemSolutionActions({animated}:{animated:boolean}){
  return <nav className="fmj-problem-solution-actions" aria-label="Explanation options">
    {animated&&<a className="fmj-problem-watch-link" href="#animated-explanation" onClick={()=>{if(window.location.hash==="#animated-explanation")window.dispatchEvent(new Event("fmj-open-animation"))}}><PlayCircle size={24} aria-hidden="true"/><span><strong>Watch the animated explanation</strong><small>See the reasoning step by step · reveals the solution.</small></span><ArrowRight size={20} aria-hidden="true"/></a>}
    <a className="fmj-problem-read-link" href="#written-solution" onClick={()=>{if(window.location.hash==="#written-solution")window.dispatchEvent(new Event("fmj-open-written"))}}><BookOpen size={20} aria-hidden="true"/> Read the step-by-step solution</a>
  </nav>;
}
function ProblemNextActions({page}:{page:PageData}){
  const problem=page.problem!;
  return <section className="fmj-problem-next" aria-labelledby="problem-next-heading">
    <h2 id="problem-next-heading">Keep learning</h2>
    <div className="fmj-problem-next-grid">
      {page.followUpPractice&&<a className="fmj-problem-next-card fmj-follow-up-practice" href={page.followUpPractice.path} onClick={()=>recordFeatureEvent("related_learning_opened","practice")} aria-label={"Try a similar problem: "+page.followUpPractice.label}>
        <Shapes size={21} aria-hidden="true"/><span><strong>Try a similar problem</strong><small>{page.followUpPractice.label}</small></span><ArrowRight size={18} aria-hidden="true"/>
      </a>}
      {page.problemLessonLinks?.map(lesson=><a key={lesson.path} className="fmj-problem-next-card" href={lesson.path} onClick={()=>recordFeatureEvent("related_learning_opened","lesson")}><BookOpen size={21} aria-hidden="true"/><span><strong>Learn the underlying idea</strong><small>{lesson.label}</small></span><ArrowRight size={18} aria-hidden="true"/></a>)}
      {!page.problemLessonLinks?.length&&page.problemTopicLink&&<a className="fmj-problem-next-card" href={page.problemTopicLink.path} onClick={()=>recordFeatureEvent("related_learning_opened","topic")}><BookOpen size={21} aria-hidden="true"/><span><strong>Explore this topic</strong><small>{page.problemTopicLink.label} lessons and practice</small></span><ArrowRight size={18} aria-hidden="true"/></a>}
      {page.examAvailable&&problem.year&&<a className="fmj-problem-next-card" href={examEntryHref(problem.year,"timed")} onClick={()=>recordFeatureEvent("related_learning_opened","exam")}><ClipboardCheck size={21} aria-hidden="true"/><span><strong>Take the full {problem.year} exam</strong><small>25 questions · timed practice</small></span><ArrowRight size={18} aria-hidden="true"/></a>}
      <a className="fmj-problem-next-card" href="/daily" onClick={()=>recordFeatureEvent("related_learning_opened","daily")}><CalendarDays size={21} aria-hidden="true"/><span><strong>Try the Daily Challenge</strong><small>One problem each day · compare your results</small></span><ArrowRight size={18} aria-hidden="true"/></a>
      {page.related?.map(related=><a key={related.path} className="fmj-problem-next-card fmj-problem-next-neighbor" href={related.path} onClick={()=>recordFeatureEvent("related_learning_opened","next_problem")}><span><strong>Next problem in this paper</strong><small>{related.label}</small></span><ArrowRight size={18} aria-hidden="true"/></a>)}
    </div>
  </section>;
}
function ArchiveExamCallout(){
  return <section className="fmj-year-exam fmj-archive-exam-entry" aria-labelledby="archive-exam-heading"><div><h2 id="archive-exam-heading">Practice an entire AMC 8 exam</h2><p>Choose a contest year, solve all 25 questions with a 40-minute timer or at your own pace, and get targeted study suggestions.</p></div><div className="fmj-year-exam-actions"><a className="fmj-year-exam-primary" href="/exams">Choose a practice exam <span aria-hidden="true">→</span></a></div></section>;
}
function YearProblemLinks({ links }: { links: ContentLink[] }) {
  return <section aria-labelledby="year-problems-heading">
    <h2 id="year-problems-heading">Browse problems and solutions</h2>
    <p>Choose a problem to solve or explore its worked and animated explanations.</p>
    <ol className="fmj-year-problems">
      {links.map(l => <li key={l.path}><a href={l.path} aria-label={l.label}>{l.label.replace(/^\d{4} AMC 8 /, "")}</a></li>)}
    </ol>
  </section>;
}
function PublishedSolutions({ links }: { links: ContentLink[] }) {
  const byYear = new Map<number, ContentLink[]>();
  const other: ContentLink[] = [];
  for (const link of links) {
    const match = link.path.match(/amc8-(\d{4})-\d{2}$/);
    if (!match) { other.push(link); continue; }
    const year = Number(match[1]);
    const group = byYear.get(year) ?? [];
    group.push(link);
    byYear.set(year, group);
  }
  return <section className="fmj-published-solutions" aria-labelledby="published-solutions-heading">
    <h2 id="published-solutions-heading">Published worked solutions</h2>
    <p>Browse {links.length} worked solutions by contest year, including animated explanations where available. Choose a year to expand its problems.</p>
    {[...byYear.entries()].sort(([a], [b]) => b - a).map(([year, problems]) =>
      <details key={year} className="fmj-solution-year">
        <summary><span>{year} AMC 8</span><span className="fmj-solution-year-count">{problems.length} problems</span></summary>
        <Links links={[...problems].sort((a, b) => a.path.localeCompare(b.path))} />
      </details>
    )}
    {other.length > 0 && <Links links={other} />}
  </section>;
}
async function fetchContent(kind: string, id: string) {
  const response = await fetch(`/content/${kind}/${encodeURIComponent(id)}.json`);
  if (!response.ok) throw new Error("Content unavailable");
  return response.json();
}

export function PublicContentPage({ page }: { page: PageData }) {
  const [starter, setStarter] = useState(false);
  useEffect(() => {
    setStarter(page.kind === "practice" && new URLSearchParams(window.location.search).get("session") === "starter");
  }, [page.kind]);
  useEffect(() => {
    if (page.kind !== "problem") return;
    let frame: number | undefined;
    function openWritten() {
      if (window.location.hash !== "#written-solution") return;
      const details = document.getElementById("written-solution") as HTMLDetailsElement | null;
      if (details) {
        details.open = true;
        if (frame !== undefined) cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => details.scrollIntoView({ block: "start" }));
      }
    }
    openWritten();
    window.addEventListener("hashchange", openWritten);
    window.addEventListener("fmj-open-written", openWritten);
    return () => {
      window.removeEventListener("hashchange", openWritten);
      window.removeEventListener("fmj-open-written", openWritten);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [page.kind]);
  const load = useMemo(() => {
    if (page.kind === "lesson") return async () => {
      const [module,bundle] = await Promise.all([import("../components/seo/LessonFeature"),fetchContent("lessons",page.lesson!.id)]);
      return { default: () => <module.default bundle={bundle} /> };
    };
    if (page.kind === "problem") return async () => {
      const [module,problem] = await Promise.all([import("../components/seo/ProblemFeature"),fetchContent("problems",page.problem!.id)]);
      return { default: () => <module.default problem={problem} /> };
    };
    if (page.kind === "practice") return async () => { const m = await import("./PracticePage");return {default: () => <m.PracticePage embedded />}; };
    if (page.kind === "daily") return async () => { const m = await import("./DailyPage"); return { default: m.DailyPage }; };
    if (page.kind === "exams") return async () => { const m = await import("./ExamPage"); return { default: m.ExamPage }; };
    if (page.kind === "archive") return async () => { const m = await import("./ArchivePage");return {default: () => <m.ArchivePage embedded />}; };
    if (page.kind === "problems") return async () => { const m = await import("./ProblemBankPage");return {default: () => <m.ProblemBankPage embedded />}; };
    if (page.kind === "dashboard") return async () => { const m = await import("./DashboardPage");return {default: () => <m.DashboardPage embedded />}; };
    return null;
  }, [page]);
  const current = page.kind === "lesson" ? "learn" : page.kind === "year" ? "archive" : page.kind === "problem" ? "problems" : page.kind === "not-found" ? "home" : page.kind === "topic" || page.kind === "topics" ? "practice" : page.kind;
  return <><SiteHeader currentPage={current} /><main className="fmj-page fmj-public-page">
    {page.breadcrumbs.length > 0 && <nav aria-label="Breadcrumb"><ol className="fmj-breadcrumbs">{page.breadcrumbs.map((b,i) => <li key={b.path}>{i===page.breadcrumbs.length-1 ? <span aria-current="page">{b.label}</span> : <a href={b.path}>{b.label}</a>}</li>)}</ol></nav>}
    <section className="fmj-page-heading"><h1>{starter ? "Quick AMC 8 practice" : page.heading}</h1>
      {starter ? <a href="/practice">Browse practice by topic and difficulty</a> : <p>{page.lesson?.intro ?? page.topic?.intro ?? page.description}</p>}</section>
    {(page.kind==="lesson"||page.kind==="problems") && <p><a href="/dashboard#study-plan">← Your study plan</a></p>}
    {page.lesson && <section className="fmj-lesson-overview"><h2>What you'll learn</h2><ul>{page.lesson.objectives.map(o => <li key={o}>{o}</li>)}</ul>{page.lesson.prerequisites.length > 0 && <><h2>Before you start</h2><Links links={page.lesson.prerequisites} /></>}</section>}
    {page.kind === "not-found" && <Links links={[{ label:"Explore the lessons",path:"/learn"},{label:"Browse AMC 8 problems",path:"/archive"}]} />}
    {page.kind === "practice" && !starter && <p className="fmj-daily-practice-link"><a href="/daily">Daily Challenge: one AMC 8 problem, every day →</a></p>}
    {page.topics && <TopicDirectory topics={page.topics} />}
    {page.topic && <TopicHub topic={page.topic} />}
    {page.lanes && !starter && <PracticeDirectory lanes={page.lanes} />}
    {page.kind === "archive" && <ArchiveExamCallout />}
    {page.kind === "year" && page.year && page.examAvailable && <YearExamEntry year={page.year} />}
    {page.kind === "year" && page.links && <YearProblemLinks links={page.links} />}
    {page.links && page.kind !== "problems" && page.kind !== "year" && <section><h2>{page.kind === "archive" ? "Choose a contest year" : "Published worked solutions"}</h2><Links links={page.links} /></section>}
    {page.problem && <><ProblemStatement problem={page.problem} showTitle={false} diagrams={page.diagrams} />
      <ProblemSolutionActions animated={!!page.problemHasAnimation} />
      {page.problem.hints?.length ? <noscript><details className="fmj-public-details"><summary>Hints</summary><ol>{page.problem.hints.map((h,i) => <li key={i}>{h}</li>)}</ol></details></noscript> : null}
      {load && <ClientFeature load={load} label="problem practice and animated explanation" />}
      <details className="fmj-public-details" id="written-solution"><summary>Read the step-by-step solution</summary><WrittenSolution problem={page.problem} /></details>
      <ProblemNextActions page={page} /><AttributionNotice /></>}
    {load && page.kind !== "problem" && (page.kind === "practice" ? <div id="focused-practice"><ClientFeature load={load} label="practice tools" /></div>
      : <ClientFeature load={load} label={page.kind === "lesson" ? "guided lesson" : "practice tools"} />)}
    {page.kind === "problems" && page.links && <PublishedSolutions links={page.links} />}
    {page.lesson?.recap && <details className="fmj-public-details"><summary>Worked recap: {page.lesson.recap.title}</summary>{page.lesson.recap.paragraphs.map(p => <p key={p}>{p}</p>)}</details>}
    {page.kind !== "problem" && page.related && page.related.length > 0 && <section><h2>Keep exploring</h2><Links links={page.related} /></section>}
    {page.topicLinks && page.topicLinks.length > 0 && <section aria-labelledby="lesson-topics-heading">
      <h2 id="lesson-topics-heading">Explore this topic</h2>
      <p>Find related lessons, strategy guides, and handpicked past problems.</p>
      <Links links={page.topicLinks.map(t => ({ label: t.label + " lessons & practice", path: t.path }))} />
    </section>}
    {page.lesson?.next.length ? <section><h2>Continue learning</h2><Links links={page.lesson.next} /></section> : null}
  </main><SiteFooter /></>;
}
