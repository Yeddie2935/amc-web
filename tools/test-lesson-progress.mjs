import test from "node:test";
import assert from "node:assert/strict";
import { readLessonProgress, saveLessonProgress, clearLessonProgress } from "../src/lib/lessonProgressStorage.ts";

test("lesson checkpoints persist per lesson and only restore the unchanged prefix", () => {
  const data = new Map();
  globalThis.window = { localStorage: {
    getItem: key => data.get(key) ?? null,
    setItem: (key,value) => data.set(key,value),
    removeItem: key => data.delete(key),
    get length() { return data.size; },
    key: index => [...data.keys()][index] ?? null,
  }};
  const ids = ["first", "second", "third"];
  assert.equal(readLessonProgress("C1", ids), -1);
  saveLessonProgress("C1", ids, 1);
  assert.equal(readLessonProgress("C1", ids), 1);
  assert.equal(readLessonProgress("C2", ids), -1);
  assert.equal(readLessonProgress("C1", ["first", "inserted", "second"]), 0);
  saveLessonProgress("C1", ids, 2);
  assert.equal(readLessonProgress("C1", ids), 2);
  data.set("fmj-amc8-lesson-progress-v1:C2", "corrupt");
  assert.equal(readLessonProgress("C2", ids), -1);
  data.set("unrelated", "keep");
  clearLessonProgress();
  assert.deepEqual([...data], [["unrelated","keep"]]);
  window.localStorage.getItem = () => { throw Error("unavailable"); };
  window.localStorage.setItem = () => { throw Error("unavailable"); };
  assert.equal(readLessonProgress("C1", ids), -1);
  assert.doesNotThrow(() => saveLessonProgress("C1", ids, 1));
});
