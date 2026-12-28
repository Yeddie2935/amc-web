import { useEffect, useMemo, useRef, useState } from "react";
import type { DifficultyLevel, Problem } from "../types/amc";
import { sampleProblems } from "../data/sampleProblems";
import { useLocalProgress } from "../hooks/useLocalProgress";
import { SiteHeader } from "../components/layout/SiteHeader";
import { SiteFooter } from "../components/layout/SiteFooter";
import { PracticeLauncher } from "../components/practice/PracticeLauncher";
import { ProblemWorkspace } from "../components/problem/ProblemWorkspace";
import { buildPracticeSession } from "../lib/buildPracticeSession";
import { filterProblemsBySkill } from "../lib/problemFilters";
import { normalizeSkillId, SKILL_LANES } from "../lib/skills";
import { readQuickPracticeSession, saveQuickPracticeSession, type QuickPracticeDraft } from "../lib/quickPracticeStorage";
import { buildStarterSet, type SessionOutcome } from "../lib/starterPractice";
import { getDifficultyDescription } from "../lib/problemUtils";

const DIFFICULTY_LEVELS: DifficultyLevel[] = [1, 2, 3, 4, 5];

function getSkillTitle(skill: string | null) {
  if (!skill) return "Start a focused session.";

  const titles: Record<string, string> = {
    algebra: "Algebra Practice",
    geometry: "Geometry Practice",
    "number-theory": "Number Theory Practice",
    "counting-probability": "Counting & Probability Practice",
    logic: "Logic Practice",
    other: "Other Practice",
  };

  return titles[skill] ?? "Skill Practice";
}

