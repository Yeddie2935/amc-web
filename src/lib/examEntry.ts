import type { ExamMode } from "./examEngine";

export type ExamEntry = { year: number; mode?: ExamMode };

// Public links choose a paper, never start an attempt or its timer.
export function examEntryHref(year: number, mode?: ExamMode) {
  return `/exams?year=${year}${mode ? `&mode=${mode}` : ""}`;
}

export function parseExamEntry(search: string, availableYears: readonly number[]): ExamEntry | null {
  const params = new URLSearchParams(search);
  const years = params.getAll("year");
  if (years.length !== 1 || !/^\d{4}$/.test(years[0])) return null;
  const year = Number(years[0]);
  if (!availableYears.includes(year)) return null;
  const modes = params.getAll("mode");
  const mode = modes.length === 1 && (modes[0] === "timed" || modes[0] === "untimed") ? modes[0] : undefined;
  return { year, mode };
}
