import assert from "node:assert/strict";import {createServer} from "vite";
const vite=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
try{
 const s=await vite.ssrLoadModule("/src/lib/dailySchedule.ts"),p=await vite.ssrLoadModule("/src/lib/dailyProgress.ts"),{dailyContent:c}=await vite.ssrLoadModule("/src/lib/dailyData.ts");
 const at=d=>Date.parse(d+"T17:00:00Z");const d=i=>s.addDays(s.DAILY_EPOCH,i);let raw=null;const storage={getItem:()=>raw,setItem:(k,v)=>{assert.equal(k,p.DAILY_STORAGE_KEY);raw=v}};
 const choice=i=>c(s.resolveChallenge(d(i))).problem.answer;
 const wrong=i=>choice(i)==="A"?"B":"A";
 let records={};
 for(const i of [0,1]){const r=p.recordDailyAttempt(storage,records,d(i),i===0?wrong(i):choice(i),c,at(d(i)));assert(r.saved);records=r.records}
 assert.equal(p.dailyStats(records,d(2),c).streak,2);assert.equal(p.dailyStats(records,d(3),c).streak,0);
 assert.equal(p.dailyStats(records,d(2),c).correct,1);
 // Archive practice cannot revive a missed streak, or change a scored result.
 records=p.recordDailyAttempt(storage,records,d(2),choice(2),c,at(d(3))).records;
 assert.equal(p.dailyStats(records,d(3),c).streak,0);assert.equal(p.dailyStats(records,d(3),c).completed,3);
 records=p.recordDailyAttempt(storage,records,d(3),wrong(3),c,at(d(3))).records;
 assert.equal(p.dailyStats(records,d(3),c).streak,1);
 assert.equal(p.recordDailyAttempt(storage,{},d(3),choice(3),c,at(d(3))+1).records[d(3)].choice,wrong(3));
 assert.deepEqual(p.readDailyHistory(storage,c,at(d(3))+1).records,records);
 const bad={...records,[d(4)]:{date:d(4),challengeId:"bad",choice:"E",submittedAt:at(d(4))}};
 raw=JSON.stringify({version:1,records:bad});const restored=p.readDailyHistory(storage,c,at(d(4)));assert(restored.warning);assert.deepEqual(restored.records,records);
 raw="{broken";assert(p.readDailyHistory(storage,c,at(d(4))).warning);
 const blocked={getItem(){throw Error()},setItem(){throw Error()}};
 const blockedResult=p.recordDailyAttempt(blocked,records,d(4),choice(4),c,at(d(4)));assert(!blockedResult.saved);assert(blockedResult.warning);assert(blockedResult.records[d(4)]);
 const readOnly={getItem:()=>JSON.stringify({version:1,records}),setItem(){throw Error()}};
 assert(!p.recordDailyAttempt(readOnly,{},d(4),choice(4),c,at(d(4))).saved);
 assert.equal(p.recordDailyAttempt(storage,records,d(5),choice(5),c,at(d(4))).records[d(5)],undefined);
 // Existing V1 browser progress must remain valid across the new policy.
 const oldRecord={date:"2026-12-26",challengeId:"daily-v1:2026-12-26:archive:amc8-2019-14",choice:"A",submittedAt:at("2026-12-26")};
 raw=JSON.stringify({version:1,records:{"2026-12-26":oldRecord}});
 assert.deepEqual(p.readDailyHistory(storage,c,at("2026-12-27")).records,{"2026-12-26":oldRecord});
 const continued=p.recordDailyAttempt(storage,{},"2026-12-27",choice(1),c,at("2026-12-27"));
 assert.equal(p.dailyStats(continued.records,"2026-12-27",c).streak,2);
 const valid=records[d(0)];const stale={...valid,choice:choice(0),submittedAt:valid.submittedAt+100};assert.deepEqual(p.mergeDailyHistory({[d(0)]:stale},{[d(0)]:valid})[d(0)],valid);
 console.log("Daily state: immutable attempts, participation and accuracy, missed day/yesterday carry, archive practice, corruption, stale/future/blocked/read-only storage, cross-tab earliest merge.");
}finally{await vite.close()}
