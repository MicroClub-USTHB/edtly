import { describe, expect, test } from "bun:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import {
  examPhase,
  nextExam,
  splitExams,
  timeUntil,
} from "@/lib/exams/schedule";
import { examFileSchema } from "@/lib/exams/schema";
import type { ExamFile, ScheduledExam } from "@/lib/exams/types";
import { LEVELS, SYSTEMS, type Programme } from "@/lib/timetable/types";

const DATA_DIR = path.join(import.meta.dir, "..", "data");

const programmes = SYSTEMS.flatMap((system) =>
  LEVELS[system].flatMap((level) =>
    readdirSync(path.join(DATA_DIR, system, level)).map((file) => ({
      system,
      level,
      file,
    })),
  ),
);

const readJson = (...parts: string[]) =>
  JSON.parse(readFileSync(path.join(DATA_DIR, ...parts), "utf8"));

const exam = (date: string, start: string, end: string): ScheduledExam => ({
  status: "scheduled",
  date,
  start,
  end,
  module: `${date} ${start}`,
  rooms: ["A"],
});

describe("exam data", () => {
  test.each(programmes)(
    "exams/$system/$level/$file is valid",
    ({ system, level, file }) => {
      expect(existsSync(path.join(DATA_DIR, "exams", system, level, file))).toBe(
        true,
      );
      const raw = readJson("exams", system, level, file) as ExamFile;
      const programme = readJson(system, level, file) as Programme;
      const result = examFileSchema.safeParse(raw);

      expect(result.success ? [] : result.error.issues).toEqual([]);
      expect([raw.system, raw.level, `${raw.speciality}.json`]).toEqual([
        system,
        level,
        file,
      ]);
      expect(raw.source.url).toStartWith("https://finfo.usthb.dz/");

      const known = programme.sections.map(({ id }) => id);
      const ids = raw.sections.map(({ id }) => id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(ids.filter((id) => !known.includes(id))).toEqual([]);

      for (const section of raw.sections) {
        const modules = section.exams.map(({ module }) => module);
        expect(new Set(modules).size).toBe(modules.length);
        for (const { date } of splitExams(section.exams).scheduled) {
          expect(date >= "2027-01-04" && date <= "2027-01-21").toBe(true);
          expect(new Date(`${date}T12:00:00Z`).getUTCDay()).not.toBe(5);
        }
      }
    },
  );

  test("L2 ISIL section A matches the official document", () => {
    const { sections } = readJson("exams", "lmd", "l2", "isil.json") as ExamFile;
    const exams = sections.find(({ id }) => id === "a")?.exams;

    expect(exams).toHaveLength(8);
    expect(exams).toContainEqual({
      status: "scheduled",
      date: "2027-01-21",
      start: "10:15",
      end: "11:45",
      module: "POO",
      rooms: ["149T", "155T", "113D", "117D", "135D"],
    });
  });

  test("postponed and online exams carry no date", () => {
    const ing1 = readJson("exams", "ing", "ing1", "informatique.json") as ExamFile;
    const sigl = readJson("exams", "lmd", "l1", "sigl.json") as ExamFile;

    expect(
      splitExams(ing1.sections.find(({ id }) => id === "c")?.exams ?? [])
        .undated,
    ).toEqual([{ status: "postponed", module: "ISE" }]);
    expect(splitExams(sigl.sections[0].exams).undated).toEqual([
      { status: "online", module: "History" },
      { status: "online", module: "TIC" },
    ]);
  });
});

describe("exam schedule", () => {
  const first = exam("2027-01-04", "08:30", "10:00");
  const second = exam("2027-01-06", "08:30", "10:00");

  test("sorts scheduled exams by date and time", () => {
    const late = exam("2027-01-04", "13:45", "15:15");
    expect(splitExams([second, late, first]).scheduled).toEqual([
      first,
      late,
      second,
    ]);
  });

  test("tells past, current and upcoming exams apart", () => {
    expect(examPhase(first, new Date(2027, 0, 4, 8, 29))).toBe("upcoming");
    expect(examPhase(first, new Date(2027, 0, 4, 8, 30))).toBe("now");
    expect(examPhase(first, new Date(2027, 0, 4, 10, 0))).toBe("past");
    expect(examPhase(second, new Date(2027, 0, 4, 23, 0))).toBe("upcoming");
    expect(examPhase(first, new Date(2027, 0, 5, 7, 0))).toBe("past");
  });

  test("finds the next exam, including the one in progress", () => {
    const exams = [first, second];
    expect(nextExam(exams, new Date(2027, 0, 4, 9, 0))).toBe(first);
    expect(nextExam(exams, new Date(2027, 0, 4, 12, 0))).toBe(second);
    expect(nextExam(exams, new Date(2027, 0, 7))).toBeNull();
  });

  test("counts calendar days whatever the time of day", () => {
    const compil = exam("2027-01-05", "10:15", "11:45");
    const daysLeft = (now: Date) => timeUntil(compil, now).days;

    expect(daysLeft(new Date(2026, 11, 22, 0, 0))).toBe(14);
    expect(daysLeft(new Date(2026, 11, 22, 10, 47))).toBe(14);
    expect(daysLeft(new Date(2026, 11, 22, 23, 59))).toBe(14);
    expect(daysLeft(new Date(2027, 0, 3, 11, 0))).toBe(2);
    expect(daysLeft(new Date(2027, 0, 4, 11, 0))).toBe(1);
  });

  test("counts the minutes left on the day of the exam", () => {
    expect(timeUntil(first, new Date(2027, 0, 4, 6, 15))).toEqual({
      days: 0,
      minutes: 135,
    });
    expect(timeUntil(first, new Date(2027, 0, 4, 8, 29, 40))).toEqual({
      days: 0,
      minutes: 1,
    });
  });
});
