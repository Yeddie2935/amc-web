import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { Writable } from "node:stream";
import path from "node:path";
import { createElement, Suspense } from "react";
import { renderToPipeableStream } from "react-dom/server";
import { createServer } from "vite";

// Render the actual registered scene for every frame of every archive problem.
// React's streaming renderer waits for the selected lazy scene to load; any
// asynchronous import/export errors fail the test. An optional checkout of the
// pre-split renderer provides a byte-for-byte visual markup comparison.
async function render(element) {
  let html = "";
  return new Promise((resolve, reject) => {
    const output = new Writable({write(chunk, _encoding, done) { html += String(chunk); done(); }});
    output.on("finish", () => resolve(html));
    output.on("error", reject);
    const stream = renderToPipeableStream(element, {
      onAllReady() { stream.pipe(output); },
      onError(error) { reject(error); },
    });
  });
}
async function collect(root) {
  const server = await createServer({
    root: path.resolve(root),
    cacheDir: path.resolve(".seo-build", `scene-test-${root === "." ? "current" : "baseline"}`),
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
    appType: "custom",
  });
  try {
    const {sampleProblems} = await server.ssrLoadModule("/src/data/sampleProblems.ts");
    const {ProblemAnimationStage} = await server.ssrLoadModule("/src/components/animation/ProblemAnimationStage.tsx");
    const {getExplanationSteps} = await server.ssrLoadModule("/src/components/animation/explanation.ts");
    const {isWalkthroughScene} = await server.ssrLoadModule("/src/components/animation/sceneRegistry.ts");
    const records = new Map();
    let frames = 0, equationFallbacks = 0;
    for (const problem of [...sampleProblems, {...sampleProblems[0], id:"invalid-scene-data-test", animation:{type:"unrecognized-scene",data:{}}}]) {
      const totalSteps = getExplanationSteps(problem).length;
      const fallback = isWalkthroughScene(problem);
      if (fallback) equationFallbacks++;
      const hash = createHash("sha256").update(String(fallback));
      for (let step = 0; step < totalSteps; step++) {
        const html = await render(createElement(Suspense, {fallback:"Loading scene…"},
          createElement(ProblemAnimationStage, {problem, step, totalSteps})));
        assert.match(html, new RegExp(`class="fmj-fixed-stage" data-step="${step}"`), problem.id);
        assert(!html.includes("Loading scene…"), `${problem.id} unresolved lazy scene`);
        hash.update(html);
        frames++;
      }
      records.set(problem.id, hash.digest("hex"));
    }
    assert.equal(isWalkthroughScene({ ...sampleProblems[0], animation: undefined }), true);
    assert.equal(isWalkthroughScene({ ...sampleProblems[0], animation: { type:"unrecognized-scene", data:{} } }), true);
    console.log(`${root}: ${sampleProblems.length} archive problems, ${frames} frames incl. invalid-data fallback, ${equationFallbacks} equation selections.`);
    return records;
  } finally {
    await server.close();
  }
}
const current = await collect(".");
if (process.argv[2]) {
  const baseline = await collect(process.argv[2]);
  assert.deepEqual(current, baseline, "Rendered scene markup changed from the baseline");
  console.log("Every rendered animation frame matches the pre-split baseline exactly.");
}
