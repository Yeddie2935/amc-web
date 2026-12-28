import assert from "node:assert/strict";
import {randomUUID} from "node:crypto";
import {createServer} from "vite";
const vite=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
try {
 const timing=await vite.ssrLoadModule("/src/lib/dailyTiming.ts"), community=await vite.ssrLoadModule("/src/lib/dailyCommunity.ts");
 const schedule=await vite.ssrLoadModule("/src/lib/dailySchedule.ts"), progress=await vite.ssrLoadModule("/src/lib/dailyProgress.ts");
 const {dailyContent}=await vite.ssrLoadModule("/src/lib/dailyData.ts"), api=await vite.ssrLoadModule("/api/daily-community.ts"), share=await vite.ssrLoadModule("/src/lib/dailyShare.ts");
 const clock=timing.createDailyClock(3000);
 clock.resume(1000);assert.equal(clock.elapsed(5000),7000);clock.pause(5000);
 assert.equal(clock.elapsed(605000),7000);clock.resume(605000);clock.merge(8000,605500);assert.equal(clock.pause(606500),9000);
 const memory=new Map(),storage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v),removeItem:k=>memory.delete(k)};
 timing.saveDailyElapsed(storage,"fixture",9000);assert.equal(timing.loadDailyElapsed(storage,"fixture"),9000);
 assert.equal(timing.saveDailyElapsed(storage,"fixture",7000),9000);timing.clearDailyElapsed(storage,"fixture");assert.equal(timing.loadDailyElapsed(storage,"fixture"),0);
 assert.equal(timing.formatDailyTime(75400),"1:15");assert.equal(timing.formatDailyTime(3700000),"1:01:40");
 assert(!timing.validDailyElapsed(-1));assert(!timing.validDailyElapsed(Infinity));assert(!timing.validDailyElapsed(86400001));
 assert.deepEqual([0,29999,30000,59999,60000,119999,120000,180000,300000].map(community.dailyTimeBin),[0,0,1,1,2,2,3,4,5]);
 assert.deepEqual(community.publishCommunityCounts([1,1,1,1,1,0,1,0,0,0,0]),{answerCounts:null,correctTimedCounts:null});
 const counts=[1,1,12,1,1,2,2,3,2,2,1];assert.deepEqual(community.publishCommunityCounts(counts),{answerCounts:counts.slice(0,5),correctTimedCounts:counts.slice(5)});
 assert.throws(()=>community.publishCommunityCounts([0,0,0,0,0,1,0,0,0,0,0]));
 assert(!community.validCommunityResult({answerCounts:[1,0,0,0,0],correctTimedCounts:null}));
 const date="2026-12-27",now=Date.parse(date+"T17:00:00Z"),challenge=schedule.resolveChallenge(date),correct=dailyContent(challenge).problem.answer;
 const token=randomUUID(),payload={date,challengeId:challenge.id,choice:correct,token,elapsedMs:75400};
 const submission=api.validateSubmission(payload,now);assert(submission);assert.equal(submission.bin,"t2");assert.notEqual(submission.receipt,token);
 const wrong=correct==="A"?"B":"A";assert.equal(api.validateSubmission({...payload,choice:wrong},now).bin,"");
 assert.equal(api.validateSubmission({...payload,elapsedMs:0},now).bin,"");
 assert.equal(api.validateSubmission({...payload,elapsedMs:undefined},now).bin,"");
 for(const invalid of [{...payload,date:"2026-12-26"},{...payload,challengeId:"bad"},{...payload,choice:"F"},{...payload,token:"fake"},{...payload,elapsedMs:-1}])assert.equal(api.validateSubmission(invalid,now),null);
 const r=progress.recordDailyAttempt(storage,{},date,correct,dailyContent,now,{elapsedMs:75400,communityToken:token});
 assert.equal(r.records[date].elapsedMs,75400);assert.equal(r.records[date].communityToken,token);
 assert.deepEqual(progress.readDailyHistory(storage,dailyContent,now).records,r.records);
 assert.equal(progress.recordDailyAttempt(storage,{},date,wrong,dailyContent,now+1000,{elapsedMs:1200}).records[date].elapsedMs,75400);
 assert(share.dailyShareText(date,"solved",false,75400).includes("Time: 1:15"));
 assert(!share.dailyShareText(date,"solved",false,75400).includes(token));
 const archive=progress.validDailyRecord({...r.records[date],submittedAt:now+86400000},date,dailyContent,now+86400000);assert(!archive.communityToken);
 // Exercise the REST contract with a deterministic Redis stand-in (no live
 // submissions or stored fake data). Production uses one atomic Lua command.
 const seen=new Set(),counters=Array(11).fill(0);
 const mock=async(url,init)=>{
  assert.equal(url,"https://example.test");assert.equal(init.headers.Authorization,"Bearer credential");
  const [command,script,keyCount,seenKey,countKey,receipt,choice,bin]=JSON.parse(init.body);
  assert.equal(command,"EVAL");assert.equal(keyCount,2);assert(script.includes("SADD"));assert(script.includes("HINCRBY"));assert(script.includes("EXPIRE"));
  assert(seenKey.includes("preview:local"));assert(countKey.endsWith(":counts"));
  if(!seen.has(receipt)){seen.add(receipt);counters[community.COMMUNITY_CHOICES.indexOf(choice)]++;if(bin)counters[5+Number(bin[1])]++}
  return Response.json({result:counters});
 };
 const env={UPSTASH_REDIS_REST_URL:"https://example.test/",UPSTASH_REDIS_REST_TOKEN:"credential"};
 for(let i=0;i<10;i++)await api.countSubmission(api.validateSubmission({...payload,token:randomUUID()},now),env,mock);
 const a=await api.countSubmission(submission,env,mock),b=await api.countSubmission({...submission,choice:wrong,bin:""},env,mock);
 assert.deepEqual(a,b);assert.equal(community.sumCounts(b.answerCounts),11);assert.equal(community.sumCounts(b.correctTimedCounts),11);
 await assert.rejects(api.countSubmission(submission,{},mock),/Storage not configured/);
 // Route rejects unsolicited GET/cross-origin/invalid input and fails closed
 // when no credentials are configured, without returning invented counts.
 function response(){const r={code:0,headers:{},body:null,setHeader(k,v){this.headers[k]=v},status(code){this.code=code;return this},json(data){this.body=data;return this}};return r}
 const req={method:"POST",headers:{host:"localhost",origin:"http://localhost","content-type":"application/json"},body:{}};
 for(const [request,expected] of [[{...req,method:"GET"},405],[{...req,headers:{...req.headers,origin:"https://other.test"}},403],[req,400]]){const res=response();await api.default(request,res);assert.equal(res.code,expected);assert.equal(res.headers["Cache-Control"],"no-store")}
 const currentDate=schedule.easternDate(),current=schedule.resolveChallenge(currentDate);
 if(current){const res=response();await api.default({...req,body:{date:currentDate,challengeId:current.id,choice:dailyContent(current).problem.answer,token:randomUUID(),elapsedMs:1000}},res);assert.equal(res.code,503)}
 // A deployed UX preview must not reach configured Redis, even if it inherits
 // credentials. Supply deliberately unusable test credentials and spy on fetch.
 if(current){
  const keys=["VERCEL_ENV","MATHINKING_ALLOW_PREVIEW_COMMUNITY","UPSTASH_REDIS_REST_URL","UPSTASH_REDIS_REST_TOKEN"];
  const before=Object.fromEntries(keys.map(key=>[key,process.env[key]]));const originalFetch=globalThis.fetch;let calls=0;
  try{process.env.VERCEL_ENV="preview";delete process.env.MATHINKING_ALLOW_PREVIEW_COMMUNITY;process.env.UPSTASH_REDIS_REST_URL="https://example.invalid";process.env.UPSTASH_REDIS_REST_TOKEN="test-only";globalThis.fetch=async()=>{calls++;throw Error("Unexpected preview write")};
   const res=response();await api.default({...req,body:{date:currentDate,challengeId:current.id,choice:dailyContent(current).problem.answer,token:randomUUID(),elapsedMs:1000}},res);assert.equal(res.code,503);assert.equal(calls,0);assert.match(res.body.error,/preview/);
  }finally{globalThis.fetch=originalFetch;for(const key of keys){if(before[key]===undefined)delete process.env[key];else process.env[key]=before[key]}}
 }
 console.log("Daily timing, storage compatibility, pause/resume, bin boundaries, anonymous receipt, server validation, retry dedupe contract, sample suppression and unavailable-store fallback passed.");
}finally{await vite.close()}
