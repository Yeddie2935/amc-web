import assert from "node:assert/strict";
import fs from "node:fs";
import { load } from "cheerio";

const report = JSON.parse(fs.readFileSync(".seo-build/report.json", "utf8"));
const sitemap = load(fs.readFileSync("dist/sitemap.xml", "utf8"), { xmlMode: true });
const urls = new Set(sitemap("loc").map((_, e) => sitemap(e).text()).get());
const year = load(fs.readFileSync("dist/archive/2024.html", "utf8"));
const ids = Array.from({ length: 25 }, (_, i) => "amc8-2024-" + String(i + 1).padStart(2, "0"));
const links = year('main a[href^="/problems/amc8-2024-"]').map((_, el) => year(el).attr("href")).get();
assert.deepEqual(links, ids.map(id => "/problems/" + id));
const archive = load(fs.readFileSync("dist/archive.html", "utf8"));
assert(archive('a[href="/archive/2024"]').length);
assert(report.pages.filter(p => p.kind === "problem").length >= 78);
assert(report.pages.filter(p => p.kind === "year").length >= 4);
assert.equal(urls.size, report.preview ? 0 : report.pages.filter(p => p.indexable).length);
const independentlySolved = ["B","C","E","E","B","D","E","D","E","B","D","E","B","A","C","D","E","A","C","D","E","B","C","B","C"];
const hasDiagram = new Set([3,6,7,11,13,14,15,17,18,19,20,22,23,24,25]);
const revisedProofs = {
  6: "S is shorter than Q",
  7: "Construct a layout with exactly five",
  13: "Second hop is D or U",
  15: "Test the largest possible block",
  20: "Rule out edges and space diagonals",
  23: "Break the long segment into identical short ones",
};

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
  assert(data.statement.length > 40, id);
  assert.equal(page.problem.statement, data.statement, id);
  assert(data.choices.length === 5 && data.choices.some(c => c.label === data.answer), id);
  assert.equal(data.solutionSteps.length, n === 6 ? 5 : 4, id);
  assert.deepEqual(html("#written-solution .fmj-solution-steps h3").map((_, el) => html(el).text()).get(), data.solutionSteps.map(s => s.title), id);
  assert.deepEqual(page.problem.solutionSteps, data.solutionSteps, id);
  if (revisedProofs[n]) assert(html("#written-solution").text().includes(revisedProofs[n]), id);
  assert(html('main a[href="https://creativecommons.org/licenses/by-nc-sa/4.0/"]').length, id);
  const images = html("main img");
  assert.equal(images.length, hasDiagram.has(n) ? 1 : 0, id);
  images.each((_, image) => {
    assert(html(image).attr("alt").length > 30, id);
    assert(Number(html(image).attr("width")) > 0 && Number(html(image).attr("height")) > 0, id);
    assert(fs.existsSync("dist" + html(image).attr("src")), id);
  });
}
assert.equal(urls.has(report.origin + "/archive/2024"), !report.preview);
// Previous 2025, 2026, and 1999 releases stay present and retain index policy.
for (const id of [...Array.from({length:25},(_,i)=>"amc8-2026-"+String(i+1).padStart(2,"0")), ...Array.from({length:25},(_,i)=>"amc8-2025-"+String(i+1).padStart(2,"0")), "amc8-1999-01","amc8-1999-02","amc8-1999-03"]) {
  assert(fs.existsSync("dist/problems/"+id+".html"), id);
  assert.equal(urls.has(report.origin+"/problems/"+id), !report.preview, id);
}
console.log("Verified 25 reviewed 2024 pages, 15 diagrams, 25 answers, 78 standalone pages, 4 year hubs, canonical/sitemap policy and previous releases.");
