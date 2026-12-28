// Deliberately small event contract: no user/attempt/problem/lesson IDs, choices,
// scores, timings, free text, URLs, or arbitrary payloads. Event names describe
// a completed UI transition, not a page render or a unique student.
import { track } from "@vercel/analytics";

export const featureEvents = [
  "animation_opened",
  "lesson_started",
  "lesson_completed",
  "daily_submitted",
  "exam_started",
  "exam_completed",
  "diagnostic_completed",
  "study_plan_created",
  "study_plan_resumed",
  "share_completed",
  "related_learning_opened",
] as const;
export type FeatureEventName = typeof featureEvents[number];
export type ShareMethod = "native" | "copy";
export type LearningDestination = "lesson" | "topic" | "practice" | "exam" | "daily" | "next_problem";

type FeatureEvent =
  | {name: Exclude<FeatureEventName, "share_completed" | "related_learning_opened">}
  | {name: "share_completed"; method: ShareMethod}
  | {name: "related_learning_opened"; destination: LearningDestination};

const shareMethods = ["native", "copy"];
const destinations = ["lesson", "topic", "practice", "exam", "daily", "next_problem"];

/** Reject unknown names and details rather than transmit or coerce them. */
export function validatedFeatureEvent(name: unknown, detail?: unknown): FeatureEvent | null {
  if (!featureEvents.includes(name as FeatureEventName)) return null;
  if (name === "share_completed") {
    return shareMethods.includes(detail as string) ? {name, method: detail as ShareMethod} : null;
  }
  if (name === "related_learning_opened") {
    return destinations.includes(detail as string) ? {name, destination: detail as LearningDestination} : null;
  }
  return detail === undefined ? {name: name as Exclude<FeatureEventName, "share_completed" | "related_learning_opened">} : null;
}

// The immutable deployment flag excludes preview, private-original and local
// builds. The exact HTTPS origin additionally excludes production build aliases.
export function productionAnalyticsAllowed(origin: string, deployment: boolean) {
  return deployment && origin === "https://www.mathinking.org";
}

const isProductionDeployment = import.meta.env.VITE_MATHINKING_PRODUCTION_TELEMETRY === "true";
const hasApprovedFeatureEvents = import.meta.env.VITE_MATHINKING_FEATURE_EVENTS === "vercel-approved";
const testEventsEnabled = import.meta.env.VITE_MATHINKING_FEATURE_EVENT_TEST === "true";
export const FEATURE_EVENT_TEST_CHANNEL = "mathinking:feature-event-test";

export function mayTrackPageViews(origin: string) {
  return productionAnalyticsAllowed(origin, isProductionDeployment);
}

/** Strip URL queries and fragments, including any local study IDs, before an
 * existing pageview could leave the browser. Return null for a bad URL. */
export function sanitizeAnalyticsUrl(value: string) {
  try {
    const url = new URL(value, "https://www.mathinking.org");
    if (url.origin !== "https://www.mathinking.org") return null;
    return url.origin + url.pathname;
  } catch {
    return null;
  }
}

type SimpleEventName = Exclude<FeatureEventName, "share_completed" | "related_learning_opened">;
export function recordFeatureEvent(name: SimpleEventName): void;
export function recordFeatureEvent(name: "share_completed", detail: ShareMethod): void;
export function recordFeatureEvent(name: "related_learning_opened", detail: LearningDestination): void;
export function recordFeatureEvent(name: FeatureEventName, detail?: unknown) {
  if (typeof window === "undefined") return;
  if (!hasApprovedFeatureEvents && !testEventsEnabled) return;
  const event = validatedFeatureEvent(name, detail);
  if (!event) return;
  // A test-only build may dispatch a browser event for automation assertions.
  // Nothing is stored, sent over the network, or exposed in regular builds.
  try {
    if (testEventsEnabled && ["localhost", "127.0.0.1"].includes(window.location.hostname)) {
      window.dispatchEvent(new CustomEvent(FEATURE_EVENT_TEST_CHANNEL, {detail: event}));
      return;
    }
    if (testEventsEnabled || !hasApprovedFeatureEvents || !mayTrackPageViews(window.location.origin)) return;
    if (event.name === "share_completed") track(event.name, {method: event.method});
    else if (event.name === "related_learning_opened") track(event.name, {destination: event.destination});
    else track(event.name);
  } catch { /* Telemetry may never break learning or navigation. */ }
}
