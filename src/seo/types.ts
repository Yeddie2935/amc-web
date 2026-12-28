import type { TopicBand, TopicId } from "./topicManifest";
import type { Problem } from "../types/amc";

export type PageKind = "home" | "learn" | "lesson" | "practice" | "topics" | "topic" | "exams" | "daily" | "archive" | "year" | "problems" | "problem" | "tips" | "license" | "dashboard" | "not-found";
export interface ContentLink { label: string; path: string }
export interface DiagramInfo { alt: string; width: number; height: number }
export interface LessonSummary {
  id: string;
  title: string;
  intro: string;
  objectives: string[];
  prerequisites: ContentLink[];
  next: ContentLink[];
  recap?: { title: string; paragraphs: string[] };
}
export interface PracticeLane { id: string; title: string; description: string; counts: number[] }
export interface TopicLink extends ContentLink { id: TopicId; description: string }
export interface TopicDirectoryEntry extends TopicLink {
  heading: string; startHere: string; lessonCount: number; practiceCount: number;
}
export interface TopicData {
  id: TopicId; title: string; intro: string; startHere: string;
  counts: number[];
  strategy: { title: string; text: string }[];
  example: { title: string; question: string; steps: string[]; takeaway: string };
  lessons: (ContentLink & { concept: string; prerequisites: ContentLink[] })[];
  banks: { band: TopicBand; title: string; description: string; problems: (ContentLink & {
    id: string; concept: string; difficulty: number; animated: boolean;
  })[] }[];
  adjacent: TopicLink[];
}
export interface PageData {
  kind: PageKind;
  path: string;
  title: string;
  description: string;
  heading: string;
  indexable: boolean;
  breadcrumbs: ContentLink[];
  problemCount?: number;
  lesson?: LessonSummary;
  problem?: Problem;
  diagrams?: DiagramInfo[];
  followUpPractice?: ContentLink;
  problemHasAnimation?: boolean;
  problemLessonLinks?: ContentLink[];
  problemTopicLink?: ContentLink;
  links?: ContentLink[];
  related?: ContentLink[];
  lanes?: PracticeLane[];
  year?: number;
  examAvailable?: boolean;
  topics?: TopicDirectoryEntry[];
  topic?: TopicData;
  topicLinks?: TopicLink[];
}
