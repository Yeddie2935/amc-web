import assert from "node:assert/strict";import fs from "node:fs";import {load} from "cheerio";
const $=load(fs.readFileSync("dist/daily.html","utf8")),home=load(fs.readFileSync("dist/index.html","utf8")),practice=load(fs.readFileSync("dist/practice.html","utf8")),report=JSON.parse(fs.readFileSync(".seo-build/report.json","utf8"));
assert.equal($("h1").length,1);assert.equal($('link[rel="canonical"]').attr("href"),"https://www.mathinking.org/daily");
assert.equal($('meta[name="robots"]').attr("content"),report.preview?"noindex, follow":"index, follow");
assert.equal($('nav[aria-label="Main navigation"] a[href="/daily"]').length,1);
assert.equal(home('a.fmj-home-daily-cta[href="/daily"]').length,1);
assert.equal(home('a.fmj-home-exam-cta[href="/exams"]').length,1);
assert.equal(practice('.fmj-daily-practice-link a[href="/daily"]').length,1);
assert.equal(report.pages.filter(p=>p.kind==="problem").length,675);assert.equal(report.pages.filter(p=>p.kind==="lesson").length,50);
assert.deepEqual(report.functionalQueries["/daily"],["date"]);
const xml=load(fs.readFileSync("dist/sitemap.xml","utf8"),{xmlMode:true});const urls=xml("loc").map((_,e)=>xml(e).text()).get();
assert.equal(urls.length,report.preview?0:761);assert.equal(urls.filter(u=>u.endsWith("/daily")).length,report.preview?0:1);assert(!urls.some(u=>u.includes("/daily?")));
const manifest=JSON.parse(fs.readFileSync("dist/.vite/manifest.json","utf8"));
function staticDeps(key,seen=new Set()){if(seen.has(key))return seen;seen.add(key);for(const child of manifest[key]?.imports??[])staticDeps(child,seen);return seen}
const main=staticDeps("index.html");assert(![...main].some(k=>/DailyPage|sampleProblems|dailyCycle/.test(k)),[...main].join(","));
assert(Object.keys(manifest).some(k=>k.includes("DailyPage.tsx")));console.log("Daily route + home/practice links, one canonical/sitemap entry, no dated index URLs or eager bank, previous 675/50 unchanged counts.");