export function PracticePage({ embedded = false }: { embedded?: boolean } = {}) {
  const Container = embedded ? "div" : "main";
  const Heading = embedded ? "h2" : "h1";
  const urlParams = new URLSearchParams(window.location.search);

  // Supports both URL styles:
  // /practice?skill=algebra
  // /practice?category=Algebra
  const selectedSkill = normalizeSkillId(
    urlParams.get("skill") ?? urlParams.get("category")
  );

  const selectedDifficulty = (() => {
    const difficultyValue = Number(urlParams.get("difficulty"));
    return [1, 2, 3, 4, 5].includes(difficultyValue)
      ? difficultyValue
      : null;
  })();

  const starter = urlParams.get("session") === "starter";
  const progressApi = useLocalProgress(sampleProblems);
  const [restored] = useState(() => {
    if (!starter) return null;
    const saved = readQuickPracticeSession();
    if (!saved) return null;
    const problems = saved.problemIds.map(id => sampleProblems.find(p => p.id === id));
    if (!problems.every(p => p && p.choices?.length)) return null;
    return { ...saved, problems: problems as Problem[] };
  });
  const [sessionProblems, setSessionProblems] = useState<Problem[]>(() =>
    starter ? restored?.problems ?? buildStarterSet(sampleProblems, progressApi.progress.solvedIds) : []
  );
  const [currentIndex, setCurrentIndex] = useState(restored?.currentIndex ?? 0);
  const [outcomes, setOutcomes] = useState<SessionOutcome[]>(restored?.outcomes ?? []);
  const [draft, setDraft] = useState<QuickPracticeDraft | null>(restored?.draft ?? null);
  const [saveStatus, setSaveStatus] = useState<"pending" | "saved" | "unavailable">("pending");
  const [sessionKey, setSessionKey] = useState(0);
  const finished = sessionProblems.length > 0 && currentIndex === sessionProblems.length;

  const skillProblems = useMemo(
    () => filterProblemsBySkill(sampleProblems, selectedSkill),
    [selectedSkill]
  );

  const filteredProblems = useMemo(
    () =>
      skillProblems.filter(
        (problem) =>
          selectedDifficulty === null || problem.difficulty === selectedDifficulty
      ),
    [skillProblems, selectedDifficulty]
  );

  const currentProblem = sessionProblems[currentIndex];

  useEffect(() => {
    if (!starter) return;
    const ok = saveQuickPracticeSession(currentProblem ? {
      version: 1,
      problemIds: sessionProblems.map(p => p.id),
      currentIndex,
      outcomes,
      draft,
    } : null);
    setSaveStatus(ok ? "saved" : "unavailable");
  }, [starter, currentProblem, sessionProblems, currentIndex, outcomes, draft]);

  const recommendedMissed = useMemo(
    () =>
      filteredProblems.filter((problem) =>
        progressApi.progress.missedIds.includes(problem.id)
      ),
    [filteredProblems, progressApi.progress]
  );

  useEffect(() => {
    if (starter || (!selectedSkill && selectedDifficulty === null)) return;

    setSessionProblems(
      buildPracticeSession(sampleProblems, selectedSkill, selectedDifficulty)
    );
    setCurrentIndex(0);
    setOutcomes([]);
  }, [selectedSkill, selectedDifficulty, starter]);

  function startSession(type: "mixed" | "unsolved" | "missed" | "challenge") {
    let pool = filteredProblems;

    if (type === "unsolved") {
      pool = filteredProblems.filter(
        (problem) => !progressApi.progress.solvedIds.includes(problem.id)
      );
    }

    if (type === "missed") {
      pool = recommendedMissed.length > 0 ? recommendedMissed : filteredProblems;
    }

    if (type === "challenge") {
      pool = filteredProblems.filter((problem) => problem.difficulty >= 4);
    }

    setSessionProblems(buildPracticeSession(pool, null, null));
    setCurrentIndex(0);
    setOutcomes([]);
    setSessionKey(key => key + 1);
  }

  function nextProblem(outcome: SessionOutcome) {
    setDraft(null);
    setOutcomes(previous => [...previous, outcome]);
    setCurrentIndex(index => Math.min(index + 1, sessionProblems.length));
  }

  function anotherStarterSet() {
    setDraft(null);
    setSessionProblems(buildStarterSet(sampleProblems, progressApi.progress.solvedIds, sessionProblems.map(p => p.id)));
    setCurrentIndex(0);
    setOutcomes([]);
    setSessionKey(key => key + 1);
  }

  // Focus moves to the new question or results after advancing, never on initial load.
  const stageRef = useRef<HTMLDivElement>(null);
  const focusedEntryHandled = useRef(false);
  useEffect(() => {
    // A topic link explicitly targets #focused-practice, but the static
    // wrapper's placeholder can be replaced by a session after browser hash
    // scrolling. Focus the real question after the async session mounts.
    // Ordinary /practice browsing, filter links without the hash, and later
    // navigation retain their normal scroll behavior.
    if (focusedEntryHandled.current || !currentProblem || starter ||
        window.location.hash !== "#focused-practice") return;
    const frame = requestAnimationFrame(() => {
      const stage = stageRef.current;
      if (!stage) return;
      focusedEntryHandled.current = true;
      stage.focus({ preventScroll: true });
      stage.scrollIntoView({ block: "start", behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [currentProblem?.id, starter]);
  useEffect(() => {
    if (currentIndex > 0) {
      stageRef.current?.focus({ preventScroll: true });
      stageRef.current?.scrollIntoView({ block: "start" });
    }
  }, [currentIndex]);


  const practiceTitle = selectedDifficulty
    ? selectedSkill
      ? `Level ${selectedDifficulty} ${getSkillTitle(selectedSkill)}`
      : `Level ${selectedDifficulty} Practice`
    : getSkillTitle(selectedSkill);

  const practiceDescription = selectedSkill || selectedDifficulty
    ? `${filteredProblems.length} problem${
        filteredProblems.length === 1 ? "" : "s"
      } available${selectedSkill ? " in this skill lane" : ""}${
        selectedDifficulty ? ` at Level ${selectedDifficulty}` : ""
      }.`
    : "Choose a practice session, work through one problem at a time, and review your reasoning.";

  return (
    <>
      {!embedded && <SiteHeader currentPage="practice" />}
      <Container className={embedded ? "fmj-interactive-body" : "fmj-page"}>
        {(!starter || !embedded) && <section className="fmj-page-heading">
          <p className="fmj-eyebrow">Practice</p>
          <Heading>{practiceTitle}</Heading>
          <p>{practiceDescription}</p>
          {((urlParams.has("skill") || urlParams.has("category")) && !selectedSkill || urlParams.has("difficulty") && selectedDifficulty === null) && <p role="alert">Some practice filters were not recognized and have been ignored. Choose a skill and difficulty from the links above.</p>}
        </section>}

        {!starter && !embedded && <section aria-labelledby="practice-skill-lanes">
          <div className="fmj-page-heading">
            <p className="fmj-eyebrow">Browse practice</p>
            <h2 id="practice-skill-lanes">Choose a skill lane.</h2>
            <p>
              Each lane contains AMC examples, challenge problems, and animations.
              Pick a difficulty level to jump straight to focused practice.
            </p>
          </div>

          <div className="fmj-learn-grid">
            {SKILL_LANES.map((lane) => {
              const laneProblems = filterProblemsBySkill(sampleProblems, lane.id);
              return (
                <div key={lane.id} className="fmj-learn-card">
                  <a className="fmj-learn-card-link" href={`/practice?skill=${lane.id}`}>
                    <strong>{lane.title}</strong>
                    <span>{laneProblems.length} problems available</span>
                  </a>
                  <p>{lane.description}</p>
                  <div className="fmj-difficulty-row">
                    {DIFFICULTY_LEVELS.map((level) => {
                      const count = laneProblems.filter(
                        (problem) => problem.difficulty === level
                      ).length;
                      return (
                        <a
                          key={level}
                          href={`/practice?skill=${lane.id}&difficulty=${level}`}
                          className={`fmj-difficulty-pill level-${level} ${
                            count === 0 ? "empty" : ""
                          }`}
                          title={getDifficultyDescription(level)}
                        >
                          <span>Level {level}</span>
                          <small>{count}</small>
                        </a>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>}

        {!starter && (selectedSkill || selectedDifficulty !== null) &&
          filteredProblems.length === 0 && (
            <section className="fmj-card">
              <h2>No problems found for this selection.</h2>
              <p>
                {selectedSkill && selectedDifficulty !== null
                  ? `No Level ${selectedDifficulty} problems were found for this skill lane yet.`
                  : selectedSkill
                  ? "This route is working, but no loaded problems are tagged with this skill yet."
                  : `No Level ${selectedDifficulty} problems were found in the current question bank.`}
              </p>
            </section>
          )}

        {starter && !currentProblem && !finished && (
          <section className="fmj-card">
            <h2>You're caught up!</h2>
            <p>No unsolved AMC questions remain in the bank.</p>
            <a className="fmj-home-action fmj-home-action-secondary" href="/practice">Browse practice</a>
          </section>
        )}

        {!starter && !finished && !currentProblem && filteredProblems.length > 0 && (
          <PracticeLauncher
            totalProblems={filteredProblems.length}
            missedCount={recommendedMissed.length}
            onStart={startSession}
          />
        )}

        {finished && (
          <div ref={stageRef} tabIndex={-1} className="fmj-session-stage">
            <section className="fmj-card fmj-set-finish" aria-labelledby="set-finish-title">
              <p className="fmj-eyebrow">Practice summary</p>
              <h2 id="set-finish-title">Set complete!</h2>
              <p className="fmj-set-score">{outcomes.filter(o => o === "solved").length} of {sessionProblems.length} solved before revealing an explanation</p>
              <ol className="fmj-set-results">
                {sessionProblems.map((problem, index) => (
                  <li key={problem.id}>
                    <span>{problem.year} AMC 8 · Problem {problem.problemNumber}</span>
                    <strong>{({ solved: "Solved", reviewed: "Reviewed", attempted: "Tried", skipped: "Skipped" } as const)[outcomes[index] ?? "skipped"]}</strong>
                  </li>
                ))}
              </ol>
              {sessionProblems.map(p => p.id).join(",") === "amc8-2026-01,amc8-2013-03"
                ? <p><strong>Takeaway:</strong> When a sign pattern repeats, group the terms into equal-sized blocks before calculating.</p>
                : <p>Try another set to keep practicing, or choose a topic to focus on.</p>}
              <div className="fmj-set-actions">
                {starter && <button type="button" className="fmj-home-action fmj-home-action-primary" onClick={anotherStarterSet}>Try another set</button>}
                <a className="fmj-home-action fmj-home-action-secondary" href="/practice">Browse practice</a>
              </div>
            </section>
          </div>
        )}

        {currentProblem && (
          <div ref={stageRef} tabIndex={-1} className="fmj-session-stage">
            <p className="fmj-session-status">
              {starter ? "Quick practice · " : ""}Problem {currentIndex + 1} of {sessionProblems.length}
            </p>
            {starter && (
              <div className="fmj-quick-save">
                <span role="status">{saveStatus === "saved" ? "Progress saved in this browser" : saveStatus === "unavailable" ? "Progress cannot be saved in this browser" : "Saving progress…"}</span>
                <a href="/">{saveStatus === "saved" ? "Save & exit" : "Back to home"}</a>
              </div>
            )}
            <ProblemWorkspace
              key={sessionKey + ":" + currentProblem.id}
              followUpOrigin="practice"
              problem={currentProblem}
              progress={progressApi.progress}
              onRecordAttempt={progressApi.recordAttempt}
              onToggleBookmark={progressApi.toggleBookmark}
              sessionStep={{ last: currentIndex === sessionProblems.length - 1, onComplete: nextProblem }}
              suppressSimilarLink={starter}
              initialDraft={starter ? draft : null}
              onDraftChange={starter ? setDraft : undefined}
            />
          </div>
        )}
      </Container>
      {!embedded && <SiteFooter />}
    </>
  );
}
