import { useEffect, useRef } from "react";
interface SiteHeaderProps {
  currentPage?: "home" | "learn" | "practice" | "exams" | "daily" | "archive" | "dashboard" | "problems" | "license" | "tips";
}

export function SiteHeader({ currentPage = "home" }: SiteHeaderProps) {
  const more=useRef<HTMLDetailsElement>(null);
  useEffect(()=>{
    function closeOutside(e:PointerEvent){if(more.current?.open&&!more.current.contains(e.target as Node))more.current.open=false}
    document.addEventListener("pointerdown",closeOutside);
    return()=>document.removeEventListener("pointerdown",closeOutside);
  },[]);
  const state=(page:SiteHeaderProps["currentPage"])=>currentPage===page?{className:"active","aria-current":"page" as const}:{};
  return (
    <header className="fmj-site-header">
      <a className="fmj-logo" href="/" aria-label="Mathinking home">
        <span className="fmj-logo-mark" aria-hidden="true">∑</span>
        <span>
          <strong>Mathinking</strong>
          <small>Competition math, made visible</small>
        </span>
      </a>
      <nav className="fmj-nav" aria-label="Main navigation">
        <a {...state("learn")} href="/learn">Learn</a>
        <a {...state("practice")} href="/practice">Practice</a>
        <a {...state("daily")} className={`fmj-nav-daily ${currentPage==="daily"?"active":""}`} href="/daily" aria-label="Daily Challenge"><span>Daily<span className="fmj-nav-wide"> Challenge</span></span></a>
        <a {...state("exams")} href="/exams" aria-label="Practice Exams"><span><span className="fmj-nav-wide">Practice </span>Exams</span></a>
        <a {...state("archive")} href="/archive" aria-label="AMC Archive"><span><span className="fmj-nav-wide">AMC </span>Archive</span></a>
        <a {...state("dashboard")} href="/dashboard" aria-label="Study plan and progress">Study plan</a>
        <details ref={more} className="fmj-nav-more" onKeyDown={e=>{if(e.key==="Escape"&&more.current?.open){more.current.open=false;more.current.querySelector("summary")?.focus();e.preventDefault()}}}>
          <summary>More <span aria-hidden="true">▾</span></summary>
          <div className="fmj-nav-menu">
            <a href="/topics">Math topics</a>
            <a {...state("tips")} href="/tips">Study tips</a>
            <a {...state("license")} href="/license">Attribution</a>
          </div>
        </details>
      </nav>
    </header>
  );
}
