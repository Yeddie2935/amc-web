import { useEffect, useRef, useState } from "react";
import { recordFeatureEvent } from "../../lib/featureAnalytics";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import type { Problem } from "../../types/amc";
import { Button } from "../common/Button";
import { getExplanationSteps } from "./explanation";
import { ProblemAnimationStage } from "./ProblemAnimationStage";
import { isWalkthroughScene } from "./sceneRegistry";

const STEP_DURATION_MS = 3200;

interface AnimationRendererProps {
  problem: Problem;
}

export function AnimationRenderer({ problem }: AnimationRendererProps) {
  return <AnimationTimeline key={problem.id} problem={problem} />;
}

function AnimationTimeline({ problem }: AnimationRendererProps) {
  const steps = getExplanationSteps(problem);
  const totalSteps = steps.length;
  const lastStep = totalSteps - 1;
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => !reducedMotion && !document.hidden && lastStep > 0);

  // The renderer is mounted only after an explicit expansion/deep-link. Count
  // the opening when it actually loads, not each animation frame or StrictMode effect.
  const lastOpened = useRef<string|null>(null);
  useEffect(() => {
    if (lastOpened.current !== problem.id) {
      lastOpened.current = problem.id;
      recordFeatureEvent("animation_opened");
    }
  }, [problem.id]);

  // Pause background playback instead of skipping reasoning while the learner
  // switches tabs or follows another resource. Resume only on explicit Play.
  useEffect(() => {
    function pauseIfHidden() { if (document.hidden) setIsPlaying(false); }
    function pauseOnLeave() { setIsPlaying(false); }
    document.addEventListener("visibilitychange", pauseIfHidden);
    window.addEventListener("pagehide", pauseOnLeave);
    return () => {
      document.removeEventListener("visibilitychange", pauseIfHidden);
      window.removeEventListener("pagehide", pauseOnLeave);
    };
  }, []);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function update() { setReducedMotion(preference.matches); if (preference.matches) setIsPlaying(false); }
    preference.addEventListener("change", update);
    update();
    return () => preference.removeEventListener("change", update);
  }, []);

  // Autoplay: one full reading interval per step; stop on the final frame.
  useEffect(() => {
    if (!isPlaying) return;
    if (step >= lastStep || document.hidden) { setIsPlaying(false); return; }
    const timer = window.setTimeout(() => {
      setStep(step + 1);
      if (step + 1 >= lastStep) setIsPlaying(false);
    }, STEP_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [isPlaying, lastStep, step]);

  const current = steps[Math.min(step, lastStep)];
  const atEnd = step >= lastStep;
  // The walkthrough stage already shows the step's prose/equation, so only
  // repeat the body in the caption for diagram scenes (their narration).
  const walkthrough = isWalkthroughScene(problem);
  const showBody = !walkthrough || Boolean(current.equation);

  function seek(next: number) {
    setIsPlaying(false);
    setStep(Math.max(0, Math.min(lastStep, next)));
  }
  function togglePlay() {
    if (isPlaying) { setIsPlaying(false); return; }
    if (atEnd) setStep(0);
    if (lastStep > 0) setIsPlaying(true);
  }

  return <MotionConfig reducedMotion={reducedMotion ? "always" : "never"}>
    <div className="fmj-fixed-animation" role="region" aria-label="Animation player">
      <div className="fmj-animation-controls" role="group" aria-label="Playback controls">
        <Button variant="secondary" onClick={() => seek(step - 1)} disabled={step === 0}>Back</Button>
        <Button onClick={togglePlay} disabled={lastStep === 0}>
          {isPlaying ? "Pause" : atEnd ? "Replay" : "Play"}
        </Button>
        <Button variant="secondary" onClick={() => seek(step + 1)} disabled={atEnd}>Next</Button>
      </div>
      <p className="fmj-animation-position" aria-live={isPlaying ? "off" : "polite"} aria-atomic="true">Step {step + 1} of {totalSteps}</p>
      <ProblemAnimationStage problem={problem} step={step} totalSteps={totalSteps} />
      <div aria-live={isPlaying ? "off" : "polite"} aria-atomic="true" className="fmj-animation-narration">
        <AnimatePresence mode="wait">
          <motion.div key={step} className="fmj-fixed-caption"
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reducedMotion ? 0 : -8 }}
            transition={{ duration: reducedMotion ? 0 : 0.3 }}>
            <strong>Step {step + 1}: {current.title}</strong>
            {showBody ? <p>{current.body}</p> : <span className="fmj-animation-screen-reader">{current.body}</span>}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="fmj-animation-dots" aria-label="Animation progress">
        {steps.map((explanationStep, index) => (
          <button key={`${explanationStep.title}-${index}`} type="button" className={index === step ? "active" : ""}
            aria-current={index === step ? "step" : undefined} aria-label={`Go to step ${index + 1}: ${explanationStep.title}`}
            onClick={() => seek(index)}>{index + 1}</button>
        ))}
      </div>
    </div>
  </MotionConfig>;
}
