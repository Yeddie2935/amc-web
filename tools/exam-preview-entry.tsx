import React from "react";
import { createRoot } from "react-dom/client";
import { ExamPage } from "../src/pages/ExamPage";
import { sampleProblems } from "../src/data/sampleProblems";
const images = (window as Window & { __MOCK_EXAM_DIAGRAMS__?: Record<string,string> }).__MOCK_EXAM_DIAGRAMS__ ?? {};
// Only preview-local objects: reuse exact local image bytes and never fetch a public
// diagram or run the public site's analytics while taking the mock exam.
for(const problem of sampleProblems)if(problem.imageUrls)problem.imageUrls=problem.imageUrls.map(url=>images[url]??url);

import { SiteHeader } from "../src/components/layout/SiteHeader";
import { SiteFooter } from "../src/components/layout/SiteFooter";
import "../src/styles/amcComponents.css";
import "../src/styles/amcDiagramPatch.css";
import "../src/styles/fmjScalablePlatform.css";
import "../src/styles/seoPages.css";

function Preview(){
 return <><SiteHeader currentPage="exams"/><main className="fmj-page fmj-public-page" id="preview-top">
  <p className="fmj-exam-warning"><strong>Private working preview.</strong> Uses the real 27 exam years. This candidate is not deployed; diagrams are embedded; review and lesson links open the existing public site. Exam answers and progress stay in this browser; no analytics are loaded by this preview.</p>
  <section className="fmj-page-heading"><h1>AMC 8 Practice Exams</h1><p>Take a full past AMC 8 paper in a 40-minute timed exam or untimed practice, then review your results with worked solutions.</p></section>
  <ExamPage/>
 </main><SiteFooter/></>;
}
createRoot(document.getElementById("root")!).render(<React.StrictMode><Preview/></React.StrictMode>);
document.addEventListener("click", event=>{
  const link=(event.target as HTMLElement)?.closest('a[href="/exams"]');
  if(link){event.preventDefault();document.getElementById("preview-top")?.scrollIntoView({block:"start"});}
});
