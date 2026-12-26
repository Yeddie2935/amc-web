import fs from "node:fs";import {createServer} from "vite";
const v=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
try{
 const {curriculumNodes}=await v.ssrLoadModule("/src/data/curriculum/index.ts");
 const {getLessonBundle}=await v.ssrLoadModule("/src/data/lessons/index.ts");
 const manifest=Object.fromEntries(curriculumNodes.map(n=>{const l=getLessonBundle(n.id).lesson;return [n.id,{title:l.title,minutes:l.estimatedMinutes,beatIds:l.beats.map(b=>b.id),bankIds:[...new Set([...l.beats.filter(b=>b.kind==="problem"&&b.source==="bank").map(b=>b.problemId),...(l.practice?.excludeProblemIds??[])])]}]}));
 if(Object.keys(manifest).length!==50)throw Error("Expected 50 published lessons");
 fs.writeFileSync("src/data/studyLessonManifest.json",JSON.stringify(manifest,null,2)+"\n");
 console.log("Derived 50 lightweight lesson titles, minutes, beat prefixes and exposed archive IDs.");
}finally{await v.close()}
