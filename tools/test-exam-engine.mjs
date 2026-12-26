import assert from "node:assert/strict";
import {createServer} from "vite";
const vite=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
try {
 const e=await vite.ssrLoadModule("/src/lib/examEngine.ts");
 const {examBank}=await vite.ssrLoadModule("/src/lib/examData.ts");
 const t=1700000000000;
 for(const [year,questions] of examBank){
 const a=e.newExamAttempt(year,"timed",examBank,t,"test");
 assert.equal(a.deadline,t+2400000);assert.equal(e.validateAttempt(a,examBank)?.questionIds.length,25);
 assert.deepEqual(a.questionIds,questions.map(q=>q.id));
 const q=a.questionIds[0];let b=e.changeAttempt(a,{type:"answer",id:q,choice:"A"},t+1);
 assert.equal(b.answers[q],"A");b=e.changeAttempt(b,{type:"answer",id:q,choice:"B"},t+2);assert.equal(b.answers[q],"B");
 b=e.changeAttempt(b,{type:"flag",id:q},t+3);assert.deepEqual(b.flagged,[q]);b=e.changeAttempt(b,{type:"navigate",index:24},t+4);assert.equal(b.activeIndex,24);
 b=e.changeAttempt(b,{type:"answer",id:q,choice:null},t+5);assert.equal(b.answers[q],undefined);b=e.changeAttempt(b,{type:"flag",id:q},t+6);assert.deepEqual(b.flagged,[]);
 const expired=e.changeAttempt(b,{type:"answer",id:q,choice:"C"},t+2400000);assert.equal(expired.reason,"timeout");assert.equal(expired.submittedAt,t+2400000);assert.deepEqual(expired.answers,{});assert.equal(e.elapsedSeconds(expired,t+3000000),2400);
 const manual=e.changeAttempt(b,{type:"submit"},t+7000);assert.equal(manual.reason,"submitted");assert.equal(manual.submittedAt,t+7000);assert.equal(e.changeAttempt(manual,{type:"flag",id:q},t+8000),manual);
 for(const bad of [{...a,version:2},{...a,questionIds:a.questionIds.slice(1)},{...a,answers:{x:"A"}},{...a,flagged:[q,q]},{...a,deadline:5},{...a,activeIndex:25},{...a,submittedAt:t-1,reason:"submitted"},{...a,answers:{[q]:"F"}}])assert.equal(e.validateAttempt(bad,examBank),null);
 }
 let saved=null;const storage={getItem(){return saved},setItem(k,v){saved=v},removeItem(){saved=null}};
 const a=e.newExamAttempt(2026,"untimed",examBank,t,"untimed");assert.equal(a.deadline,null);assert.equal(e.applyDeadline(a,t+99999999),a);assert.equal(e.remainingSeconds(a,t),null);
 assert(e.saveExamAttempt(storage,a));assert.deepEqual(e.readExamAttempt(storage,examBank,t+3000).attempt,a);
 let timed=e.newExamAttempt(2026,"timed",examBank,t,"timed");timed=e.changeAttempt(timed,{type:"answer",id:timed.questionIds[1],choice:"D"},t+1);assert(e.saveExamAttempt(storage,timed));
 const reloaded=e.readExamAttempt(storage,examBank,t+5000).attempt;assert.equal(e.remainingSeconds(reloaded,t+5000),2395);assert.equal(reloaded.answers[timed.questionIds[1]],"D");
 const timeout=e.readExamAttempt(storage,examBank,t+2400005).attempt;assert.equal(timeout.reason,"timeout");assert.equal(JSON.parse(saved).submittedAt,t+2400000);
 saved="{";assert(e.readExamAttempt(storage,examBank,t).warning);assert.equal(e.readExamAttempt(storage,examBank,t).attempt,null);
 const fail={getItem(){throw Error()},setItem(){throw Error()},removeItem(){throw Error()}};assert(e.readExamAttempt(fail,examBank,t).warning);assert.equal(e.saveExamAttempt(fail,a),false);assert.equal(e.saveExamAttempt(fail,null),false);
 console.log("Exam engine tested for all 27 years: edits, flags, navigation, skip, expiry, lock, reload, corrupt and unavailable storage.");
}finally{await vite.close()}
