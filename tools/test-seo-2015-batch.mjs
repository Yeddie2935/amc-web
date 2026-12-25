import assert from "node:assert/strict";
import fs from "node:fs";
import { load } from "cheerio";

const report = JSON.parse(fs.readFileSync(".seo-build/report.json", "utf8"));
const sitemap = load(fs.readFileSync("dist/sitemap.xml", "utf8"), { xmlMode: true });
const urls = new Set(sitemap("loc").map((_, e) => sitemap(e).text()).get());
const year = load(fs.readFileSync("dist/archive/2015.html", "utf8"));
const ids = Array.from({ length: 25 }, (_, i) => "amc8-2015-" + String(i + 1).padStart(2, "0"));
const links = year('main a[href^="/problems/amc8-2015-"]').map((_, el) => year(el).attr("href")).get();
assert.deepEqual(links, ids.map(id => "/problems/" + id));
const archive = load(fs.readFileSync("dist/archive.html", "utf8"));
assert(archive('a[href="/archive/2015"]').length);
assert(report.pages.filter(p => p.kind === "problem").length >= 278);
assert(report.pages.filter(p => p.kind === "year").length >= 10);
assert.equal(urls.size, report.preview ? 0 : report.pages.filter(p => p.indexable).length);
const independentlySolved = ["A","D","D","E","A","B","E","D","D","B","B","C","D","D","D","B","D","B","A","D","C","C","D","B","C"];
const hasDiagram = new Set([2,12,18,19,21,25]);
const revisedProofs = {"5":"Compare the extreme scores","8":"Apply the triangle inequality","9":"Find the first and last daily totals","23":"Find the target cup sums","25":"Describe any orientation"};

