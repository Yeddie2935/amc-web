import assert from "node:assert/strict";
import {createServer} from "vite";
const vite=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
try {
  const e=await vite.ssrLoadModule("/src/lib/examEngine.ts");
  const h=await vite.ssrLoadModule("/src/lib/examHistory.ts");
  const {examBank}=await vite.ssrLoadModule("/src/lib/examData.ts");
  const {scoreExam}=await vite.ssrLoadModule("/src/lib/examReport.ts");
  const t=1700000000000;
  const records=new Map();
  let writes=0;
  const storage={getItem:k=>records.get(k)??null,setItem(k,v){writes++;records.set(k,v)},removeItem:k=>records.delete(k)};
  const first=e.newExamAttempt(2026,"untimed",examBank,t,"first");
  const answered=e.changeAttempt(first,{type:"answer",id:first.questionIds[0],choice:examBank.get(2026)[0].answer},t+1);
  const complete=e.finishAttempt(answered,t+5000);
  e.saveExamAttempt(storage,complete);
  // Legacy completed attempt migrates automatically, and repeat archive
  // (reload/other tab) leaves one result and does not write again.
  const migrated=h.archiveExam(storage,examBank,[],e.readExamAttempt(storage,examBank,t+6000).attempt);
  assert(migrated.saved);assert.deepEqual(migrated.attempts,[complete]);
  const previousWrites=writes;
  assert.deepEqual(h.archiveExam(storage,examBank,migrated.attempts,complete).attempts,[complete]);
  assert.equal(writes,previousWrites);
  assert(e.saveExamAttempt(storage,null));
  assert.deepEqual(h.readExamHistory(storage,examBank).attempts,[complete]);
  assert.equal(scoreExam(complete,examBank.get(2026)).correct,1);
  // A second paper expires during a reload and is archived as completed.
  const second=e.newExamAttempt(2025,"timed",examBank,t+10000,"second");
  e.saveExamAttempt(storage,second);
  const expired=e.readExamAttempt(storage,examBank,t+2500000).attempt;
  assert.equal(expired.reason,"timeout");
  const both=h.archiveExam(storage,examBank,[],expired);
  assert(both.saved);assert.deepEqual(both.attempts,[expired,complete]);
  assert.deepEqual(h.readExamHistory(storage,examBank).attempts,[expired,complete]);
  assert.deepEqual(h.mergeExamHistory([complete,expired,first,complete]),[expired,complete]);
  // Retakes of the same paper have distinct attempt IDs and scores.
  const retake=e.finishAttempt(e.newExamAttempt(2026,"timed",examBank,t+3000000,"retake"),t+3001000);
  assert.equal(h.archiveExam(storage,examBank,[],retake).attempts.length,3);
  // Invalid/unfinished rows don't contaminate valid results.
  records.set(h.EXAM_HISTORY_KEY,JSON.stringify({version:1,attempts:[complete,{...expired,answers:{bad:"A"}},first,complete]}));
  const mixed=h.readExamHistory(storage,examBank);assert(mixed.warning);assert.deepEqual(mixed.attempts,[complete]);
  records.set(h.EXAM_HISTORY_KEY,"{");
  assert(h.readExamHistory(storage,examBank).warning);
  assert.deepEqual(h.readExamHistory(storage,examBank).attempts,[]);
  // A failed write retains completed attempts in memory.
  const blocked={getItem(){throw Error()},setItem(){throw Error()},removeItem(){throw Error()}};
  const failed=h.archiveExam(blocked,examBank,[complete],expired);
  assert(!failed.saved);assert.deepEqual(failed.attempts,[expired,complete]);
  assert(!h.saveExamHistory(blocked,[]));
  // History cleanup never deletes the active attempt or other progress.
  e.saveExamAttempt(storage,first);records.set("other-progress","saved");
  assert(h.saveExamHistory(storage,[]));assert.equal(records.get("other-progress"),"saved");
  assert.deepEqual(e.readExamAttempt(storage,examBank,t+1).attempt,first);
  assert.deepEqual(h.readExamHistory(storage,examBank).attempts,[]);
  console.log("PASS migration, retakes, multiple papers, timeout, dedupe, persistence, invalid records, failed storage, and isolated history clearing.");
} finally {await vite.close()}
