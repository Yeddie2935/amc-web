import type { TopicData, TopicDirectoryEntry } from "../../seo/types";
import type { TopicId } from "../../seo/topicManifest";

function focusedPracticeHref(id: TopicId, level?: number) {
  return "/practice?skill=" + id + (level ? "&difficulty=" + level : "") + "#focused-practice";
}

export function TopicDirectory({topics}: {topics: TopicDirectoryEntry[]}) {
  return <>
    <section className="fmj-topic-directory-intro" aria-labelledby="topic-route-heading">
      <h2 id="topic-route-heading">Choose what you want to get better at</h2>
      <p>Each topic has a suggested lesson path, an example you can reason through, and a handful of past AMC 8 problems arranged by Mathinking's editorial difficulty levels. Start with a technique you need rather than trying to finish every lesson in order.</p>
      <p>Already comfortable with all five? <a href="/exams">Try a complete practice exam</a> to test your range, or use <a href="/dashboard#study-plan">your study plan</a> to guide your next session.</p>
    </section>
    <section className="fmj-topic-directory-grid" aria-label="Browse math topics">
      {topics.map(topic => <article className="fmj-topic-card" key={topic.id}>
        <h2><a href={topic.path}>{topic.label}</a></h2>
        <p>{topic.description}</p>
        <p><strong>Where to start:</strong> {topic.startHere}</p>
        <p className="fmj-topic-meta">{topic.lessonCount} guide links · {topic.practiceCount} matching practice problems<span className="fmj-topic-meta-note"> · Skill lanes can overlap.</span></p>
        <div className="fmj-topic-actions">
          <a className="fmj-topic-primary" href={topic.path}>Explore {topic.label} <span aria-hidden="true">→</span></a>
          <a className="fmj-topic-secondary" href={focusedPracticeHref(topic.id)}>Practice {topic.label}</a>
        </div>
      </article>)}
    </section>
  </>;
}

export function TopicHub({ topic }: { topic: TopicData }) {
  const total = topic.counts.reduce((a,b) => a+b,0);
  return <>
    <section className="fmj-topic-hero" aria-label={topic.title + " focused practice"}>
      <div><h2>Practice {topic.title}</h2><p>{total} matching practice problems · free interactive practice</p><p>Choose a level for a focused set, or try mixed difficulty. Levels are editorial estimates, not student score predictions.</p></div>
      <a className="fmj-topic-primary" href={focusedPracticeHref(topic.id)}>Start focused practice <span aria-hidden="true">→</span></a>
      <div className="fmj-topic-level-row" aria-label="Choose practice difficulty">
        {topic.counts.map((count,i) => count > 0 ? <a className="fmj-topic-secondary fmj-topic-level" href={focusedPracticeHref(topic.id, i+1)} key={i}><strong>Level {i+1}</strong><small>{count} problems</small></a> : <span className="fmj-topic-meta fmj-topic-level" key={i}>Level {i+1}: not available</span>)}
      </div>
    </section>
    <section aria-labelledby="topic-strategy-heading">
      <h2 id="topic-strategy-heading">How to think about {topic.title.toLowerCase()} problems</h2>
      <ol className="fmj-topic-strategy">
        {topic.strategy.map(s => <li key={s.title}><strong>{s.title}</strong> {s.text}</li>)}
      </ol>
      <article className="fmj-topic-example">
        <p className="fmj-topic-meta">Technique example · Mathinking teaching example (not a past AMC question)</p>
        <h3>{topic.example.title}</h3>
        <p>{topic.example.question}</p>
        <details className="fmj-public-details"><summary>Walk through the reasoning</summary><ol>{topic.example.steps.map(step => <li key={step}>{step}</li>)}</ol><p><strong>What to remember:</strong> {topic.example.takeaway}</p></details>
      </article>
    </section>
    <section aria-labelledby="topic-lessons-heading">
      <h2 id="topic-lessons-heading">Interactive lesson path</h2>
      <p>{topic.startHere} If you already understand a prerequisite, skip straight to the lesson that fits your needs.</p>
      <ol className="fmj-topic-lessons">
        {topic.lessons.map(lesson => <li key={lesson.path} className="fmj-topic-card">
          <h3><a href={lesson.path}>{lesson.label}</a></h3>
          <p>{lesson.concept}</p>
          {lesson.prerequisites.length > 0 && <p className="fmj-topic-meta">Before you start: {lesson.prerequisites.map((prereq,i) => <span key={prereq.path}>{i > 0 && " · "}<a href={prereq.path}>{prereq.label}</a></span>)}</p>}
        </li>)}
      </ol>
    </section>
    <section aria-labelledby="topic-problems-heading">
      <h2 id="topic-problems-heading">Curated AMC 8 problems</h2>
      <p>Try these past questions in increasing difficulty. Use the question link to attempt it first, then a visual or written explanation when needed.</p>
      {topic.banks.map(bank => <section key={bank.band} className="fmj-topic-problem-band" aria-labelledby={"topic-band-" + bank.band}>
        <h3 id={"topic-band-" + bank.band}>{bank.title}</h3><p>{bank.description}</p>
        <ul className="fmj-topic-problem-list">
          {bank.problems.map(problem => <li key={problem.id} className="fmj-topic-card">
            <div><h4><a href={problem.path}>{problem.label}</a></h4><p className="fmj-topic-meta">{problem.concept} · Level {problem.difficulty}</p></div>
            <div className="fmj-topic-problem-actions">
              {problem.animated && <a className="fmj-topic-animation-link" href={problem.path+"#animated-explanation"} aria-label={"Animated explanation: "+problem.label}>▶ Watch animation</a>}
              <a href={problem.path+"#written-solution"} aria-label={"Written solution: "+problem.label}>Written solution</a>
            </div>
          </li>)}
        </ul>
      </section>)}
    </section>
    <section className="fmj-topic-next" aria-labelledby="topic-next-heading">
      <h2 id="topic-next-heading">Keep building your skills</h2>
      <ul>
        {topic.adjacent.map(next => <li key={next.id}><a href={next.path}>{next.label} lessons &amp; practice</a></li>)}
        <li><a href="/topics">Browse all math topics</a></li>
        <li><a href="/exams">Try a full AMC 8 practice exam</a></li>
        <li><a href="/daily">Try today's one-problem Daily Challenge</a></li>
        <li><a href="/dashboard#study-plan">Build a personalized study plan</a></li>
      </ul>
    </section>
  </>;
}
