import assert from "node:assert/strict";
import {createServer} from "vite";
import fs from "node:fs";
import{load}from"cheerio";
const server=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
try {
 const {examBank,examYears}=await server.ssrLoadModule("/src/lib/examData.ts");
 assert.deepEqual(examYears,Array.from({length:28},(_,i)=>2026-i).filter(y=>y!==2021));
 for(const y of examYears){const questions=examBank.get(y);assert.equal(questions.length,25);assert.equal(new Set(questions.map(q=>q.id)).size,25);assert.deepEqual(questions.map(q=>q.problemNumber),Array.from({length:25},(_,i)=>i+1));}
 const $=load(fs.readFileSync("dist/exams.html","utf8"));assert.equal($('link[rel="canonical"]').attr("href"),"https://www.mathinking.org/exams");assert.equal($('nav[aria-label="Main navigation"] a[href="/exams"]').length,1);assert.equal($("h1").length,1);
 const home=load(fs.readFileSync("dist/index.html","utf8"));
 assert.equal(home('a.fmj-home-exam-cta[href="/exams"]').length,1);
 assert.match(home('a.fmj-home-exam-cta').text(),/Take a Practice Exam/);
 const report=JSON.parse(fs.readFileSync(".seo-build/report.json","utf8"));
 assert.equal($('meta[name="robots"]').attr("content"),report.preview?"noindex, follow":"index, follow");
 const sitemap=load(fs.readFileSync("dist/sitemap.xml","utf8"),{xmlMode:true});
 assert.equal(sitemap("loc").length,report.preview?0:761);
 assert.equal(sitemap("loc").map((_,e)=>sitemap(e).text()).get().includes("https://www.mathinking.org/exams"),!report.preview);
 console.log("All 27 valid past exams, route, canonical, and navigation verified.");
} finally {await server.close()}