for (const [i, id] of ids.entries()) {
  const n = i + 1;
  const route = "/problems/" + id;
  const html = load(fs.readFileSync("dist" + route + ".html", "utf8"));
  const data = JSON.parse(fs.readFileSync("dist/content/problems/" + id + ".json", "utf8"));
  const page = JSON.parse(html("#page-data").text());
  assert.equal(html('meta[name="robots"]').attr("content"), report.preview ? "noindex, follow" : "index, follow", id);
  assert.equal(html('link[rel="canonical"]').attr("href"), report.origin + route, id);
  assert.equal(urls.has(report.origin + route), !report.preview, id);
  assert.equal(html("h1").length, 1, id);
  assert.equal(data.answer, independentlySolved[i], id);
  assert.equal(page.problem.answer, independentlySolved[i], id);
  assert(data.statement.length > 10, id);
  assert.equal(page.problem.statement, data.statement, id);
  assert(data.choices.length === 5 && data.choices.some(c => c.label === data.answer), id);
  assert(data.solutionSteps.length >= 1, id);
  assert.deepEqual(html("#written-solution .fmj-solution-steps h3").map((_, el) => html(el).text()).get(), data.solutionSteps.map(s => s.title), id);
  assert.deepEqual(page.problem.solutionSteps, data.solutionSteps, id);
  if (revisedProofs[n]) assert(html("#written-solution").text().includes(revisedProofs[n]), id);
  assert(html('main a[href="https://creativecommons.org/licenses/by-nc-sa/4.0/"]').length, id);
  const expectedStatement={"amc8-2015-01":"How many square yards of carpet are required to cover a rectangular floor that is 12 feet long and 9 feet wide? (There are 3 feet in a yard.)","amc8-2015-18":"An arithmetic sequence is a sequence in which the same constant is added to each term to get the next, such as 2, 5, 8, 11, 14. Each row and each column in a 5 by 5 array is an arithmetic sequence with five terms. The top-left entry is 1, the top-right entry is 25, the bottom-left entry is 17, the bottom-right entry is 81, and the center is X. What is X?"}[id]; if(expectedStatement) assert.equal(data.statement,expectedStatement,id);
  const correctedChoices={}[id]; if(correctedChoices)for(const [label,text] of Object.entries(correctedChoices))assert.equal(data.choices.find(c=>c.label===label).text,text,id);
  const images = html("main img");
  assert.equal(images.length, hasDiagram.has(n) ? 1 : 0, id);
  images.each((_, image) => {
    assert(html(image).attr("alt").length > 20, id);
    assert(Number(html(image).attr("width")) > 0 && Number(html(image).attr("height")) > 0, id);
    assert(fs.existsSync("dist" + html(image).attr("src")), id);
  });
}
assert.equal(urls.has(report.origin + "/archive/2015"), !report.preview);
// Previous 2019, 2020, 2022, 2023, 2024, 2025, 2026, and 1999 releases stay present and retain index policy.
for (const id of [...["amc8-1999-01","amc8-1999-02","amc8-1999-03","amc8-2026-01","amc8-2026-02","amc8-2026-03","amc8-2026-04","amc8-2026-05","amc8-2026-06","amc8-2026-07","amc8-2026-08","amc8-2026-09","amc8-2026-10","amc8-2026-11","amc8-2026-12","amc8-2026-13","amc8-2026-14","amc8-2026-15","amc8-2026-16","amc8-2026-17","amc8-2026-18","amc8-2026-19","amc8-2026-20","amc8-2026-21","amc8-2026-22","amc8-2026-23","amc8-2026-24","amc8-2026-25","amc8-2025-01","amc8-2025-02","amc8-2025-03","amc8-2025-04","amc8-2025-05","amc8-2025-06","amc8-2025-07","amc8-2025-08","amc8-2025-09","amc8-2025-10","amc8-2025-11","amc8-2025-12","amc8-2025-13","amc8-2025-14","amc8-2025-15","amc8-2025-16","amc8-2025-17","amc8-2025-18","amc8-2025-19","amc8-2025-20","amc8-2025-21","amc8-2025-22","amc8-2025-23","amc8-2025-24","amc8-2025-25","amc8-2024-01","amc8-2024-02","amc8-2024-03","amc8-2024-04","amc8-2024-05","amc8-2024-06","amc8-2024-07","amc8-2024-08","amc8-2024-09","amc8-2024-10","amc8-2024-11","amc8-2024-12","amc8-2024-13","amc8-2024-14","amc8-2024-15","amc8-2024-16","amc8-2024-17","amc8-2024-18","amc8-2024-19","amc8-2024-20","amc8-2024-21","amc8-2024-22","amc8-2024-23","amc8-2024-24","amc8-2024-25","amc8-2023-01","amc8-2023-02","amc8-2023-03","amc8-2023-04","amc8-2023-05","amc8-2023-06","amc8-2023-07","amc8-2023-08","amc8-2023-09","amc8-2023-10","amc8-2023-11","amc8-2023-12","amc8-2023-13","amc8-2023-14","amc8-2023-15","amc8-2023-16","amc8-2023-17","amc8-2023-18","amc8-2023-19","amc8-2023-20","amc8-2023-21","amc8-2023-22","amc8-2023-23","amc8-2023-24","amc8-2023-25","amc8-2022-01","amc8-2022-02","amc8-2022-03","amc8-2022-04","amc8-2022-05","amc8-2022-06","amc8-2022-07","amc8-2022-08","amc8-2022-09","amc8-2022-10","amc8-2022-11","amc8-2022-12","amc8-2022-13","amc8-2022-14","amc8-2022-15","amc8-2022-16","amc8-2022-17","amc8-2022-18","amc8-2022-19","amc8-2022-20","amc8-2022-21","amc8-2022-22","amc8-2022-23","amc8-2022-24","amc8-2022-25","amc8-2020-01","amc8-2020-02","amc8-2020-03","amc8-2020-04","amc8-2020-05","amc8-2020-06","amc8-2020-07","amc8-2020-08","amc8-2020-09","amc8-2020-10","amc8-2020-11","amc8-2020-12","amc8-2020-13","amc8-2020-14","amc8-2020-15","amc8-2020-16","amc8-2020-17","amc8-2020-18","amc8-2020-19","amc8-2020-20","amc8-2020-21","amc8-2020-22","amc8-2020-23","amc8-2020-24","amc8-2020-25","amc8-2019-01","amc8-2019-02","amc8-2019-03","amc8-2019-04","amc8-2019-05","amc8-2019-06","amc8-2019-07","amc8-2019-08","amc8-2019-09","amc8-2019-10","amc8-2019-11","amc8-2019-12","amc8-2019-13","amc8-2019-14","amc8-2019-15","amc8-2019-16","amc8-2019-17","amc8-2019-18","amc8-2019-19","amc8-2019-20","amc8-2019-21","amc8-2019-22","amc8-2019-23","amc8-2019-24","amc8-2019-25","amc8-2018-01","amc8-2018-02","amc8-2018-03","amc8-2018-04","amc8-2018-05","amc8-2018-06","amc8-2018-07","amc8-2018-08","amc8-2018-09","amc8-2018-10","amc8-2018-11","amc8-2018-12","amc8-2018-13","amc8-2018-14","amc8-2018-15","amc8-2018-16","amc8-2018-17","amc8-2018-18","amc8-2018-19","amc8-2018-20","amc8-2018-21","amc8-2018-22","amc8-2018-23","amc8-2018-24","amc8-2018-25","amc8-2017-01","amc8-2017-02","amc8-2017-03","amc8-2017-04","amc8-2017-05","amc8-2017-06","amc8-2017-07","amc8-2017-08","amc8-2017-09","amc8-2017-10","amc8-2017-11","amc8-2017-12","amc8-2017-13","amc8-2017-14","amc8-2017-15","amc8-2017-16","amc8-2017-17","amc8-2017-18","amc8-2017-19","amc8-2017-20","amc8-2017-21","amc8-2017-22","amc8-2017-23","amc8-2017-24","amc8-2017-25","amc8-2016-01","amc8-2016-02","amc8-2016-03","amc8-2016-04","amc8-2016-05","amc8-2016-06","amc8-2016-07","amc8-2016-08","amc8-2016-09","amc8-2016-10","amc8-2016-11","amc8-2016-12","amc8-2016-13","amc8-2016-14","amc8-2016-15","amc8-2016-16","amc8-2016-17","amc8-2016-18","amc8-2016-19","amc8-2016-20","amc8-2016-21","amc8-2016-22","amc8-2016-23","amc8-2016-24","amc8-2016-25"], ...Array.from({length:25},(_,i)=>"amc8-2018-"+String(i+1).padStart(2,"0")), ...Array.from({length:25},(_,i)=>"amc8-2019-"+String(i+1).padStart(2,"0")), ...Array.from({length:25},(_,i)=>"amc8-2020-"+String(i+1).padStart(2,"0")), ...Array.from({length:25},(_,i)=>"amc8-2022-"+String(i+1).padStart(2,"0")), ...Array.from({length:25},(_,i)=>"amc8-2023-"+String(i+1).padStart(2,"0")), ...Array.from({length:25},(_,i)=>"amc8-2024-"+String(i+1).padStart(2,"0")), ...Array.from({length:25},(_,i)=>"amc8-2026-"+String(i+1).padStart(2,"0")), ...Array.from({length:25},(_,i)=>"amc8-2025-"+String(i+1).padStart(2,"0")), "amc8-1999-01","amc8-1999-02","amc8-1999-03"]) {
  assert(fs.existsSync("dist/problems/"+id+".html"), id);
  assert.equal(urls.has(report.origin+"/problems/"+id), !report.preview, id);
}
console.log("Verified 25 reviewed 2015 pages, 6 diagrams, all 25 answers and prior sitemap URLs.");
