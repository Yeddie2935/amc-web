import { AnimatePresence, motion } from "motion/react";
import type { AnimatedSceneProps } from "./types";
import { num, sceneData } from "./sceneKit";

const numberFont = "ui-monospace, SFMono-Regular, Menlo, monospace";
const INK = "#1f2a44";
const IND = "#4338ca";
const WIN = "#16a34a";
const BAD = "#dc2626";

/**
 * The original curved figure consists of a top semicircle and a lower
 * 2r-by-r rectangle with two quarter-circle cutouts. The two cutouts
 * exactly equal the top semicircle, so the region has area 2r².
 * Data: { radius }.
 */
export function ThreeArcRegionScene({ problem, step, totalSteps }: AnimatedSceneProps) {
  const data = sceneData(problem);
  const radius = Math.max(1, num(data.radius, 5));

  const area = 2 * radius * radius;
  const areaLabel = String(area);
  const halfCircleNumerator = radius * radius;
  const halfCircleLabel = `${halfCircleNumerator}π/2`;
  const answerOk = problem.shortAnswer == null || areaLabel === String(problem.shortAnswer).trim();
  const failure = !answerOk ? `computed ${areaLabel}, stored answer is ${problem.shortAnswer}` : "";

  const last = totalSteps - 1;
  const isFinal = step >= last;
  const showContainer = step >= 1 || isFinal;
  const unit = 11;
  const cx = 150;
  const cy = 132;
  const r = radius * unit;
  const W = 300;
  const H = 190;

  // A = bottom cusp, B = left, D = right, C = top — matching the real diagram.
  const A = { x: cx, y: cy };
  const Bc = { x: cx - r, y: cy - r };
  const Dc = { x: cx + r, y: cy - r };
  const C = { x: cx, y: cy - 2 * r };
  const regionPath = `M ${A.x} ${A.y} A ${r} ${r} 0 0 0 ${Bc.x} ${Bc.y} A ${r} ${r} 0 0 1 ${Dc.x} ${Dc.y} A ${r} ${r} 0 0 0 ${A.x} ${A.y} Z`;

  const caption = isFinal
    ? `${halfCircleLabel} + (${areaLabel} − ${halfCircleLabel}) = ${areaLabel}`
    : showContainer
    ? `Two quarter-circle cutouts have total area ${halfCircleLabel}`
    : `Top semicircle and the curved lower region`;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: "100%", padding: "8px 4px" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: 320 }}>
        <motion.path
          d={regionPath}
          fill={isFinal ? WIN : IND}
          fillOpacity={0.3}
          stroke={INK}
          strokeWidth={2}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        />
        {showContainer && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Match the upper semicircle with the two exterior cutouts. */}
            <path d={`M ${Bc.x} ${Bc.y} A ${r} ${r} 0 0 1 ${Dc.x} ${Dc.y} Z`} fill="#fbbf24" fillOpacity={0.35} />
            <path d={`M ${Bc.x} ${Bc.y} A ${r} ${r} 0 0 1 ${A.x} ${A.y} H ${Bc.x} Z`} fill="#fbbf24" fillOpacity={0.35} />
            <path d={`M ${Dc.x} ${Dc.y} A ${r} ${r} 0 0 0 ${A.x} ${A.y} H ${Dc.x} Z`} fill="#fbbf24" fillOpacity={0.35} />
            <rect x={Bc.x} y={Bc.y} width={2 * r} height={r} fill="none" stroke={IND} strokeWidth={2} strokeDasharray="4 3" />
            <line x1={cx} y1={Bc.y} x2={cx} y2={A.y} stroke={IND} strokeWidth={1.4} strokeDasharray="3 3" />
            <text x={cx} y={cy + 30} textAnchor="middle" fontSize="10" fontWeight="800" fill={IND} fontFamily={numberFont}>{2 * radius}</text>
            <text x={Dc.x + 12} y={Bc.y + r / 2} textAnchor="middle" fontSize="10" fontWeight="800" fill={IND} fontFamily={numberFont}>{radius}</text>
            <text x={cx} y={Bc.y - 12} textAnchor="middle" fontSize="11" fontWeight="800" fill={INK} fontFamily={numberFont}>{halfCircleLabel}</text>
          </motion.g>
        )}

        <text x={A.x} y={A.y + 16} textAnchor="middle" fontSize="10" fontWeight="800" fill={INK} fontFamily={numberFont}>
          A
        </text>
        <text x={Bc.x - 12} y={Bc.y + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill={INK} fontFamily={numberFont}>
          B
        </text>
        <text x={Dc.x + 12} y={Dc.y + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill={INK} fontFamily={numberFont}>
          D
        </text>
        <text x={C.x} y={C.y - 8} textAnchor="middle" fontSize="10" fontWeight="800" fill={INK} fontFamily={numberFont}>
          C
        </text>

      </svg>

      <motion.span
        key={caption}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 15 }}
        style={{
          fontFamily: numberFont,
          fontSize: 11.5,
          fontWeight: 800,
          color: isFinal ? "#166534" : IND,
          background: isFinal ? "#dcfce7" : "#eef2ff",
          border: `1px solid ${isFinal ? "#bbf7d0" : "#c7d2fe"}`,
          padding: "4px 12px",
          borderRadius: 999,
          textAlign: "center",
          maxWidth: 300,
        }}
      >
        {caption}
      </motion.span>

      {failure && (
        <span style={{ fontFamily: numberFont, fontSize: 11, fontWeight: 800, color: BAD }}>check failed: {failure}</span>
      )}

      <AnimatePresence>
        {isFinal && (
          <motion.div
            key="answer"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.5 }}
            style={{ padding: "6px 16px", borderRadius: 999, background: WIN, color: "#fff", fontWeight: 700, fontSize: 15 }}
          >
            Answer {problem.answer}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
