import assert from "node:assert/strict";
import fs from "node:fs";
import {createHash} from "node:crypto";
import {createServer} from "vite";
const vite=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
try{
 const s=await vite.ssrLoadModule("/src/lib/dailySchedule.ts");
 const {dailyContent}=await vite.ssrLoadModule("/src/lib/dailyData.ts");
 const {sampleProblems}=await vite.ssrLoadModule("/src/data/sampleProblems.ts");
 const {createCatalog}=await vite.ssrLoadModule("/src/seo/catalog.server.ts");
 const catalog=createCatalog();
 const similar=JSON.parse(fs.readFileSync("src/data/similarProblems.json","utf8"));
 assert.equal(createHash("sha256").update(fs.readFileSync("src/data/dailyCycle.json")).digest("hex"),"3feaff50508a9eb14f2dfcd6ced03018f6d12a18f26f86035acd49816631c903","Frozen V1 ordering must never change");
 const ids=s.DAILY_CYCLE;assert(ids.length>=180);assert.equal(ids.length,new Set(ids).size);assert.equal(ids.length,675);
 let intermediate=0;
 for(let i=0;i<ids.length;i++){
  const date=s.addDays(s.DAILY_EPOCH,i),c=s.resolveChallenge(date),next=s.resolveChallenge(s.addDays(s.DAILY_EPOCH,(i+1)%ids.length));
  assert.equal(c.ref.problemId,ids[i]);assert.equal(c.number,i+1);
  const data=dailyContent(c),p=data.problem,q=dailyContent(next).problem;
  assert.equal(p.contest,"AMC 8");assert.equal(p.sourceType,"AMC");assert.equal(p.license,"CC BY-NC-SA");
  assert(p.sourceName&&p.statement.trim()&&p.solutionSteps.length);
  assert.equal(p.choices.map(c=>c.label).join(""),"ABCDE");assert(p.choices.every(c=>c.text.trim()));assert(p.choices.some(c=>c.label===p.answer));
  assert.equal(catalog.resolve(data.reviewPath.split("#")[0]).problem.id,p.id);
  if(p.needsDiagram)assert(p.imageUrls?.length);
  (p.imageUrls??[]).forEach((url,j)=>{assert(data.diagramDescriptions[j]);assert(fs.existsSync("public"+url))});
  assert.notEqual(p.category,q.category);assert.notEqual(p.year,q.year);assert.notEqual(similar[p.id],q.id);assert.notEqual(similar[q.id],p.id);
  if(p.difficulty===2||p.difficulty===3)intermediate++;
  assert.equal(s.resolveChallenge(s.addDays(date,ids.length)).ref.problemId,p.id);
 }
 assert(intermediate/ids.length>.5);
 assert.equal(s.easternDate(Date.parse("2027-01-01T04:59:59Z")),"2026-12-31");
 assert.equal(s.easternDate(Date.parse("2027-01-01T05:00:00Z")),"2027-01-01");
 for(const [t,day,hours] of [["2027-03-14T05:00:00Z","2027-03-14",23],["2027-11-07T04:00:00Z","2027-11-07",25]]){
  assert.equal(s.easternDate(Date.parse(t)),day);assert.equal(s.millisecondsUntilNextEasternDay(Date.parse(t)),hours*3600000);
 }
 assert.equal(s.addDays("2028-02-28",1),"2028-02-29");assert.equal(s.addDays("2028-02-29",1),"2028-03-01");assert.equal(s.dayNumber("2027-02-29"),null);
 for(const search of ["?date=2026-12-25","?date=2027-01-01","?date=2026-11-31","?date=bad","?date=2026-12-26&date=2026-12-27"])assert(s.selectDailyDate(search,"2026-12-30").invalid);
 const known=new Set(ids),first=s.resolveChallenge(s.DAILY_EPOCH),date=s.addDays(s.DAILY_EPOCH,10);
 const original={problem:{...sampleProblems[0],id:"fixture",sourceType:"Original",license:"Original",contest:"Original"},reviewPath:"/original/fixture",diagramDescriptions:[]};
 const originals={fixture:original},o={date,addedOn:s.addDays(date,-1),ref:{source:"original",originalId:"fixture"}};
 s.validOverrides([o],known,originals,[],o.addedOn);assert.equal(dailyContent(s.resolveChallenge(date,[o]),originals).problem.id,"fixture");
 assert.deepEqual(s.resolveChallenge(s.DAILY_EPOCH,[o]),first);
 for(let i=0;i<ids.length;i++){const d=s.addDays(s.DAILY_EPOCH,i);if(d!==date)assert.deepEqual(s.resolveChallenge(d,[o]),s.resolveChallenge(d));}
 assert.throws(()=>s.validOverrides([o],known,originals,[],date));assert.throws(()=>s.validOverrides([],known,originals,[o]));assert.throws(()=>s.validOverrides([{...o,ref:{source:"archive",problemId:ids[0]}}],known,originals,[o]));
 assert.equal(Object.keys(s.DAILY_ORIGINALS).length,0);assert.equal(s.DAILY_OVERRIDES.length,0);
 console.log("Schedule: 675 valid unique reviewed sources, all cycle junctions category/year/similarity safe, "+intermediate+" level 2–3, DST/leap/midnight, immutable dated override fixture and exhaustion tested.");
}finally{await vite.close()}
