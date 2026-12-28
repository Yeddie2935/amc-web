import { Component, lazy, Suspense, useId, type ReactNode } from "react";
import { PlayCircle } from "lucide-react";
import type { Problem } from "../../types/amc";
import "../../styles/problemReview.css";

const AnimationRenderer = lazy(() => import("./AnimationRenderer").then(m => ({ default: m.AnimationRenderer })));

/** A visual explanation is an explicit review action, not a hint. Keep the
 * player/chunk unmounted until the learner asks to reveal the explanation. */
export function hasAnimatedExplanation(problem: Problem): boolean {
  return Boolean(problem.animation || problem.animationFrames?.length);
}

class AnimationBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed
      ? <p role="alert">The animation could not load. The written solution is still available. Reload the page to try the animation again.</p>
      : this.props.children;
  }
}

export function AnimationDisclosure({ problem, open, onToggle, id }: {
  problem: Problem;
  open: boolean;
  onToggle: () => void;
  id?: string;
}) {
  const panelId = useId();
  if (!hasAnimatedExplanation(problem)) return null;
  return <section id={id} className="fmj-review-animation fmj-animation-collapsible" aria-label="Animated explanation">
    <div className="fmj-review-animation-copy">
      <h3>Animated explanation</h3>
      <p>Follow the reasoning step by step. Opening the animation will reveal the solution.</p>
    </div>
    <button type="button" className="fmj-review-watch fmj-animation-toggle" aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
      <PlayCircle size={19} aria-hidden="true" />
      {open ? "Hide animated explanation" : "Play animated explanation"}
    </button>
    <div id={panelId} className="fmj-animation-disclosure-content" hidden={!open}>
      {open && <AnimationBoundary key={problem.id}><Suspense fallback={<p className="fmj-animation-loading" role="status">Loading the visual explanation…</p>}><AnimationRenderer problem={problem} /></Suspense></AnimationBoundary>}
    </div>
  </section>;
}
