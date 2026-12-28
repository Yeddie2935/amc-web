import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { getReviewedStatement, getReviewedWrittenSolution } from "../data/reviewedWrittenSolutions";
import { sampleProblems } from "../data/sampleProblems";
import { curriculumNodes } from "../data/curriculum";
import { getLessonBundle } from "../data/lessons";
import { curriculumProblemMappings } from "../data/curriculum/problemMappings";
import { SKILL_LANES } from "../lib/skills";
import { buildExamBank } from "../lib/examEngine";
import { filterProblemsBySkill } from "../lib/problemFilters";
import overrides from "./content-overrides.json";
import { normalizePath } from "./site";
import studyManifest from "../data/studyLessonManifest.json";
import { DAILY_CYCLE, DAILY_WEEKLY_BANDS, DAILY_ORIGINALS, DAILY_OVERRIDES, validOverrides } from "../lib/dailySchedule";
import type { ContentLink, PageData } from "./types";
import { createTopicCatalog } from "./topicCatalog.server";

import { getSimilarProblemLink } from "../lib/similarProblemLinks";
import reviewedSimilarProblems from "../data/similarProblems.json";

const link = (label: string, path: string): ContentLink => ({ label, path });
export const notFoundPage: PageData = { kind: "not-found", path: "/404", title: "Page Not Found | Mathinking", heading: "We couldn't find that page.", description: "Find an AMC 8 lesson or return to the Mathinking problem archive.", indexable: false, breadcrumbs: [] };

