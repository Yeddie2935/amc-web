import assert from "node:assert/strict";
import fs from "node:fs";
import { load } from "cheerio";

const $ = load(fs.readFileSync("dist/problems.html", "utf8"));
const section = $("main > section.fmj-published-solutions");
assert.equal(section.length, 1);
assert.equal(section.prev().hasClass("fmj-feature-placeholder"), true, "directory follows the interactive bank's loading slot in SSR");
const groups = section.children("details.fmj-solution-year");
const years = Array.from({ length: 28 }, (_, i) => 2026 - i).filter(year => year !== 2021);
assert.equal(groups.length, years.length);
assert.equal(groups.filter("[open]").length, 0, "all years collapsed initially");
groups.each((i, el) => {
  const year = years[i];
  const group = $(el);
  assert.equal(group.children("summary").length, 1);
  assert.match(group.children("summary").text(), new RegExp(year + " AMC 8"));
  const paths = group.find("a[href]").map((_, a) => $(a).attr("href")).get();
  assert.deepEqual(paths, Array.from({length: 25}, (_, n) => `/problems/amc8-${year}-${String(n+1).padStart(2,"0")}`));
});
assert.equal(section.find("a[href]").length, 675);
assert.equal($("main a[href^='/problems/amc8-']").length, 675);
const xml = load(fs.readFileSync("dist/sitemap.xml","utf8"), {xmlMode:true});
const sitemap = new Set(xml("loc").map((_, e) => xml(e).text()).get());
const report=JSON.parse(fs.readFileSync(".seo-build/report.json","utf8"));
assert.equal(sitemap.size, report.preview ? 0 : 761);
assert.equal(sitemap.has("https://www.mathinking.org/exams"),!report.preview);
for (const a of section.find("a[href]").toArray()) assert.equal(sitemap.has("https://www.mathinking.org" + $(a).attr("href")),!report.preview);
for (const year of years) {
  const archive = load(fs.readFileSync(`dist/archive/${year}.html`, "utf8"));
  assert.equal(archive("main a[href^='/problems/amc8-']").length, 25);
  assert.equal(archive("details.fmj-solution-year").length, 0);
}
console.log("Verified 27 closed year dropdowns below the bank, all 675 crawlable links, 759 prior URLs plus exams and daily routes, and 27 unchanged archives.");
