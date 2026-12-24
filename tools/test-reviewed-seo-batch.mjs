import assert from "node:assert/strict";
import fs from "node:fs";
import { load } from "cheerio";

const report = JSON.parse(fs.readFileSync(".seo-build/report.json", "utf8"));
const sitemap = fs.readFileSync("dist/sitemap.xml", "utf8");
const year = load(fs.readFileSync("dist/archive/2026.html", "utf8"));
const links = year('main a[href^="/problems/amc8-2026-"]').map((_, el) => year(el).attr("href")).get();
assert.deepEqual(links, Array.from({ length: 25 }, (_, i) => "/problems/amc8-2026-" + String(i + 1).padStart(2, "0")));

for (const [n, answer, proof] of [
  ["12", "D", "Rule out one placement"],
  ["15", "A", "Why three cubes do not work"],
  ["17", "A", "Connect the allowed pairs"],
]) {
  const id = "amc8-2026-" + n;
  const route = "/problems/" + id;
  const html = load(fs.readFileSync("dist" + route + ".html", "utf8"));
  const data = JSON.parse(fs.readFileSync("dist/content/problems/" + id + ".json", "utf8"));
  assert.equal(html('meta[name="robots"]').attr("content"), report.preview ? "noindex, follow" : "index, follow");
  assert.equal(html('link[rel="canonical"]').attr("href"), report.origin + route);
  assert.equal(sitemap.includes(report.origin + route), !report.preview);
  assert.equal(data.answer, answer);
  assert(html("#written-solution").text().includes(proof));
  assert.deepEqual(html("#written-solution .fmj-solution-steps h3").map((_, el) => html(el).text()).get(), data.solutionSteps.map(s => s.title));
  assert(html("main img").first().attr("alt").length > 30);
  assert(html('main a[href="https://creativecommons.org/licenses/by-nc-sa/4.0/"]').length);
}
console.log("Verified all 25 direct 2026 links, the three reviewed solutions, diagram descriptions, license, canonical and sitemap policy.");
