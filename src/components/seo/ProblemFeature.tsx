import { useEffect, useState } from "react";
import { useLocalProgress } from "../../hooks/useLocalProgress";
import type { Problem } from "../../types/amc";
import "../../styles/problemReview.css";
import { AnimationDisclosure, hasAnimatedExplanation } from "../animation/AnimationDisclosure";
type StandaloneProblem = Problem & { animationSolutionSteps?: Problem["solutionSteps"] };
export default function ProblemFeature({ problem }: { problem: StandaloneProblem }) {
  const animationProblem = problem.animationSolutionSteps
    ? { ...problem, solutionSteps: problem.animationSolutionSteps }
    : problem;
  // Historical archive pages contain reviewed animated scenes. For original
  // content, never promise an animation solely because written steps exist.
  const hasAnimation = hasAnimatedExplanation(animationProblem);
  const progress = useLocalProgress([problem]);
  const [answer,setAnswer] = useState("");
  const [result,setResult] = useState<"correct"|"incorrect"|null>(null);
  const [animation,setAnimation] = useState(false);
  const bookmarked=progress.progress.bookmarkedIds.includes(problem.id);
  useEffect(() => {
    let frame: number | undefined;
    function openFromHash() {
      const hash = window.location.hash;
      if (hash === "#animated-explanation" && hasAnimation) {
        setAnimation(true);
      } else if (hash === "#written-solution") {
        // Switching to the written path stops any background playback and
        // removes the visual panel's height before aligning the text.
        setAnimation(false);
      } else return;
      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({block:"start"}));
    }
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    window.addEventListener("fmj-open-animation", openFromHash);
    window.addEventListener("fmj-open-written", openFromHash);
    return () => {
      window.removeEventListener("hashchange", openFromHash);
      window.removeEventListener("fmj-open-animation", openFromHash);
      window.removeEventListener("fmj-open-written", openFromHash);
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
    {hasAnimation && <AnimationDisclosure id="animated-explanation" problem={animationProblem} open={animation} onToggle={() => setAnimation(value => !value)} />}
  </section>;
}
