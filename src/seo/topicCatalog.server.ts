import { curriculumNodes } from "../data/curriculum";
import { getLessonBundle } from "../data/lessons";
import { getCurriculumProblemMapping } from "../data/curriculum/problemMappings";
import { filterProblemsBySkill } from "../lib/problemFilters";
import { getSkillLane } from "../lib/skills";
import type { Problem } from "../types/amc";
import { TOPIC_MANIFEST, type TopicBand, type TopicId } from "./topicManifest";
import type { TopicData, TopicLink } from "./types";

const byLesson = new Map(curriculumNodes.map(n => [n.id, n]));
const BANDS: { band: TopicBand; title: string; levels: number[]; description: string }[] = [
  { band: "beginner", title: "Start here", levels: [1,2], description: "Levels 1–2: straightforward applications and short reasoning." },
  { band: "intermediate", title: "Build fluency", levels: [3], description: "Level 3: combine techniques and interpret several pieces of information." },
  { band: "advanced", title: "Stretch yourself", levels: [4,5], description: "Levels 4–5: multi-step contest reasoning and creative connections." },
];
const expectedStrands = {
  algebra: ["algebra", "foundations"],
  geometry: ["geometry"],
  "number-theory": ["numberTheory"],
  "counting-probability": ["countingProbability"],
  logic: ["problemSolving"],
} as const;
const expectedIds: TopicId[] = ["algebra","geometry","number-theory","counting-probability","logic"];
const topicLink = (id: TopicId): TopicLink => {
  const t = TOPIC_MANIFEST.find(x => x.id === id);
  if (!t) throw Error("Missing topic " + id);
  return { id, label: t.title, path: "/topics/" + id, description: t.intro };
};
export function createTopicCatalog(bank: ReadonlyMap<string, Problem>, published: ReadonlySet<string>) {
  if (TOPIC_MANIFEST.length !== expectedIds.length || expectedIds.some(id => TOPIC_MANIFEST.filter(t => t.id === id).length !== 1)) {
    throw Error("Topic manifest must cover the five supported learning lanes exactly once");
  }
  const topics = TOPIC_MANIFEST.map(t => {
    if (!getSkillLane(t.id) || !t.description || !t.intro || !t.startHere || t.strategy.length < 3 || t.example.steps.length < 2) throw Error("Incomplete topic " + t.id);
    const positions = new Map(t.lessons.map((id, i) => [id, i]));
    if (!positions.size || positions.size !== t.lessons.length) throw Error("Missing or repeated topic lessons: " + t.id);
    const lessons = t.lessons.map((id, i) => {
      const node = byLesson.get(id);
      const lesson = getLessonBundle(id)?.lesson;
      const mapping = getCurriculumProblemMapping(id);
      if (!node || !lesson || mapping?.reviewStatus !== "approved" || !(expectedStrands[t.id] as readonly string[]).includes(node.strand)) {
        throw Error(`Missing, unapproved or off-topic lesson ${id} in ${t.id}`);
      }
      const prerequisites = node.hardPrerequisites.map(prereq => {
        const target = byLesson.get(prereq);
        if (!target || (positions.has(prereq) && positions.get(prereq)! >= i)) throw Error(`Invalid topic lesson order ${prereq} before ${id}`);
        return { label: target.title, path: "/learn/" + prereq };
      });
      return { label: lesson.title, path: "/learn/" + id, concept: lesson.coreInsight, prerequisites };
    });
    const lane = filterProblemsBySkill([...bank.values()], t.id);
    const laneIds = new Set(lane.map(p => p.id));
    const counts = [1,2,3,4,5].map(level => lane.filter(p => p.difficulty === level).length);
    const selected = new Set<string>();
    const banks = BANDS.map(({band, title, levels, description}) => {
      if (t.problems[band].length < 2 || t.problems[band].length > 4) throw Error("Curated band must be substantive but concise: " + t.id + "/" + band);
      return { band, title, description, problems: t.problems[band].map(id => {
        const p = bank.get(id);
        if (selected.has(id) || !p || !laneIds.has(id) || p.contest !== "AMC 8" || !published.has(id) || p.category !== t.category || !levels.includes(p.difficulty) ||
            !p.year || !p.problemNumber || !p.subcategory || !p.statement || !p.solutionSteps.length ||
            p.choices?.length !== 5 || !p.choices.some(c => c.label === p.answer) ||
            (p.needsDiagram && !p.imageUrls?.length)) throw Error(`Unreviewed or off-topic curated problem ${id} in ${t.id}/${band}`);
        selected.add(id);
        return { id, path: "/problems/" + id, label: `${p.year} AMC 8 Problem ${p.problemNumber}`,
          concept: p.subcategory, difficulty: p.difficulty, animated: Boolean(p.animation || p.animationFrames?.length) };
      }) };
    });
    if (new Set(t.adjacent).size !== t.adjacent.length || t.adjacent.includes(t.id)) throw Error("Invalid related topics " + t.id);
    const topic: TopicData = { id: t.id, title: t.title, intro: t.intro, startHere: t.startHere, counts, strategy: t.strategy, example: t.example,
      lessons, banks, adjacent: t.adjacent.map(topicLink) };
    return { definition: t, topic };
  });
  return { topics, directory: topics.map(({definition,topic}) => ({
    ...topicLink(definition.id), heading: definition.heading, startHere: definition.startHere,
    lessonCount: topic.lessons.length, practiceCount: topic.counts.reduce((a,b) => a+b,0),
  })), forLesson: (id: string) => TOPIC_MANIFEST.filter(t => t.lessons.includes(id)).map(t => topicLink(t.id)) };
}
