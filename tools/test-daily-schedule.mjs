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
 assert.equal(createHash("sha256").update(fs.readFileSync("src/data/dailyWeeklyBands.json")).digest("hex"),"0e64d338dddc4919593cd152aecb80161efc1030b6523b21c4b7b0de382ebd50","Published weekly bands must stay frozen");
 const ids=s.DAILY_CYCLE;assert(ids.length>=180);assert.equal(ids.length,new Set(ids).size);assert.equal(ids.length,675);
 let intermediate=0;
 for(let i=0;i<ids.length;i++){
  const date=s.addDays(s.DAILY_EPOCH,i),c={id:"legacy:"+ids[i],date,number:i+1,ref:{source:"archive",problemId:ids[i]}},next={...c,ref:{source:"archive",problemId:ids[(i+1)%ids.length]}};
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

 }
 assert(intermediate/ids.length>.5);
 // Historical launch date is immutable despite the prospective rule change.
 assert.deepEqual(s.resolveChallenge("2026-12-26"),{id:"daily-v1:2026-12-26:archive:amc8-2019-14",date:"2026-12-26",number:1,ref:{source:"archive",problemId:"amc8-2019-14"}});
 assert.equal(s.DAILY_WEEKLY_EPOCH,"2026-12-27");
 assert.equal(s.DAILY_WEEKLY_BANDS.length,3);
 assert.equal(new Set(s.DAILY_WEEKLY_BANDS.flat()).size,405);
 for(let b=0;b<3;b++){
  const pool=s.DAILY_WEEKLY_BANDS[b];assert.equal(pool.length,135);
  for(const id of pool){const p=sampleProblems.find(p=>p.id===id);assert(p.problemNumber>=11+b*5&&p.problemNumber<=15+b*5);assert(ids.includes(id));}
 }
 const seen=[new Set(),new Set(),new Set()],counts=[0,0,0],bandForDay=[2,0,0,1,1,1,2];
 let prev=dailyContent(s.resolveChallenge(s.DAILY_EPOCH)).problem;
 const firstOccurrence=new Map();
 for(let i=0;i<945;i++){
  const date=s.addDays(s.DAILY_WEEKLY_EPOCH,i),c=s.resolveChallenge(date),p=dailyContent(c).problem;
  const dow=new Date(date+"T00:00:00Z").getUTCDay(),b=bandForDay[dow];
  assert.equal(c.number,i+2);assert.equal(s.weeklyArchiveBand(date),b);
  assert(p.problemNumber>=11+5*b&&p.problemNumber<=15+5*b);
  assert.equal(p.id,s.DAILY_WEEKLY_BANDS[b][counts[b]%135]);
  if(counts[b]%135===0)seen[b].clear();
  assert(!seen[b].has(p.id));seen[b].add(p.id);counts[b]++;
  assert.notEqual(prev.category,p.category);assert.notEqual(prev.year,p.year);assert.notEqual(similar[prev.id],p.id);assert.notEqual(similar[p.id],prev.id);prev=p;
  if(!firstOccurrence.has(p.id))firstOccurrence.set(p.id,i);
  const repeated=s.resolveChallenge(s.addDays(date,945));
  assert.equal(repeated.ref.problemId,p.id);assert.notEqual(repeated.id,c.id);
 }
 assert.deepEqual(counts,[270,405,270]);
 assert.equal(firstOccurrence.size,405);
 assert(firstOccurrence.get("amc8-2019-14")>450,"Launch challenge should not recur early");
 const next=dailyContent(s.resolveChallenge(s.addDays(s.DAILY_WEEKLY_EPOCH,945))).problem;
 assert.notEqual(prev.category,next.category);assert.notEqual(prev.year,next.year);assert.notEqual(similar[prev.id],next.id);assert.notEqual(similar[next.id],prev.id);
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
 // An archive override outside the required band is rejected; original
 // fixtures remain supported, and the first dated challenge is unchanged.
 const wrongBand={date:"2026-12-27",addedOn:"2026-12-26",ref:{source:"archive",problemId:"amc8-2019-14"}};
 assert.throws(()=>s.validOverrides([wrongBand],known,originals,[],wrongBand.addedOn),/weekday/);
 assert.equal(Object.keys(s.DAILY_ORIGINALS).length,0);assert.equal(s.DAILY_OVERRIDES.length,0);
 console.log("Schedule: legacy 675 reviewed sources retained; 405 unique weekly problems, all 945 dates and cycle boundary checked for exact weekday ranges, no repeats within each band, diverse adjacent topics/years, preserved launch ID, DST/leap/midnight, future original fixture.");
}finally{await vite.close()}
