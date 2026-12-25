import { AnimatePresence, motion } from "motion/react";
import type { AnimatedSceneProps } from "./types";
import { num, sceneData } from "./sceneKit";

const numberFont = "ui-monospace, SFMono-Regular, Menlo, monospace";
const INK = "#1f2a44";
const IND = "#4338ca";
const WIN = "#16a34a";
const BAD = "#dc2626";

/**
 * The original diagram shades only the L on the left and below the central
 * square. Enclose that L in a rectangle touching the central square, then
 * subtract the central square. The complementary upper-right L is white.
 * Data: { segments: [left width, center side, lower width] }.
 */
export function ShadedLSquareScene({ problem, step, totalSteps }: AnimatedSceneProps) {
  const data = sceneData(problem);
  const segments = (Array.isArray(data.segments) ? data.segments : [1, 3, 1]).map((v) => Math.max(1, num(v, 1)));
  const [s1, s2, s3] = segments;
  const side = s1 + s2 + s3;

  const containerWidth = s1 + s2;
  const containerHeight = s2 + s3;
  const containerArea = containerWidth * containerHeight;
  const centerArea = s2 * s2;
  const shaded = containerArea - centerArea;
  const answerOk = problem.shortAnswer == null || String(shaded) === String(problem.shortAnswer).trim();
  const failure = !answerOk ? `computed ${shaded}, stored answer is ${problem.shortAnswer}` : "";

  const last = totalSteps - 1;
  const isFinal = step >= last;
  const showContainer = step >= 1 || isFinal;

  const unit = 32;
  const ox = 40;
  const oy = 20;
  const W = 300;
  const H = 220;

  const caption = isFinal
    ? `${containerArea} − ${centerArea} = ${shaded}`
    : showContainer
    ? `${containerWidth} × ${containerHeight} − ${s2} × ${s2}`
    : `only the left and lower L is shaded`;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: "100%", padding: "8px 4px" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: 320 }}>
        {/* Outer boundary and the three squares of the actual statement diagram. */}
        <rect x={ox} y={oy} width={side * unit} height={side * unit} fill="#fff" stroke={INK} strokeWidth={2} />
        <rect x={ox} y={oy} width={s1 * unit} height={s1 * unit} fill="none" stroke={INK} strokeWidth={1.5} />
        <rect x={ox + s1 * unit} y={oy + s1 * unit} width={s2 * unit} height={s2 * unit} fill="none" stroke={INK} strokeWidth={1.5} />
        <rect x={ox + (s1 + s2) * unit} y={oy + (s1 + s2) * unit} width={s3 * unit} height={s3 * unit} fill="none" stroke={INK} strokeWidth={1.5} />

        {/* Only the left and bottom strips are shaded, never the other L. */}
        <path
          d={`M ${ox} ${oy + s1 * unit}
              H ${ox + s1 * unit}
              V ${oy + (s1 + s2) * unit}
              H ${ox + (s1 + s2) * unit}
              V ${oy + side * unit}
              H ${ox} Z`}
          fill={isFinal ? WIN : IND}
          fillOpacity={0.45}
          stroke={INK}
          strokeWidth={1.5}
        />
        {showContainer && (
          <motion.rect
            x={ox}
            y={oy + s1 * unit}
            width={containerWidth * unit}
            height={containerHeight * unit}
            fill="none"
            stroke={IND}
            strokeWidth={2}
            strokeDasharray="4 3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />
        )}

        <text x={ox + (s1 * unit) / 2} y={oy - 6} textAnchor="middle" fontSize="10" fontWeight="800" fill={IND} fontFamily={numberFont}>
          {s1}
        </text>
        <text x={ox + s1 * unit + (s2 * unit) / 2} y={oy - 6} textAnchor="middle" fontSize="10" fontWeight="800" fill={IND} fontFamily={numberFont}>
          {s2}
        </text>
        <text x={ox + (s1 + s2) * unit + (s3 * unit) / 2} y={oy - 6} textAnchor="middle" fontSize="10" fontWeight="800" fill={IND} fontFamily={numberFont}>
          {s3}
        </text>

        {showContainer && (
          <>
            <text x={ox + s1 * unit + (s2 * unit) / 2} y={oy + s1 * unit + (s2 * unit) / 2 + 4} textAnchor="middle" fontSize="10.5" fontWeight="800" fill={INK} fontFamily={numberFont}>
              {centerArea}
            </text>
            <text x={ox + (containerWidth * unit) / 2} y={oy + side * unit + 14} textAnchor="middle" fontSize="10" fontWeight="800" fill={IND} fontFamily={numberFont}>
              {containerWidth}
            </text>
            <text x={ox - 10} y={oy + s1 * unit + (containerHeight * unit) / 2 + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill={IND} fontFamily={numberFont}>
              {containerHeight}
            </text>
          </>
        )}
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
