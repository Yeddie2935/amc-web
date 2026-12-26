import React,{useState} from "react";
import {createRoot} from "react-dom/client";
import {DailyPage} from "../src/pages/DailyPage";
import {sampleProblems} from "../src/data/sampleProblems";
import {DAILY_STORAGE_KEY} from "../src/lib/dailyProgress";
import {SITE} from "../src/seo/site";
import {SiteHeader} from "../src/components/layout/SiteHeader";
import {SiteFooter} from "../src/components/layout/SiteFooter";
import "../src/styles/amcComponents.css";
import "../src/styles/amcDiagramPatch.css";
import "../src/styles/fmjScalablePlatform.css";
import "../src/styles/seoPages.css";
const images=(window as Window&{__DAILY_DIAGRAMS__?:Record<string,string>}).__DAILY_DIAGRAMS__??{};
for(const p of sampleProblems)if(p.imageUrls)p.imageUrls=p.imageUrls.map(url=>images[url]??url);
const realNow=Date.now.bind(Date);
let mode="today";
try{if(sessionStorage.getItem("mathinking-daily-preview-mode")==="week")mode="week"}catch{}
Date.now=()=>mode==="week"?Date.parse("2027-01-01T17:00:00Z"):realNow();
// The two preview scenarios remain independent and never use a live-site key.
const read=Storage.prototype.getItem,write=Storage.prototype.setItem;
Storage.prototype.getItem=function(key){return read.call(this,key===DAILY_STORAGE_KEY?`mathinking-daily-private-preview-${mode}`:key)};
Storage.prototype.setItem=function(key,value){return write.call(this,key===DAILY_STORAGE_KEY?`mathinking-daily-private-preview-${mode}`:key,value)};
function Preview(){
 const [scenario,setScenario]=useState(mode);
 function change(value:string){
  mode=value;try{sessionStorage.setItem("mathinking-daily-preview-mode",value)}catch{}
  try{history.replaceState(null,"",location.href.split("#")[0].split("?")[0])}catch{}
  setScenario(value);
 }
 return <><SiteHeader currentPage="daily"/><main className="fmj-page fmj-public-page" id="preview-top"><p className="fmj-daily-notice"><strong>Private working preview.</strong> Actual scheduled AMC archive questions and reviewed solutions; no analytics, no production changes. Progress stays in this preview. Existing review links open the public site.</p>
 <section className="fmj-daily-panel" style={{marginBottom:20}} aria-label="Preview controls"><label htmlFor="preview-date"><strong>Preview date: </strong></label><select id="preview-date" value={scenario} onChange={e=>change(e.target.value)}><option value="today">Real Eastern date</option><option value="week">Simulate January 1 (test the archive)</option></select>{scenario==="week"&&<p className="fmj-daily-note">Simulated date for review only. This is the real frozen schedule as of January 1, 2027, not live traffic or progress.</p>}</section>
 <section className="fmj-page-heading"><h1>Daily Math Challenge</h1><p>One reviewed AMC 8 problem every day. Solve, explore the worked explanation, and build a daily practice streak.</p></section><DailyPage key={scenario} preview/>
 </main><SiteFooter/></>;
}
createRoot(document.getElementById("root")!).render(<React.StrictMode><Preview/></React.StrictMode>);
document.addEventListener("click",event=>{
 const a=(event.target as HTMLElement)?.closest("a[href]") as HTMLAnchorElement|null;
 if(!a)return;const href=a.getAttribute("href")!;
 if(href==="/daily"){event.preventDefault();document.getElementById("preview-top")?.scrollIntoView({block:"start"});}
 else if(href.startsWith("/")&&!href.startsWith("//")){event.preventDefault();location.assign(SITE.origin+href)}
});
