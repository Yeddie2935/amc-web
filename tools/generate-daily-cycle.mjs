// One-time editorial ordering. Do not regenerate existing cycle after launch.
import { createServer } from "vite";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
const out="src/data/dailyCycle.json";
if(existsSync(out)) throw Error("Frozen cycle already exists; append prospective overrides instead.");
const vite=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
try{
 const {sampleProblems}=await vite.ssrLoadModule("/src/data/sampleProblems.ts");
 const {getReviewedStatement,getReviewedWrittenSolution}=await vite.ssrLoadModule("/src/data/reviewedWrittenSolutions.ts");
 const {problemIds,diagramDescriptions}=JSON.parse(readFileSync("src/seo/content-overrides.json","utf8"));
 const published=new Set(problemIds);
 const similar=JSON.parse(readFileSync("src/data/similarProblems.json","utf8"));
 const pool=sampleProblems.filter(p=>p.contest==="AMC 8"&&published.has(p.id)&&getReviewedStatement(p).trim()&&p.choices?.map(c=>c.label).join("")==="ABCDE"&&p.choices.some(c=>c.label===p.answer)&&getReviewedWrittenSolution(p).length&&(!p.needsDiagram||p.imageUrls?.length)&&(!p.imageUrls?.length||p.imageUrls.every((url,i)=>diagramDescriptions[p.id]?.[i]&&existsSync("public"+url))));
 if(pool.length<180)throw Error("Insufficient eligible problems");
 const weight=p=>createHash("sha256").update("mathinking-daily-v1:"+p.id).digest("hex");
 const sorted=[...pool].sort((a,b)=>weight(a).localeCompare(weight(b)));
 const byDiff=Object.fromEntries([1,2,3,4,5].map(d=>[d,pool.filter(p=>p.difficulty===d).length]));
 const used={1:0,2:0,3:0,4:0,5:0};const cycle=[];
 const compatible=(a,b)=>!a||!b||a.year!==b.year&&a.category!==b.category&&similar[a.id]!==b.id&&similar[b.id]!==a.id;
 while(sorted.length){
  const prev=cycle.at(-1),first=cycle[0];
  const ranked=sorted.map((p,i)=>({p,i,score:(byDiff[p.difficulty]*(cycle.length+1)/pool.length-used[p.difficulty])*10+(cycle.length===0&&p.difficulty===3?20:0)})).sort((a,b)=>b.score-a.score||a.i-b.i);
  let next=ranked.find(({p})=>compatible(prev,p)&&(sorted.length>1||compatible(p,first)));
  if(!next) next=ranked.find(({p})=>!prev||prev.year!==p.year&&similar[prev.id]!==p.id&&similar[p.id]!==prev.id);
  if(!next)next=ranked[0];
  cycle.push(next.p);sorted.splice(next.i,1);used[next.p.difficulty]++;
 }
 // If a final junction violates a constraint, swap an interior candidate
 // (all four changed junctions must remain valid).
 for(let pass=0;pass<cycle.length;pass++){
  const n=cycle.length;
  const bad=cycle.findIndex((p,i)=>!compatible(p,cycle[(i+1)%n]));if(bad<0)break;
  const a=(bad+1)%n;let fixed=false;
  for(let b=1;b<n;b++){
   if(a===b||Math.abs(a-b)<=1||Math.abs(a-b)===n-1)continue;
   const pa=cycle[a],pb=cycle[b];
   if(compatible(cycle[(a+n-1)%n],pb)&&compatible(pb,cycle[(a+1)%n])&&compatible(cycle[(b+n-1)%n],pa)&&compatible(pa,cycle[(b+1)%n])){
    cycle[a]=pb;cycle[b]=pa;fixed=true;break;
   }
  }if(!fixed)throw Error("Could not repair cycle junction "+a);
 }
 if(cycle.some((p,i)=>!compatible(p,cycle[(i+1)%cycle.length])))throw Error("Bad adjacencies");
 writeFileSync(out,JSON.stringify(cycle.map(p=>p.id),null,2)+"\n");
 console.log("Frozen unique archive IDs:",cycle.length,"difficulty distribution",byDiff,"first week",cycle.slice(0,7).map(p=>[p.id,p.category,p.difficulty]));
}finally{await vite.close()}
