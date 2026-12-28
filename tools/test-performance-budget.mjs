import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";

// Enforce download boundaries using Vite's real build manifest rather than
// relying on source imports alone. Budgets include the transitive static JS
// closure, excluding the shell for feature-specific limits. Dynamic imports
// are counted only when the interaction requests that feature.
const out = process.argv[2] ?? "dist";
const manifest = JSON.parse(fs.readFileSync(path.join(out, ".vite/manifest.json")));
function closure(entry) {
  const seen = new Set();
  function add(key) {
    if (seen.has(key)) return;
    assert(manifest[key], `Missing manifest key ${key}`);
    seen.add(key);
    for (const dep of manifest[key].imports ?? []) add(dep);
  }
  add(entry);
  return seen;
}
function without(closure, excluded) { return new Set([...closure].filter(k => !excluded.has(k))); }
function bytes(keys) {
  let raw=0,gzip=0;
  for (const key of keys) {
    const data=fs.readFileSync(path.join(out, manifest[key].file));
    raw+=data.length;gzip+=gzipSync(data).length;
  }
  return {raw,gzip};
}
const lessonKey = "src/components/seo/LessonFeature.tsx";
const problemKey = "src/components/seo/ProblemFeature.tsx";
const playerKey = "src/components/animation/AnimationRenderer.tsx";
const stageKey = Object.keys(manifest).find(k=>manifest[k].name==="ProblemAnimationStage");
assert(stageKey, "Missing stage");
const shell = closure("index.html"), lesson=closure(lessonKey), problem=closure(problemKey), player=closure(playerKey), stage=closure(stageKey);
const sceneKeys=Object.keys(manifest).filter(k=>k.startsWith("src/components/animation/scenes/")&&manifest[k].isDynamicEntry);
assert(sceneKeys.length>=650,"Custom scenes have merged into an eager bundle");
assert(sceneKeys.every(key=>manifest[stageKey].dynamicImports?.includes(key)), "Scene is not a deferred stage import");
for(const [label,keys] of [["shell",shell],["lesson initial",lesson],["problem initial",problem]]) {
  assert(!keys.has(stageKey),`${label} eagerly loads animation stage`);
  assert(!sceneKeys.some(key=>keys.has(key)),`${label} eagerly loads a custom scene`);
  assert(![...keys].some(key=>/similarProblems|sampleProblems/.test(key)),`${label} eagerly loads the full problem bank`);
}
assert(manifest[lessonKey].dynamicImports?.includes(stageKey),"Lesson does not defer animation stage");
assert(!sceneKeys.some(key=>player.has(key)),"Player loads custom scene before selection");
const actual={
  shell: bytes(shell),
  lessonInitial:bytes(without(lesson,shell)),
  problemInitial:bytes(without(problem,shell)),
  playerCore:bytes(without(player,shell)),
  stageCore:bytes(without(stage,shell)),
};
assert(actual.shell.gzip<=165*1024,"Shell gzip budget exceeded");
assert(actual.lessonInitial.gzip<=100*1024,"Initial lesson gzip budget exceeded");
assert(actual.problemInitial.gzip<=30*1024,"Initial standalone problem gzip budget exceeded");
assert(actual.playerCore.gzip<=150*1024,"Animation player gzip budget exceeded");
assert(actual.stageCore.gzip<=145*1024,"Stage gzip budget exceeded");
const sceneTransfers=sceneKeys.map(key=>({
  key, ...bytes(without(closure(key),new Set([...shell,...stage]))),
}));
const worst=sceneTransfers.reduce((a,b)=>a.gzip>b.gzip?a:b);
assert(worst.gzip<=30*1024,`Selected custom scene budget exceeded: ${worst.key}`);
console.log(JSON.stringify({gzipJsBytes:actual,customSceneCount:sceneKeys.length,worstIndividualScene:worst},null,2));
