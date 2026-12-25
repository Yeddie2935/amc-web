import assert from "node:assert/strict";
import fs from "node:fs";
import { load } from "cheerio";

const report = JSON.parse(fs.readFileSync(".seo-build/report.json", "utf8"));
const sitemap = load(fs.readFileSync("dist/sitemap.xml", "utf8"), { xmlMode: true });
const urls = new Set(sitemap("loc").map((_, e) => sitemap(e).text()).get());
const year = load(fs.readFileSync("dist/archive/2013.html", "utf8"));
const ids = Array.from({ length: 25 }, (_, i) => "amc8-2013-" + String(i + 1).padStart(2, "0"));
const links = year('main a[href^="/problems/amc8-2013-"]').map((_, el) => year(el).attr("href")).get();
assert.deepEqual(links, ids.map(id => "/problems/" + id));
const archive = load(fs.readFileSync("dist/archive.html", "utf8"));
assert(archive('a[href="/archive/2013"]').length);
assert(report.pages.filter(p => p.kind === "problem").length >= 328);
assert(report.pages.filter(p => p.kind === "year").length >= 10);
assert.equal(urls.size, report.preview ? 0 : report.pages.filter(p => p.indexable).length);
const independentlySolved = ["A","D","E","C","E","C","C","C","C","C","D","B","A","C","B","E","B","B","D","C","E","E","B","C","A"];
const hasDiagram = new Set([6,18,22,23,24,25]);
const revisedProofs = {"19":"Identify what each girl knows","20":"Locate the center","24":"Choose a convenient scale","25":"Find the radius of the ball"};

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
  const expectedStatement={"amc8-2013-22":"Toothpicks are used to make a grid that is 60 toothpicks long and 32 toothpicks high. How many toothpicks are used altogether?","amc8-2013-25":"A ball with diameter 4 inches starts at point A to roll along the track shown. The track is comprised of 3 semicircular arcs whose radii are R1=100 inches, R2=60 inches, and R3=80 inches, respectively. The ball always remains in contact with the track and does not slip. What is the distance in inches the center of the ball travels over the course from A to B?"}[id]; if(expectedStatement) assert.equal(data.statement,expectedStatement,id);
  const correctedChoices={}[id]; if(correctedChoices)for(const [label,text] of Object.entries(correctedChoices))assert.equal(data.choices.find(c=>c.label===label).text,text,id);
  const images = html("main img");
  assert.equal(images.length, hasDiagram.has(n) ? 1 : 0, id);
  images.each((_, image) => {
    assert(html(image).attr("alt").length > 20, id);
    assert(Number(html(image).attr("width")) > 0 && Number(html(image).attr("height")) > 0, id);
    assert(fs.existsSync("dist" + html(image).attr("src")), id);
  });
}
assert.equal(urls.has(report.origin + "/archive/2013"), !report.preview);
// Previous 2019, 2020, 2022, 2023, 2024, 2025, 2026, and 1999 releases stay present and retain index policy.
for (const id of [...["amc8-1999-01","amc8-1999-02","amc8-1999-03","amc8-2026-01","amc8-2026-02","amc8-2026-03","amc8-2026-04","amc8-2026-05","amc8-2026-06","amc8-2026-07","amc8-2026-08","amc8-2026-09","amc8-2026-10","amc8-2026-11","amc8-2026-12","amc8-2026-13","amc8-2026-14","amc8-2026-15","amc8-2026-16","amc8-2026-17","amc8-2026-18","amc8-2026-19","amc8-2026-20","amc8-2026-21","amc8-2026-22","amc8-2026-23","amc8-2026-24","amc8-2026-25","amc8-2025-01","amc8-2025-02","amc8-2025-03","amc8-2025-04","amc8-2025-05","amc8-2025-06","amc8-2025-07","amc8-2025-08","amc8-2025-09","amc8-2025-10","amc8-2025-11","amc8-2025-12","amc8-2025-13","amc8-2025-14","amc8-2025-15","amc8-2025-16","amc8-2025-17","amc8-2025-18","amc8-2025-19","amc8-2025-20","amc8-2025-21","amc8-2025-22","amc8-2025-23","amc8-2025-24","amc8-2025-25","amc8-2024-01","amc8-2024-02","amc8-2024-03","amc8-2024-04","amc8-2024-05","amc8-2024-06","amc8-2024-07","amc8-2024-08","amc8-2024-09","amc8-2024-10","amc8-2024-11","amc8-2024-12","amc8-2024-13","amc8-2024-14","amc8-2024-15","amc8-2024-16","amc8-2024-17","amc8-2024-18","amc8-2024-19","amc8-2024-20","amc8-2024-21","amc8-2024-22","amc8-2024-23","amc8-2024-24","amc8-2024-25","amc8-2023-01","amc8-2023-02","amc8-2023-03","amc8-2023-04","amc8-2023-05","amc8-2023-06","amc8-2023-07","amc8-2023-08","amc8-2023-09","amc8-2023-10","amc8-2023-11","amc8-2023-12","amc8-2023-13","amc8-2023-14","amc8-2023-15","amc8-2023-16","amc8-2023-17","amc8-2023-18","amc8-2023-19","amc8-2023-20","amc8-2023-21","amc8-2023-22","amc8-2023-23","amc8-2023-24","amc8-2023-25","amc8-2022-01","amc8-2022-02","amc8-2022-03","amc8-2022-04","amc8-2022-05","amc8-2022-06","amc8-2022-07","amc8-2022-08","amc8-2022-09","amc8-2022-10","amc8-2022-11","amc8-2022-12","amc8-2022-13","amc8-2022-14","amc8-2022-15","amc8-2022-16","amc8-2022-17","amc8-2022-18","amc8-2022-19","amc8-2022-20","amc8-2022-21","amc8-2022-22","amc8-2022-23","amc8-2022-24","amc8-2022-25","amc8-2020-01","amc8-2020-02","amc8-2020-03","amc8-2020-04","amc8-2020-05","amc8-2020-06","amc8-2020-07","amc8-2020-08","amc8-2020-09","amc8-2020-10","amc8-2020-11","amc8-2020-12","amc8-2020-13","amc8-2020-14","amc8-2020-15","amc8-2020-16","amc8-2020-17","amc8-2020-18","amc8-2020-19","amc8-2020-20","amc8-2020-21","amc8-2020-22","amc8-2020-23","amc8-2020-24","amc8-2020-25","amc8-2019-01","amc8-2019-02","amc8-2019-03","amc8-2019-04","amc8-2019-05","amc8-2019-06","amc8-2019-07","amc8-2019-08","amc8-2019-09","amc8-2019-10","amc8-2019-11","amc8-2019-12","amc8-2019-13","amc8-2019-14","amc8-2019-15","amc8-2019-16","amc8-2019-17","amc8-2019-18","amc8-2019-19","amc8-2019-20","amc8-2019-21","amc8-2019-22","amc8-2019-23","amc8-2019-24","amc8-2019-25","amc8-2018-01","amc8-2018-02","amc8-2018-03","amc8-2018-04","amc8-2018-05","amc8-2018-06","amc8-2018-07","amc8-2018-08","amc8-2018-09","amc8-2018-10","amc8-2018-11","amc8-2018-12","amc8-2018-13","amc8-2018-14","amc8-2018-15","amc8-2018-16","amc8-2018-17","amc8-2018-18","amc8-2018-19","amc8-2018-20","amc8-2018-21","amc8-2018-22","amc8-2018-23","amc8-2018-24","amc8-2018-25","amc8-2017-01","amc8-2017-02","amc8-2017-03","amc8-2017-04","amc8-2017-05","amc8-2017-06","amc8-2017-07","amc8-2017-08","amc8-2017-09","amc8-2017-10","amc8-2017-11","amc8-2017-12","amc8-2017-13","amc8-2017-14","amc8-2017-15","amc8-2017-16","amc8-2017-17","amc8-2017-18","amc8-2017-19","amc8-2017-20","amc8-2017-21","amc8-2017-22","amc8-2017-23","amc8-2017-24","amc8-2017-25","amc8-2016-01","amc8-2016-02","amc8-2016-03","amc8-2016-04","amc8-2016-05","amc8-2016-06","amc8-2016-07","amc8-2016-08","amc8-2016-09","amc8-2016-10","amc8-2016-11","amc8-2016-12","amc8-2016-13","amc8-2016-14","amc8-2016-15","amc8-2016-16","amc8-2016-17","amc8-2016-18","amc8-2016-19","amc8-2016-20","amc8-2016-21","amc8-2016-22","amc8-2016-23","amc8-2016-24","amc8-2016-25","amc8-2015-01","amc8-2015-02","amc8-2015-03","amc8-2015-04","amc8-2015-05","amc8-2015-06","amc8-2015-07","amc8-2015-08","amc8-2015-09","amc8-2015-10","amc8-2015-11","amc8-2015-12","amc8-2015-13","amc8-2015-14","amc8-2015-15","amc8-2015-16","amc8-2015-17","amc8-2015-18","amc8-2015-19","amc8-2015-20","amc8-2015-21","amc8-2015-22","amc8-2015-23","amc8-2015-24","amc8-2015-25","amc8-2014-01","amc8-2014-02","amc8-2014-03","amc8-2014-04","amc8-2014-05","amc8-2014-06","amc8-2014-07","amc8-2014-08","amc8-2014-09","amc8-2014-10","amc8-2014-11","amc8-2014-12","amc8-2014-13","amc8-2014-14","amc8-2014-15","amc8-2014-16","amc8-2014-17","amc8-2014-18","amc8-2014-19","amc8-2014-20","amc8-2014-21","amc8-2014-22","amc8-2014-23","amc8-2014-24","amc8-2014-25"], ...Array.from({length:25},(_,i)=>"amc8-2018-"+String(i+1).padStart(2,"0")), ...Array.from({length:25},(_,i)=>"amc8-2019-"+String(i+1).padStart(2,"0")), ...Array.from({length:25},(_,i)=>"amc8-2020-"+String(i+1).padStart(2,"0")), ...Array.from({length:25},(_,i)=>"amc8-2022-"+String(i+1).padStart(2,"0")), ...Array.from({length:25},(_,i)=>"amc8-2023-"+String(i+1).padStart(2,"0")), ...Array.from({length:25},(_,i)=>"amc8-2024-"+String(i+1).padStart(2,"0")), ...Array.from({length:25},(_,i)=>"amc8-2026-"+String(i+1).padStart(2,"0")), ...Array.from({length:25},(_,i)=>"amc8-2025-"+String(i+1).padStart(2,"0")), "amc8-1999-01","amc8-1999-02","amc8-1999-03"]) {
  assert(fs.existsSync("dist/problems/"+id+".html"), id);
  assert.equal(urls.has(report.origin+"/problems/"+id), !report.preview, id);
}
console.log("Verified 25 reviewed 2013 pages, 6 diagrams, all 25 answers and prior sitemap URLs.");
