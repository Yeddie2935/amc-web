import type {LessonProgressSummary} from "../../lib/lessonContinuity";
import {BookOpen,ArrowRight} from "lucide-react";
import "../../styles/continuity.css";

export function LessonContinuityCard({lesson,completed,total}:{lesson:LessonProgressSummary|null;completed:number;total:number}){
  if(!lesson&&!completed)return null;
  return <section className="fmj-lesson-continuity" aria-label="Your lesson progress">
    <div className="fmj-lesson-continuity-icon"><BookOpen size={23} aria-hidden="true"/></div>
    <div className="fmj-lesson-continuity-copy">
      <p className="fmj-eyebrow">Your lessons</p>
      {lesson?<><strong>{lesson.title}</strong><small>{lesson.completed} of {lesson.total} steps completed · saved on this browser</small><progress value={lesson.completed} max={lesson.total} aria-label={lesson.title+" completed steps"}/></>:<strong>{completed} of {total} lessons completed</strong>}
    </div>
    <a href={lesson?"/learn/"+lesson.id+"#resume-lesson":"/learn"} className="fmj-lesson-continuity-link" aria-label={lesson?"Resume lesson: "+lesson.title:undefined}>{lesson?"Resume lesson":"Explore lessons"} <ArrowRight size={18} aria-hidden="true"/></a>
  </section>;
}
