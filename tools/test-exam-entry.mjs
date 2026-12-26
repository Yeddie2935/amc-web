import assert from "node:assert/strict";
import fs from "node:fs";
import {load} from "cheerio";
import {createServer} from "vite";

const vite=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
try{
  const {examBank,examYears}=await vite.ssrLoadModule("/src/lib/examData.ts");
  const {examEntryHref,parseExamEntry}=await vite.ssrLoadModule("/src/lib/examEntry.ts");
  const {hasFunctionalQuery}=await vite.ssrLoadModule("/src/seo/site.ts");
  assert.equal(examYears.length,27);
  const report=JSON.parse(fs.readFileSync(".seo-build/report.json","utf8"));
  const archivePages=report.pages.filter(p=>p.kind==="year");
  assert.equal(archivePages.length,27);
  for(const year of examYears){
    const canonical=`/archive/${year}`;
    const $=load(fs.readFileSync(`dist/archive/${year}.html`,"utf8"));
    assert(archivePages.some(p=>p.path===canonical));
    assert.equal($('link[rel="canonical"]').attr("href"),report.origin+canonical);
    assert.equal($('h1').length,1);
    assert.match($('h1').text(),new RegExp(String(year)));
    assert.equal($('.fmj-year-exam h2').text(),`Take the full ${year} AMC 8`);
    for(const mode of ["timed","untimed"]){
      const href=examEntryHref(year,mode);
      assert.equal($('.fmj-year-exam a').filter((_,e)=>$(e).attr("href")===href).length,1);
      const url=new URL(href,report.origin);
      assert.deepEqual(parseExamEntry(url.search,examYears),{year,mode});
      assert(hasFunctionalQuery(url.pathname,url.search));
    }
    assert.deepEqual($('.fmj-year-problems a').map((_,e)=>$(e).attr("href")).get(),
      examBank.get(year).map(p=>`/problems/${p.id}`));
  }
  for(const query of ["","?year=2021","?year=2099","?year=2025junk","?year=2025.0","?year=2025&year=2026","?mode=untimed","?year=-1"])
    assert.equal(parseExamEntry(query,examYears),null,query);
  assert.deepEqual(parseExamEntry("?year=2025",examYears),{year:2025,mode:undefined});
  assert.deepEqual(parseExamEntry("?year=2025&mode=bogus",examYears),{year:2025,mode:undefined});
  assert.deepEqual(parseExamEntry("?year=2025&mode=timed&mode=untimed",examYears),{year:2025,mode:undefined});
  assert(!hasFunctionalQuery("/exams","?utm_source=qa"));
  assert(hasFunctionalQuery("/exams","?mode=untimed"));
  const sitemap=load(fs.readFileSync("dist/sitemap.xml","utf8"),{xmlMode:true});
  const locs=sitemap("loc").map((_,e)=>sitemap(e).text()).get();
  assert.equal(locs.length,report.preview?0:761);
  assert(!locs.some(url=>url.includes("?")));
  console.log("PASS all 27 archive pages: 54 valid exam CTAs, 675 ordered problem links, unchanged canonical/sitemap, validated query parsing.");
}finally{await vite.close()}
