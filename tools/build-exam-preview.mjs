import fs from "node:fs/promises";
import path from "node:path";
import {build} from "vite";
import react from "@vitejs/plugin-react";
import ts from "typescript";
const out=path.resolve(".seo-build/mock-exam-preview");
await build({configFile:false,define:{"process.env.NODE_ENV":JSON.stringify("production")},plugins:[react()],build:{outDir:out,emptyOutDir:true,lib:{entry:path.resolve("tools/exam-preview-entry.tsx"),name:"MathinkingExamPreview",formats:["iife"],fileName:"preview"},cssCodeSplit:false,minify:true}});
const files=await fs.readdir(out);
const jsFile=files.find(x=>x.endsWith(".js"));const cssFile=files.find(x=>x.endsWith(".css"));
if(!jsFile||!cssFile)throw Error("Preview assets incomplete");
const js=(await fs.readFile(path.join(out,jsFile),"utf8")).replace(/<\/script/gi,"<\\/script");
const css=await fs.readFile(path.join(out,cssFile),"utf8");
const source=await fs.readFile("src/data/sampleProblems.ts","utf8");
const {outputText}=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}});
const {sampleProblems}=await import("data:text/javascript;base64,"+Buffer.from(outputText).toString("base64"));
const imageUrls=[...new Set(sampleProblems.flatMap(p=>p.imageUrls??[]))];
const diagrams={};
for(const url of imageUrls){
 if(!/^\/amc8-diagrams\/[\w/-]+\.(?:png|svg)$/.test(url))throw Error("Unexpected preview diagram "+url);
 const bytes=await fs.readFile("public"+url);
 diagrams[url]=`data:image/${url.endsWith(".svg")?"svg+xml":"png"};base64,${bytes.toString("base64")}`;
}
const diagramScript=JSON.stringify(diagrams);
const output=process.argv[2]??"../Mathinking-Mock-Exam-Working-Preview.html";
await fs.writeFile(output,`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><base href="https://www.mathinking.org/"><title>Mathinking mock exam — private preview</title><style>${css}</style></head><body><div id="root"></div><script>window.__MOCK_EXAM_DIAGRAMS__=${diagramScript};</script><script>${js}</script></body></html>`);
console.log("Working preview generated from actual exam component with "+imageUrls.length+" embedded diagram files:",output);
