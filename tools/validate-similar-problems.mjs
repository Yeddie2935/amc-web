import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { load } from "cheerio";

const manifest = JSON.parse(await readFile("src/data/similarProblems.json", "utf8"));
const { createCatalog } = await import("../.seo-build/entry-static.js");
const catalog = createCatalog();
const catalogPages = catalog.pages.filter(page => page.kind === "problem");
const count = catalog.resolve("/").problemCount;
assert.equal(Object.keys(manifest).length, count, "Each bank question needs an explicit review entry; use null for no strong match.");
assert.equal(manifest["amc8-2026-01"], "amc8-2013-03", "Keep the original pilot pairing.");
const bankPage = load(await readFile("dist/problems.html", "utf8"));
assert.equal(bankPage("h1").length, 1, "The archive and practice links must land on a valid problem bank page.");
for (const { path, problem } of catalogPages) {
  const $ = load(await readFile(`dist${path}.html`, "utf8"));
  const link = $("a.fmj-problem-next-card.fmj-follow-up-practice");
  assert.equal($("#written-solution .fmj-follow-up-practice").length,0,"Follow-up practice must not be hidden inside a solution disclosure.");
  const target = manifest[problem.id];
  assert.equal(link.length, target ? 1 : 0, path);
  if (target) assert.equal(link.attr("href"), `/problems?problem=${target}&trail=${problem.id}&from=solution#problem-workspace`, path);
}
const matches = Object.values(manifest).filter(Boolean).length;
console.log(`Similar problems verified: ${matches} linked, ${count - matches} intentionally unlinked, ${catalogPages.length} public solution pages checked.`);
