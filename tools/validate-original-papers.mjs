import fs from "node:fs/promises";
import path from "node:path";
import {createHash} from "node:crypto";
import {pathToFileURL} from "node:url";
import ts from "typescript";
const hash=bytes=>createHash("sha256").update(bytes).digest("hex");
function canonical(value){
 if(Array.isArray(value))return "["+value.map(canonical).join(",")+"]";
 if(value&&typeof value==="object")return "{"+Object.keys(value).sort().map(k=>JSON.stringify(k)+":"+canonical(value[k])).join(",")+"}";
 return JSON.stringify(value);
}
// Single source of truth for structural validation; strip the registry imports
// and exports below the validator when running the Node content gate.
async function loadValidator(){
 const source=await fs.readFile("src/lib/originalPaperRegistry.ts","utf8");
 const pure=source.slice(0,source.indexOf("export const approvedOriginalPapers")).replace(/^import .*?;\s*$/gm,"");
 const js=ts.transpileModule(pure,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
 return (await import("data:text/javascript;base64,"+Buffer.from(js).toString("base64"))).validateOriginalPapers;
}
const paperAssetUrls=paper=>[...paper.problems.flatMap(q=>q.imageUrls??[]),...Object.values(paper.visualExplanations??{}).flatMap(v=>v.frames.map(f=>f.imageUrl))];
async function inspectDiagrams(paper,root){
 const diagramHashes={};
 for(const url of paperAssetUrls(paper)){
  if(!root)throw Error("Diagram root missing for "+paper.id);
  const file=path.resolve(root,url.slice("/original-diagrams/".length));
  const rel=path.relative(path.resolve(root),file);if(rel.startsWith("..")||!rel)throw Error("Unsafe diagram path");
  const bytes=await fs.readFile(file);
  if(url.endsWith(".svg")){
   const svg=bytes.toString("utf8"),tag=svg.match(/<svg\b[^>]*>/)?.[0];
   if(!tag||!(Number(tag.match(/\swidth="(\d+)"/)?.[1])>0)||!(Number(tag.match(/\sheight="(\d+)"/)?.[1])>0)||/<(?:script|foreignObject|image|use|iframe)\b|\bon\w+\s*=|\b(?:href|xlink:href)\s*=/i.test(svg))throw Error("Invalid or externally linked original SVG: "+url);
  }else if(bytes.length<24||bytes.subarray(0,8).toString("hex")!=="89504e470d0a1a0a"||!bytes.readUInt32BE(16)||!bytes.readUInt32BE(20))throw Error("Invalid original PNG: "+url);
  diagramHashes[url]=hash(bytes);
 }
 return diagramHashes;
}
export async function validateRegistryFiles(privateOriginal=false){
 const validate=await loadValidator();
 const lessonIds=new Set(Object.keys(JSON.parse(await fs.readFile("src/data/studyLessonManifest.json","utf8"))));
 const approved=validate(JSON.parse(await fs.readFile("src/data/original-approved-papers.json","utf8")),false,lessonIds);
 const sentinel=JSON.parse(await fs.readFile("src/data/original-private-preview.json","utf8"));
 if(!Array.isArray(sentinel)||sentinel.length)throw Error("Private sentinel must stay empty");
 const allowed=new Set(approved.flatMap(p=>paperAssetUrls(p).map(u=>u.slice("/original-diagrams/".length))));
 async function inventory(dir,prefix=""){
  for(const entry of await fs.readdir(dir,{withFileTypes:true})){
   const name=prefix+entry.name;
   if(entry.isDirectory())await inventory(path.join(dir,entry.name),name+"/");
   else if(!entry.isFile()||!allowed.has(name))throw Error("Unapproved original asset under public/: "+name);
  }
 }
 try{await inventory("public/original-diagrams")}catch(e){if(e.code!=="ENOENT")throw e}
 const candidate=privateOriginal?validate(JSON.parse(await fs.readFile(process.env.MATHINKING_PRIVATE_ORIGINAL_PREVIEW,"utf8")),true,lessonIds):[];
 validate([...approved,...candidate],true,lessonIds);
 for(const [group,root] of [[approved,"public/original-diagrams"],[candidate,process.env.MATHINKING_PRIVATE_ORIGINAL_DIAGRAMS]])for(const paper of group){
  const {reviewState,humanSignoff,...body}=paper;
  const contentDigest=hash(canonical({paper:body,diagrams:await inspectDiagrams(paper,root)}));
  if(reviewState==="human-approved"&&humanSignoff.contentDigest!==contentDigest)throw Error("Approved paper bytes changed; bump version and get fresh human approval: "+paper.id);
  console.log(paper.id,"v"+paper.version,reviewState,contentDigest);
 }
 console.log("Original registry checked:",approved.length,"human approved,",candidate.length,"private candidates");
 return {approved,candidate};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href)await validateRegistryFiles(process.argv.includes("--private-original"));
