import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

// Compare standalone payloads against the exact bank source. Written changes
// remain indexable, while changed-length timeline steps must stay original.
const {outputText}=ts.transpileModule(fs.readFileSync("src/data/sampleProblems.ts","utf8"),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}});
const {sampleProblems}=await import("data:text/javascript;base64,"+Buffer.from(outputText).toString("base64"));
const byId=new Map(sampleProblems.map(p=>[p.id,p]));
const report=JSON.parse(fs.readFileSync(".seo-build/report.json","utf8"));
let count=0,protectedTimelines=0;
for(const entry of report.pages.filter(p=>p.kind==="problem")){
  const id=entry.path.split("/").pop(),base=byId.get(id);
  const data=JSON.parse(fs.readFileSync("dist/content/problems/"+id+".json","utf8"));
  assert(base,id);
  assert.equal(data.answer,base.answer,id);
  assert.deepEqual(data.animation,base.animation,id);
  assert.deepEqual(data.animationFrames,base.animationFrames,id);
  if(data.solutionSteps.length!==base.solutionSteps.length){
    assert.deepEqual(data.animationSolutionSteps,base.solutionSteps,id+" original timeline");
    protectedTimelines++;
  }else assert.equal(data.animationSolutionSteps,undefined,id);
  count++;
}
assert(count>=203);
console.log("Verified original animation timeline data for "+count+" standalone pages; "+protectedTimelines+" edited-length written proofs protected.");
