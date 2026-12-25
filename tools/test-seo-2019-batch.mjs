import assert from "node:assert/strict";
import fs from "node:fs";
import { load } from "cheerio";

const report = JSON.parse(fs.readFileSync(".seo-build/report.json", "utf8"));
const sitemap = load(fs.readFileSync("dist/sitemap.xml", "utf8"), { xmlMode: true });
const urls = new Set(sitemap("loc").map((_, e) => sitemap(e).text()).get());
const year = load(fs.readFileSync("dist/archive/2019.html", "utf8"));
const ids = Array.from({ length: 25 }, (_, i) => "amc8-2019-" + String(i + 1).padStart(2, "0"));
const links = year('main a[href^="/problems/amc8-2019-"]').map((_, el) => year(el).attr("href")).get();
assert.deepEqual(links, ids.map(id => "/problems/" + id));
const archive = load(fs.readFileSync("dist/archive.html", "utf8"));
assert(archive('a[href="/archive/2019"]').length);
assert(report.pages.filter(p => p.kind === "problem").length >= 178);
assert(report.pages.filter(p => p.kind === "year").length >= 8);
assert.equal(urls.size, report.preview ? 0 : report.pages.filter(p => p.indexable).length);
const independentlySolved = ["D","E","E","D","B","C","A","E","B","B","D","A","A","C","B","D","B","C","C","D","E","E","B","B","C"];
const hasDiagram = new Set([2,4,5,6,10,12,17,24]);
const revisedProofs = {
  13: "Every possible sum is divisible by 11",
  19: "Find the maximum points available",
  20: "Count the distinct real solutions",
  24: "Compare the triangles on AF",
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
  assert.equal(data.solutionSteps.length, [13, 14].includes(n) ? 5 : 4, id);
  assert.deepEqual(html("#written-solution .fmj-solution-steps h3").map((_, el) => html(el).text()).get(), data.solutionSteps.map(s => s.title), id);
  assert.deepEqual(page.problem.solutionSteps, data.solutionSteps, id);
  if (revisedProofs[n]) assert(html("#written-solution").text().includes(revisedProofs[n]), id);
  assert(html('main a[href="https://creativecommons.org/licenses/by-nc-sa/4.0/"]').length, id);
  if (n === 11) assert.deepEqual(data.choices.map(c=>c.text), ["16","23","31","39","70"]);
  if (n === 17) assert(data.statement.includes("(98 × 100)"));
  if (n === 22) assert(data.statement.includes("same percent"));
  if (n === 2 || n === 6) {
    assert(data.imageUrls[0].endsWith(".svg"), id);
    const img = html("main img").first();
    assert.equal(Number(img.attr("width")), n === 2 ? 420 : 380);
    assert.equal(Number(img.attr("height")), n === 2 ? 300 : 380);
  }
  const images = html("main img");
  assert.equal(images.length, hasDiagram.has(n) ? 1 : 0, id);
  images.each((_, image) => {
    assert(html(image).attr("alt").length > 30, id);
    assert(Number(html(image).attr("width")) > 0 && Number(html(image).attr("height")) > 0, id);
    assert(fs.existsSync("dist" + html(image).attr("src")), id);
  });
}
assert.equal(urls.has(report.origin + "/archive/2019"), !report.preview);
// Previous 2020, 2022, 2023, 2024, 2025, 2026, and 1999 releases stay present and retain index policy.
for (const id of [...Array.from({length:25},(_,i)=>"amc8-2020-"+String(i+1).padStart(2,"0")), ...Array.from({length:25},(_,i)=>"amc8-2022-"+String(i+1).padStart(2,"0")), ...Array.from({length:25},(_,i)=>"amc8-2023-"+String(i+1).padStart(2,"0")), ...Array.from({length:25},(_,i)=>"amc8-2024-"+String(i+1).padStart(2,"0")), ...Array.from({length:25},(_,i)=>"amc8-2026-"+String(i+1).padStart(2,"0")), ...Array.from({length:25},(_,i)=>"amc8-2025-"+String(i+1).padStart(2,"0")), "amc8-1999-01","amc8-1999-02","amc8-1999-03"]) {
  assert(fs.existsSync("dist/problems/"+id+".html"), id);
  assert.equal(urls.has(report.origin+"/problems/"+id), !report.preview, id);
}
console.log("Verified 25 reviewed 2019 pages, 8 diagrams, 25 answers, 178 standalone pages, 8 year hubs, canonical/sitemap policy and previous releases.");
