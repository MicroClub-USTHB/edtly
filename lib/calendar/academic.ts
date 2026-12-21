import { shiftIso, weekOfIso } from "./weeks";

export type Semester = 1 | 2;

export type Holiday = {
  name: "winter" | "spring";
  start: string;
  end: string;
};

type AcademicCalendar = {
  classesEnd: Partial<Record<Semester, string>>;
  examsEnd: Partial<Record<Semester, string>>;
  holidays: readonly Holiday[];
};

const CALENDARS: Record<string, AcademicCalendar> = {
  "2026/2027": {
    classesEnd: { 1: "2026-12-17" },
    examsEnd: { 1: "2027-01-21" },
    holidays: [
      { name: "winter", start: "2026-12-17", end: "2027-01-02" },
      { name: "spring", start: "2027-03-18", end: "2027-04-03" },
    ],
  },
};

export const academicCalendar = (academicYear: string) =>
  CALENDARS[academicYear] ?? null;

export function weeksOff(academicYear: string) {
  return (academicCalendar(academicYear)?.holidays ?? []).flatMap(
    ({ start, end }) => {
      const weeks: string[] = [];
      let week = weekOfIso(shiftIso(start, 1));
      while (shiftIso(week, 5) < end) {
        if (week > start) weeks.push(week);
        week = shiftIso(week, 7);
      }
      return weeks;
    },
  );
}