export function createCatalog() {
  const records: PageData[] = [];
  if(Object.keys(studyManifest).length!==curriculumNodes.length)throw Error("Study lesson manifest is stale");
  for(const n of curriculumNodes){const lesson=getLessonBundle(n.id)?.lesson,m=studyManifest[n.id as keyof typeof studyManifest];if(!lesson||!m||m.title!==lesson.title||m.minutes!==lesson.estimatedMinutes||JSON.stringify(m.beatIds)!==JSON.stringify(lesson.beats.map(b=>b.id))||JSON.stringify(m.bankIds)!==JSON.stringify([...new Set([...lesson.beats.filter(b=>b.kind==="problem"&&b.source==="bank").map(b=>(b as {problemId:string}).problemId),...(lesson.practice?.excludeProblemIds??[])])]))throw Error("Study lesson manifest is stale: "+n.id)}

  const bank = new Map(sampleProblems.map(p => [p.id, p]));
  if (bank.size !== sampleProblems.length) throw new Error("Duplicate problem IDs");
  for (const [source, target] of Object.entries(reviewedSimilarProblems)) {
    if (!bank.has(source)) throw new Error(`Unknown reviewed problem ${source}`);
    if (target === null) continue;
    const candidate = bank.get(target);
    if (source === target || !candidate?.statement || !candidate.solutionSteps.length ||
        !candidate.choices?.some(choice => choice.label === candidate.answer) ||
        (candidate.needsDiagram && !candidate.imageUrls?.length) || !getSimilarProblemLink(source)) {
      throw new Error(`Invalid follow-up practice: ${source} -> ${target}`);
    }
  }
  const published = new Set(overrides.problemIds);
  if (overrides.pilotReview.status !== "implementation-reviewed") throw new Error("Problem pilot requires a review record");
  if (published.size !== overrides.problemIds.length) throw new Error("Duplicate published problem ID");
  if (DAILY_CYCLE.length < 180 || new Set(DAILY_CYCLE).size !== DAILY_CYCLE.length || DAILY_CYCLE.some(id=>!published.has(id)||!bank.has(id))) throw new Error("Invalid frozen daily challenge cycle");
  const weeklyIds=DAILY_WEEKLY_BANDS.flat();
  if(DAILY_WEEKLY_BANDS.length!==3||weeklyIds.length!==405||new Set(weeklyIds).size!==405||
    DAILY_WEEKLY_BANDS.some((band,i)=>band.length!==135||band.some(id=>{
      const p=bank.get(id);
      return !published.has(id)||!p||p.contest!=="AMC 8"||p.problemNumber===undefined||p.problemNumber<11+5*i||p.problemNumber>15+5*i;
    }))) throw new Error("Invalid frozen weekly daily challenge bands");
  validOverrides(DAILY_OVERRIDES,published,DAILY_ORIGINALS);
  const problemLink = (id: string): ContentLink => {
    const p = bank.get(id);
    if (!p) throw new Error(`Unknown related problem ${id}`);
    return link(`${p.year} AMC 8 Problem ${p.problemNumber}`, published.has(id) ? `/problems/${id}` : `/problems?problem=${id}`);
  };
  const add = (kind: PageData["kind"], path: string, heading: string, description: string, extra: Partial<PageData> = {}) => {
    if (!/^\/(?:[A-Za-z0-9-]+(?:\/[A-Za-z0-9-]+)*)?$/.test(path)) throw new Error(`Unsafe public path ${path}`);
    records.push({ kind, path, heading, title: `${heading} | Mathinking`, description, indexable: true, breadcrumbs: [link("Home", "/"), link(heading, path)], ...extra });
  };
  const years = [...new Set(sampleProblems.map(p => p.year!))].sort((a,b) => b-a);
  const publishedYears = [...new Set(overrides.problemIds.map(id => {
    if (!bank.has(id)) throw new Error(`Unknown published problem ${id}`);
    return bank.get(id)!.year!;
  }))];
  const yearLinks = years.map(year => link(`${year} AMC 8`, publishedYears.includes(year) ? `/archive/${year}` : `/problems?year=${year}`));
  add("home", "/", "Free AMC 8 Lessons & Visual Math Practice", "Discover why the math works with guided AMC 8 lessons, visual explanations, and focused practice. Build ideas, then apply them to contest problems.", { problemCount: sampleProblems.length, breadcrumbs: [] });
  add("learn", "/learn", `${curriculumNodes.length} Guided AMC 8 Math Lessons`, "Explore guided math lessons across foundations, algebra, number theory, counting and probability, geometry, and problem-solving.");
  add("practice", "/practice", "AMC 8 Practice by Topic & Difficulty", "Choose a topic and difficulty, practice with hints, and review visual explanations. Progress is saved in this browser.", { lanes: SKILL_LANES.map(lane => {
    const problems = filterProblemsBySkill(sampleProblems, lane.id);
    return { ...lane, counts: [1,2,3,4,5].map(d => problems.filter(p => p.difficulty === d).length) };
  }) });
  const topicCatalog = createTopicCatalog(bank, published);
  add("topics", "/topics", "AMC 8 Math Topics: Lessons & Practice", "Choose an AMC 8 math topic, follow a suggested lesson path, and practice selected contest problems from beginner to advanced.", {topics: topicCatalog.directory, breadcrumbs: [link("Home", "/"), link("Math Topics", "/topics")]});
  for (const { definition, topic } of topicCatalog.topics) {
    const path = "/topics/" + topic.id;
    add("topic", path, definition.heading, definition.description, {
      topic, breadcrumbs: [link("Home", "/"), link("Math Topics", "/topics"), link(topic.title, path)],
    });
  }
  add("exams", "/exams", "AMC 8 Practice Exams", "Take a full past AMC 8 paper in a 40-minute timed exam or untimed practice, then review your results with worked solutions.");
  add("daily", "/daily", "Daily Math Challenge", "One reviewed AMC 8 problem every day. Solve, explore the worked explanation, and build a daily practice streak. A new challenge arrives at midnight Eastern time.");
  add("archive", "/archive", "AMC 8 Past Problems & Solutions by Year", "Browse AMC 8 problems in contest order, open worked solutions, and use the problem bank to practice any year.", { links: yearLinks });
  add("problems", "/problems", "AMC 8 Problem Bank", `Search ${sampleProblems.length} AMC 8 problems by topic, year, and difficulty. Use hints and step-by-step explanations to develop your reasoning.`, { links: overrides.problemIds.map(problemLink) });
  add("tips", "/tips", "How to Prepare for AMC 8", "Build an AMC 8 study routine with guided lessons, focused practice, and review of past problems.");
  add("license", "/license", "Attribution & Content License", "Learn about AMC problem attribution, Mathinking's original explanations, and its independent educational purpose.");
  add("dashboard", "/dashboard", "Your Math Practice Progress", "Review attempts, bookmarks, and progress saved on this browser.", { indexable: false });

  for (const node of curriculumNodes) {
    const bundle = getLessonBundle(node.id);
    if (!bundle) throw new Error(`Missing registered lesson ${node.id}`);
    const lesson = bundle.lesson;
    const resolveLesson = (id: string) => {
      const target = curriculumNodes.find(n => n.id === id);
      if (!target) throw new Error(`Unknown lesson relationship ${id}`);
      return link(target.title, `/learn/${id}`);
    };
    const mapping = curriculumProblemMappings.find(m => m.lessonId === node.id && m.reviewStatus === "approved");
    const relatedIds = [...new Set(lesson.beats.filter(b => b.kind === "problem" && b.source === "bank").map(b => (b as {problemId:string}).problemId))];
    if (mapping?.bestBankCandidate) relatedIds.unshift(mapping.bestBankCandidate.problemId);
    add("lesson", `/learn/${node.id}`, lesson.title, `Explore ${lesson.title.toLowerCase()} with a guided AMC 8 lesson, worked reasoning, and related practice.`, {
      title: `${lesson.title}: AMC 8 Math Lesson | Mathinking`,
      breadcrumbs: [link("Home", "/"), link("Lessons", "/learn"), link(lesson.title, `/learn/${node.id}`)],
      lesson: { id: node.id, title: lesson.title, intro: lesson.coreInsight, objectives: lesson.learningObjectives, prerequisites: lesson.hardPrerequisites.map(resolveLesson), next: lesson.continuity.nextLessonIds.map(resolveLesson), recap: overrides.recaps[node.id as keyof typeof overrides.recaps] },
      related: [...new Set(relatedIds)].slice(0,3).map(problemLink),
      topicLinks: topicCatalog.forLesson(node.id),
    });
  }
  const exams = buildExamBank(sampleProblems);
  for (const id of published) {
    const p = bank.get(id)!;
    if (!p.statement || !p.solutionSteps.length || !p.choices?.some(c => c.label === p.answer)) throw new Error(`Incomplete published problem ${id}`);
    const followUpPractice = getSimilarProblemLink(id);
    const { animation, animationFrames, ...publicProblem } = p;
    const descriptions = overrides.diagramDescriptions[id as keyof typeof overrides.diagramDescriptions];
    const diagrams = (p.imageUrls ?? []).map((url, i) => {
      if (!/^\/amc8-diagrams\/[\w/-]+\.(?:png|svg)$/.test(url) || !descriptions?.[i]) throw new Error(`Missing reviewed diagram description: ${id}`);
      const bytes = readFileSync(resolve("public", url.slice(1)));
      if (url.endsWith(".svg")) {
        // Existing, reviewed SVGs are served as image assets, not inline markup.
        // Require explicit positive intrinsic dimensions on their root element.
        const root = bytes.toString("utf8").match(/<svg\b[^>]*>/)?.[0];
        const width = Number(root?.match(/\swidth="([0-9]+)"/)?.[1]);
        const height = Number(root?.match(/\sheight="([0-9]+)"/)?.[1]);
        if (!root || !Number.isSafeInteger(width) || width <= 0 || !Number.isSafeInteger(height) || height <= 0) {
          throw new Error(`Invalid diagram SVG dimensions: ${url}`);
        }
        return { alt: descriptions[i], width, height };
      }
      if (bytes.toString("hex", 0, 8) !== "89504e470d0a1a0a") throw new Error(`Invalid diagram PNG: ${url}`);
      return { alt: descriptions[i], width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
    });
    const directlyTaught = curriculumNodes.filter(n => {
      const lesson = getLessonBundle(n.id)!.lesson;
      return lesson.beats.some(b => b.kind === "problem" && b.source === "bank" && b.problemId === id);
    }).map(n=>n.id);
    const mapped = curriculumProblemMappings.filter(m=>m.reviewStatus==="approved"&&
      (m.bestBankCandidate?.problemId===id||m.additionalBankCandidates.some(c=>c.problemId===id))).map(m=>m.lessonId);
    const problemLessonLinks=[...new Set([...directlyTaught,...mapped])].slice(0,2).map(lessonId=>{
      const node=curriculumNodes.find(n=>n.id===lessonId)!;
      return link(node.title,"/learn/"+lessonId);
    });
    const problemTopic=topicCatalog.topics.find(t=>t.definition.category===p.category);
    const problemTopicLink=problemTopic?link(problemTopic.topic.title,"/topics/"+problemTopic.topic.id):undefined;
    const neighbor = sampleProblems.find(q => q.year === p.year && q.problemNumber === p.problemNumber! + 1 && published.has(q.id));
    const related = neighbor ? [problemLink(neighbor.id)] : [];
    const problemHasAnimation=Boolean(animation||animationFrames?.length);
    add("problem", `/problems/${id}`, `${p.year} AMC 8 Problem ${p.problemNumber}: Solution`, `Work through ${p.year} AMC 8 Problem ${p.problemNumber} on ${(p.subcategory ?? p.category).toLowerCase()} with a written solution, hints${problemHasAnimation?", and a visual explanation":""}.`, { problem: { ...publicProblem, statement: getReviewedStatement(p), solutionSteps: getReviewedWrittenSolution(p) }, diagrams, related, followUpPractice, problemHasAnimation, problemLessonLinks, problemTopicLink, examAvailable:exams.has(p.year!), breadcrumbs: [link("Home", "/"), link("AMC Archive", "/archive"), link(`${p.year} AMC 8`, `/archive/${p.year}`), problemLink(id)] });
  }
  for (const year of publishedYears) {
    const questions = sampleProblems.filter(p => p.year === year).sort((a, b) => a.problemNumber! - b.problemNumber!);
    const examAvailable = exams.has(year);
    add("year", `/archive/${year}`, `${year} AMC 8 Problems & Solutions`,
      examAvailable
        ? `Take the full ${year} AMC 8 as a free 40-minute practice exam or untimed rehearsal. Browse all 25 problems with worked and animated explanations.`
        : `Explore ${year} AMC 8 problems in contest order and review the available explanations.`,
      { year, examAvailable, links: questions.map(p => problemLink(p.id)), breadcrumbs: [link("Home", "/"), link("AMC Archive", "/archive"), link(`${year} AMC 8`, `/archive/${year}`)] });
  }
  const byPath = new Map(records.map(p => [p.path, p]));
  if (byPath.size !== records.length) throw new Error("Duplicate public paths");
  return { pages: records, resolve: (path: string) => byPath.get(normalizePath(path)) ?? notFoundPage };
}

export function getInteractionData(kind: string, id: string) {
  if (kind === "problems" && overrides.problemIds.includes(id)) {
    const problem = sampleProblems.find(p => p.id === id);
    if (!problem) return undefined;
    const written = getReviewedWrittenSolution(problem);
    // Standalone written improvements must not shorten or extend the original
    // animation timeline: custom scenes may use the original step indices.
    return {
      ...problem,
      statement: getReviewedStatement(problem),
      solutionSteps: written,
      ...(written.length !== problem.solutionSteps.length
        ? { animationSolutionSteps: problem.solutionSteps }
        : {}),
    };
  }
  if (kind !== "lessons") return undefined;
  const bundle = getLessonBundle(id);
  if (!bundle || !curriculumNodes.some(n => n.id === id)) return undefined;
  const ids = new Set(bundle.lesson.beats.filter(b => b.kind === "problem" && b.source === "bank").map(b => (b as {problemId:string}).problemId));
  return {
    lesson: { lessonId: bundle.lesson.lessonId, title: bundle.lesson.title, beats: bundle.lesson.beats },
    generatedProblemArtifacts: bundle.generatedProblemArtifacts.map(({ problem }) => ({ problem })),
    bankProblems: sampleProblems.filter(p => ids.has(p.id)),
  };
}
