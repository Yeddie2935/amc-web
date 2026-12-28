import { useRef, useState } from "react";
import { examYears } from "../lib/examData";
import { examEntryHref } from "../lib/examEntry";
import { sampleProblems } from "../data/sampleProblems";
import { getAvailableYears } from "../lib/problemUtils";
import { useLocalProgress } from "../hooks/useLocalProgress";
import type { Problem } from "../types/amc";
import { SiteHeader } from "../components/layout/SiteHeader";
import { SiteFooter } from "../components/layout/SiteFooter";
import { CompactProblemList } from "../components/problem/CompactProblemList";
import { ProblemWorkspace } from "../components/problem/ProblemWorkspace";

export function ArchivePage({ embedded = false }: { embedded?: boolean } = {}) {
  const Container = embedded ? "div" : "main";
  const Heading = embedded ? "h2" : "h1";
  const progressApi = useLocalProgress(sampleProblems);
  const years = [...getAvailableYears(sampleProblems)].reverse();
  const [selectedYear, setSelectedYear] = useState(years[0] ?? 1999);

  const yearProblems = sampleProblems.filter(
    (problem) => problem.year === selectedYear
  );
  const [selectedProblem, setSelectedProblem] = useState<Problem>(
    yearProblems[0] ?? sampleProblems[0]
  );

  const workspaceRef = useRef<HTMLElement>(null);
  const [pickedRow, setPickedRow] = useState<HTMLButtonElement | null>(null);

  function openProblem(problem: Problem, trigger: HTMLButtonElement) {
    setSelectedProblem(problem);
    setPickedRow(trigger);
    if (window.matchMedia("(max-width: 1120px)").matches) {
      workspaceRef.current?.focus({ preventScroll: true });
      workspaceRef.current?.scrollIntoView({ block: "start" });
    }
  }

  function returnToQuestionList() {
    pickedRow?.focus({ preventScroll: true });
    pickedRow?.scrollIntoView({ block: "center" });
  }

  function chooseYear(year: number) {
    const nextProblems = sampleProblems.filter((problem) => problem.year === year);
    setPickedRow(null);
    setSelectedYear(year);
    setSelectedProblem(nextProblems[0] ?? sampleProblems[0]);
  }

  return (
    <>
      {!embedded && <SiteHeader currentPage="archive" />}
      <Container className={embedded ? "fmj-interactive-body" : "fmj-page"}>
        <section className="fmj-page-heading">
          <p className="fmj-eyebrow">AMC Archive</p>
          <Heading>Browse by contest year.</Heading>
          <p>
            This mode keeps the original AMC structure: year first, then problems
            1 through 25.
          </p>
        </section>

        <section className="fmj-archive-layout">
          <aside className="fmj-year-rail">
            {years.map((year) => (
              <button
                key={year}
                type="button"
                className={year === selectedYear ? "active" : ""}
                onClick={() => chooseYear(year)}
              >
                {year}
                <span>
                  {sampleProblems.filter((problem) => problem.year === year).length}
                </span>
              </button>
            ))}
          </aside>

          <section>
            {examYears.includes(selectedYear)&&<div className="fmj-archive-selected-exam"><div><strong>{selectedYear} AMC 8</strong><small>Take all 25 problems as a 40-minute exam.</small></div><a className="fmj-year-exam-primary" href={examEntryHref(selectedYear,"timed")}>Timed exam →</a></div>}
            <CompactProblemList
              problems={yearProblems}
              selectedProblemId={selectedProblem.id}
              progress={progressApi.progress}
              onSelectProblem={openProblem}
            />
          </section>

          <aside ref={workspaceRef} className="fmj-archive-workspace" tabIndex={-1} aria-label="Solve the selected Archive question">
            {pickedRow && (
              <button type="button" className="fmj-archive-back" onClick={returnToQuestionList}>
                ← Back to questions
              </button>
            )}
            <ProblemWorkspace
              key={selectedProblem.id}
              followUpOrigin="archive"
              problem={selectedProblem}
              progress={progressApi.progress}
              onRecordAttempt={progressApi.recordAttempt}
              onToggleBookmark={progressApi.toggleBookmark}
            />
          </aside>
        </section>
      </Container>
      {!embedded && <SiteFooter />}
    </>
  );
}
