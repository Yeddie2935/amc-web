// Run after npm run build (works with production and VERCEL_ENV=preview).
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { load } from "cheerio";

const ids=["algebra","geometry","number-theory","counting-probability","logic"];
const report=JSON.parse(await fs.readFile(".seo-build/report.json","utf8"));
const expected=["/topics",...ids.map(id=>"/topics/"+id)];
assert.deepEqual(report.pages.filter(p=>p.kind==="topic"||p.kind==="topics").map(p=>p.path),expected);
const page = async route => {
  const $=load(await fs.readFile("dist/"+route.slice(1)+".html","utf8"));
  const data=JSON.parse($("#page-data").text());
  return {$, data};
};
const { $:dir }=await page("/topics");
const { $:practice, data:practiceData }=await page("/practice");
const { $:learn }=await page("/learn");
assert(practice('a[href="/topics"]').length>0);
assert(learn('a[href="/topics"]').length>0);
const titles=new Set(), descriptions=new Set(), curated=new Set();
let lessonLinks=0;
const solutionData=await Promise.all(ids.map(async id=>{
  const route="/topics/"+id, {$,data}=await page(route), t=data.topic;
  assert.equal(data.path,route); assert.equal(t.id,id);
  assert.equal($("h1").length,1);
  assert.equal($('link[rel="canonical"]').attr("href"),report.origin+route);
  assert.equal($('meta[name="robots"]').attr("content"),report.preview?"noindex, follow":"index, follow");
  assert(!titles.has(data.title)&&!descriptions.has(data.description));titles.add(data.title);descriptions.add(data.description);
  assert.deepEqual(JSON.parse($("#page-schema").text()).itemListElement.map(b=>b.item),["/","/topics",route].map(path=>report.origin+path));
  assert(dir(`a[href="${route}"]`).length>0&&practice(`a[href="${route}"]`).length>0,"topic not linked from directory and practice");
  assert.equal($(".fmj-topic-strategy li").length,3);
  assert($(".fmj-topic-example details li").length>=2);
  const lane=practiceData.lanes.find(l=>l.id===id);
  assert.deepEqual(t.counts,lane.counts,id+" difficulty counts must match the live practice pool");
  assert.equal($(".fmj-topic-hero .fmj-topic-primary").attr("href"),`/practice?skill=${id}#focused-practice`);
  for(let i=0;i<t.counts.length;i++)if(t.counts[i]){
    const href=`/practice?skill=${id}&difficulty=${i+1}#focused-practice`;
    assert($(`a[href="${href}"]`).length===1,href);
  }
  assert.equal($(".fmj-topic-lessons > li").length,t.lessons.length);
  const positions=new Map(t.lessons.map((l,i)=>[l.path,i]));
  for(const [i,lesson] of t.lessons.entries()){
    const {$:l,data:record}=await page(lesson.path);
    assert(l(`section[aria-labelledby="lesson-topics-heading"] a[href="${route}"]`).length===1,"lesson must link back to topic");
    assert.deepEqual(lesson.prerequisites.map(x=>x.path),record.lesson.prerequisites.map(x=>x.path));
    assert(lesson.prerequisites.every(p=>!positions.has(p.path)||positions.get(p.path)<i),"invalid progression");
    lessonLinks++;
  }
  assert.deepEqual(t.banks.map(b=>b.band),["beginner","intermediate","advanced"]);
  for(const [index,band] of t.banks.entries()){
    assert.equal(band.problems.length,3);
    const allowed=[[1,2],[3],[4,5]][index];
    for(const problem of band.problems){
      assert(!curated.has(problem.id),"duplicate curated problem "+problem.id);curated.add(problem.id);
      const {$:p,data:problemData}=await page(problem.path);
      assert.equal(problem.id,problemData.problem.id);
      assert(allowed.includes(problemData.problem.difficulty));
      assert.equal(problem.concept,problemData.problem.subcategory);
      assert.equal(problem.difficulty,problemData.problem.difficulty);
      assert.equal(problem.label,`${problemData.problem.year} AMC 8 Problem ${problemData.problem.problemNumber}`);
      assert.equal(problemData.problem.contest,"AMC 8");
      assert(p("#written-solution").length===1);
      assert($(`a[href="${problem.path}#written-solution"]`).length===1);
      const interaction=JSON.parse(await fs.readFile("dist/content/problems/"+problem.id+".json","utf8"));
      assert.equal(problem.animated,Boolean(interaction.animation||interaction.animationFrames?.length));
      if(problem.animated)assert($(`a[href="${problem.path}#animated-explanation"]`).length===1);
      assert(!Object.hasOwn(problem,"answer")&&!Object.hasOwn(problem,"solutionSteps"),"topic metadata should not include problem payload");
    }
  }
  assert.equal($('a[href="/dashboard#study-plan"]').length,1);
  assert.equal($(".fmj-feature-placeholder").length,0,"topic hub should not load any interactive feature");
  return {id,counts:t.counts,lessons:t.lessons.length,curated:t.banks.flatMap(x=>x.problems).length};
}));
assert.equal(curated.size,45);
const sitemap=load(await fs.readFile("dist/sitemap.xml","utf8"),{xmlMode:true});
const sitemapTopics=sitemap("loc").map((i,e)=>sitemap(e).text()).get().filter(u=>u.startsWith(report.origin+"/topics"));
assert.deepEqual(sitemapTopics,report.preview?[]:expected.map(path=>report.origin+path));
console.log("Topic QA passed:", JSON.stringify({topicRoutes:expected.length,lessonLinks,curated:curated.size,preview:report.preview,topics:solutionData},null,2));
