// One-time deterministic ordering for the prospective weekly rotation.
// Never regenerate or edit published schedules. A later policy needs a new effective date.
import { createServer } from "vite";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
const out="src/data/dailyWeeklyBands.json";
if(existsSync(out))throw Error("Weekly rotation is frozen; don't regenerate it.");
const vite=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
try{
 const {sampleProblems}=await vite.ssrLoadModule("/src/data/sampleProblems.ts");
 const bank=new Map(sampleProblems.map(p=>[p.id,p]));
 const legacy=JSON.parse(readFileSync("src/data/dailyCycle.json","utf8"));
 const similar=JSON.parse(readFileSync("src/data/similarProblems.json","utf8"));
 const bands=[[],[],[]];
 for(const id of legacy){const p=bank.get(id);if(p.problemNumber>=11)bands[Math.floor((p.problemNumber-11)/5)].push(id)}
 if(bands.some(b=>b.length!==135))throw Error("Expected 135 vetted archive problems per band");
 function put(band,id,index){const i=band.indexOf(id);if(i<0)throw Error("Missing fixed problem");[band[index],band[i]]=[band[i],band[index]];}
 // Today's first-ever challenge remains unchanged; delay its next appearance
 // until the end of the early-band cycle. Keep the independently reviewed
 // diagram example on Dec 31 for the existing QA scenario.
 put(bands[0],legacy[0],134);
 put(bands[1],"amc8-2007-16",1);
 const fixed=(b,i)=>b===0&&i===134||b===1&&i===1;
 // 135 weeks is one common repeat period for all three fixed permutations.
 // First day (2026-12-27) is a Sunday.
 const days=945,counters=[0,0,0],slots=[];
 for(let i=0;i<days;i++){const dow=i%7;const b=dow===0||dow===6?2:dow<=2?0:1;slots.push([b,counters[b]++%135]);}
 const at=i=>{const [b,j]=slots[(i+days)%days];return bands[b][j]};
 const compatible=(a,b)=>{const p=bank.get(a),q=bank.get(b);return p.year!==q.year&&p.category!==q.category&&similar[a]!==b&&similar[b]!==a;};
 const edges=[...Array(days).keys(),days];
 const cost=i=>i===days?Number(!compatible(legacy[0],at(0))):Number(!compatible(at(i),at(i+1)));
 const affected=Array.from({length:3},()=>Array.from({length:135},()=>new Set()));
 for(const i of edges){const pair=i===days?[slots[0]]:[slots[i],slots[(i+1)%days]];for(const [b,j] of pair)affected[b][j].add(i)}
 let score=edges.reduce((v,i)=>v+cost(i),0);
 // Seeded local-search swaps preserve membership and the fixed editorial slots.
 let seed=0x4719bcf3;
 const rng=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296};
 for(let t=0;score&&t<2000000;t++){
  const b=Math.floor(rng()*3),x=Math.floor(rng()*135),y=Math.floor(rng()*135);
  if(x===y||fixed(b,x)||fixed(b,y))continue;
  const changed=[...new Set([...affected[b][x],...affected[b][y]])];
  const before=changed.reduce((v,i)=>v+cost(i),0);
  [bands[b][x],bands[b][y]]=[bands[b][y],bands[b][x]];
  const delta=changed.reduce((v,i)=>v+cost(i),0)-before;
  const heat=t<50000?.35:0.12;
  if(delta<=0||rng()<Math.exp(-delta/heat)){score+=delta;}else [bands[b][x],bands[b][y]]=[bands[b][y],bands[b][x]];
 }
 if(score!==0||edges.some(i=>cost(i)))throw Error("Could not construct diverse weekly rotation: "+score+" incompatible junctions");
 writeFileSync(out,JSON.stringify(bands,null,2)+"\n");
 console.log("Frozen weekly bands: 3 × 135 problems; all 945 dates and wrap validated; first 7 IDs:",slots.slice(0,7).map(([b,i])=>bands[b][i]));
}finally{await vite.close()}
