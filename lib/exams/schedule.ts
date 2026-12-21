import { isoDate, minutesNow, minutesOf } from "@/lib/dates";
import { parseIsoDate } from "@/lib/format";
import type { Exam, ScheduledExam, UndatedExam } from "./types";

export type ExamPhase = "past" | "now" | "upcoming";

const MINUTE_MS = 60 * 1000;
const DAY_MINUTES = 24 * 60;

const isScheduled = (exam: Exam): exam is ScheduledExam =>
  exam.status === "scheduled";

const isUndated = (exam: Exam): exam is UndatedExam => !isScheduled(exam);

const bySlot = (a: ScheduledExam, b: ScheduledExam) =>
  a.date.localeCompare(b.date) || a.start.localeCompare(b.start);

export const splitExams = (exams: Exam[]) => ({
  scheduled: exams.filter(isScheduled).sort(bySlot),
  undated: exams.filter(isUndated),
});

export function examPhase(exam: ScheduledExam, now: Date): ExamPhase {
  const today = isoDate(now);
  if (exam.date !== today) return exam.date < today ? "past" : "upcoming";
  const minutes = minutesNow(now);
  if (minutes >= minutesOf(exam.end)) return "past";
  return minutes >= minutesOf(exam.start) ? "now" : "upcoming";
}

export const nextExam = (scheduled: ScheduledExam[], now: Date) =>
  scheduled.find((exam) => examPhase(exam, now) !== "past") ?? null;

export const sameSlot = (a: ScheduledExam, b: ScheduledExam) =>
  a.date === b.date && a.start === b.start;

export function timeUntil(exam: ScheduledExam, now: Date) {
  const start = parseIsoDate(exam.date);
  start.setMinutes(minutesOf(exam.start));
  const total = Math.max(
    0,
    Math.ceil((start.getTime() - now.getTime()) / MINUTE_MS),
  );
  return {
    days: Math.floor(total / DAY_MINUTES),
    hours: Math.floor((total % DAY_MINUTES) / 60),
    minutes: total % 60,
  };
}
