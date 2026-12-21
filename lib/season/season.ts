import { academicCalendar, type Semester } from "@/lib/calendar/academic";
import type { ExamPlanning } from "@/lib/exams/types";

export type SeasonPhase = "classes" | "break" | "exams" | "after";
export type SeasonNext = "semester" | "retakes" | "none";

export type Season = {
  term: string;
  classesEnd: string;
  breakEnd: string | null;
  firstExam: string | null;
  lastExam: string;
  hasExams: boolean;
  timetableOver: boolean;
  postponed: boolean;
  next: SeasonNext;
};

type SeasonProgramme = {
  academicYear: string;
  semester: Semester;
  level: string;
};

const RETAKES_AFTER_FIRST_SEMESTER = ["m2"];

function nextStep(level: string, session: 1 | 2): SeasonNext {
  if (!RETAKES_AFTER_FIRST_SEMESTER.includes(level)) return "semester";
  return session === 1 ? "retakes" : "none";
}

export function seasonOf(
  { academicYear, semester, level }: SeasonProgramme,
  planning: ExamPlanning | null,
): Season | null {
  const calendar = academicCalendar(academicYear);
  const examSemester = planning?.semester ?? semester;
  const classesEnd = calendar?.classesEnd[examSemester];
  if (!calendar || !classesEnd) return null;

  const scheduled = planning?.scheduled ?? [];
  const hasExams = scheduled.length > 0;
  const timetableOver = semester === examSemester;
  if (!timetableOver && !hasExams) return null;

  const complete = hasExams && !planning?.partial;
  const sessionEnd = calendar.examsEnd[examSemester] ?? classesEnd;

  return {
    term: `${academicYear}-${semester}`,
    classesEnd,
    breakEnd:
      calendar.holidays.find(({ start }) => start === classesEnd)?.end ?? null,
    firstExam: complete ? scheduled[0].date : null,
    lastExam: complete ? scheduled[scheduled.length - 1].date : sessionEnd,
    hasExams,
    timetableOver,
    postponed:
      planning?.undated.some(({ status }) => status === "postponed") ?? false,
    next: nextStep(level, planning?.session ?? 1),
  };
}

export function seasonPhase(season: Season | null, today: string): SeasonPhase {
  if (!season || today <= season.classesEnd) return "classes";
  if (season.breakEnd && today <= season.breakEnd) return "break";
  if (today <= season.lastExam) return "exams";
  return season.timetableOver ? "after" : "classes";
}
