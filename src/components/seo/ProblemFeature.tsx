import { lazy, Suspense, useEffect, useState } from "react";
import { useLocalProgress } from "../../hooks/useLocalProgress";
import type { Problem } from "../../types/amc";
import "../../styles/problemReview.css";
const Animation = lazy(() => import("../animation/AnimationRenderer").then(m => ({ default: m.AnimationRenderer })));
type StandaloneProblem = Problem & { animationSolutionSteps?: Problem["solutionSteps"] };
export default function ProblemFeature({ problem }: { problem: StandaloneProblem }) {
  const animationProblem = problem.animationSolutionSteps
    ? { ...problem, solutionSteps: problem.animationSolutionSteps }
    : problem;
  // Historical archive pages contain reviewed animated scenes. For original
  // content, never promise an animation solely because written steps exist.
  const hasAnimation = Boolean(animationProblem.animation || animationProblem.animationFrames?.length);
  const progress = useLocalProgress([problem]);
  const [answer,setAnswer] = useState("");
  const [result,setResult] = useState<"correct"|"incorrect"|null>(null);
  const [animation,setAnimation] = useState(false);
  const bookmarked=progress.progress.bookmarkedIds.includes(problem.id);
  useEffect(() => {
    let frame: number | undefined;
    function openAnimation() {
      if (!hasAnimation || window.location.hash !== "#animated-explanation") return;
      setAnimation(true);
      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => document.getElementById("animated-explanation")?.scrollIntoView({block:"start"}));
    }
    openAnimation();
    window.addEventListener("hashchange", openAnimation);
    window.addEventListener("fmj-open-animation", openAnimation);
    return () => {
      window.removeEventListener("hashchange", openAnimation);
      window.removeEventListener("fmj-open-animation", openAnimation);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [hasAnimation]);

  return <section className="fmj-card fmj-problem-review" aria-label="Try this problem">
    <h2>Try it yourself</h2>
    <fieldset className="fmj-review-answers"><legend>Your answer</legend>{problem.choices?.map(c => <label key={c.label} className={answer===c.label?"fmj-review-answer selected":"fmj-review-answer"}><input type="radio" name={`answer-${problem.id}`} value={c.label} checked={answer===c.label} onChange={() => {setAnswer(c.label);setResult(null);}} /> <strong>{c.label}.</strong> <span>{c.text}</span></label>)}</fieldset>
    <div className="fmj-review-actions"><button className="fmj-review-check" disabled={!answer} onClick={() => setResult(progress.recordAttempt(problem, answer).isCorrect?"correct":"incorrect")}>Check answer</button>
    <button className="fmj-review-bookmark" aria-pressed={bookmarked} onClick={() => progress.toggleBookmark(problem.id)}>{bookmarked?"Remove bookmark":"Bookmark problem"}</button></div>
    {result && <p className={`fmj-review-feedback ${result}`} role="status">{result==="correct"?"Correct!":"Not quite. Try a hint or explore an explanation."}</p>}
    {problem.hints?.length?<details className="fmj-public-details fmj-review-hints"><summary>Need a hint?</summary><ol>{problem.hints.map((h,i)=><li key={i}>{h}</li>)}</ol></details>:null}
    {hasAnimation&&<div className="fmj-review-animation" id="animated-explanation">
      <div className="fmj-review-animation-copy"><h3>Animated explanation</h3><p>See the mathematical reasoning unfold, step by step.</p></div>
      <button type="button" className="fmj-review-watch" aria-expanded={animation} aria-controls="fmj-problem-animation-content" onClick={() => setAnimation(value => !value)}>{animation?"Hide animated explanation":"Play animated explanation"}</button>
      <div id="fmj-problem-animation-content" hidden={!animation}>{animation&&<Suspense fallback={<p>Loading the visual explanation…</p>}><Animation problem={animationProblem} /></Suspense>}</div>
    </div>}
  </section>;
}
