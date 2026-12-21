import { describe, expect, test } from "bun:test";
import { weeksOff } from "@/lib/calendar/academic";
import { termEnd } from "@/lib/calendar/term";
import type { ExamPlanning } from "@/lib/exams/types";
import {
  seasonOf,
  seasonPhase,
  type Season,
  type SeasonPhase,
} from "@/lib/season/season";
import { seasonScript } from "@/lib/season/season-script";

const planning = (
  dates: string[],
  session: 1 | 2 = 1,
): ExamPlanning => ({
  system: "lmd",
  level: "l2",
  speciality: "isil",
  academicYear: "2026/2027",
  semester: 1,
  session,
  source: { title: "", url: "https://finfo.usthb.dz/", updatedAt: "2026-12-17" },
  scheduled: dates.map((date) => ({
    status: "scheduled",
    date,
    start: "10:15",
    end: "11:45",
    module: date,
    rooms: ["A"],
  })),
  undated: [],
});

const programme = (level = "l2", semester: 1 | 2 = 1) => ({
  academicYear: "2026/2027",
  semester,
  level,
});

const exams = planning(["2027-01-05", "2027-01-21"]);

function runScript(
  season: Season,
  today: string,
  dataset: Record<string, string> = { view: "day" },
  saved: string | null = null,
) {
  const [year, month, day] = today.split("-").map(Number);
  class FakeDate extends Date {
    constructor() {
      super(year, month - 1, day, 12);
    }
  }
  new Function("document", "Date", "localStorage", seasonScript(season))(
    { documentElement: { dataset } },
    FakeDate,
    { getItem: () => saved },
  );
  return dataset;
}

describe("academic calendar", () => {
  test("semester 1 classes stop before the winter holidays", () => {
    expect(termEnd("2026/2027", 1)).toBe("2026-12-17");
  });

  test("lists the full weeks without classes", () => {
    expect(weeksOff("2026/2027")).toEqual([
      "2026-12-19",
      "2026-12-26",
      "2027-03-20",
      "2027-03-27",
    ]);
    expect(weeksOff("2030/2031")).toEqual([]);
  });
});

describe("season", () => {
  const season = seasonOf(programme(), exams);

  test("goes from classes to holidays, exams and the wait for semester 2", () => {
    const phases: [string, SeasonPhase][] = [
      ["2026-12-17", "classes"],
      ["2026-12-18", "break"],
      ["2027-01-02", "break"],
      ["2027-01-03", "exams"],
      ["2027-01-21", "exams"],
      ["2027-01-22", "after"],
      ["2027-03-01", "after"],
    ];
    for (const [day, phase] of phases) {
      expect([day, seasonPhase(season, day)]).toEqual([day, phase]);
    }
  });

  test("returns to classes after the exams once semester 2 is published", () => {
    const published = seasonOf(programme("l2", 2), exams);
    expect(seasonPhase(published, "2027-01-20")).toBe("exams");
    expect(seasonPhase(published, "2027-01-22")).toBe("classes");
    expect(seasonOf(programme("l2", 2), null)).toBeNull();
  });

  test("M2 waits for retakes, the other levels for semester 2", () => {
    expect(seasonOf(programme("l3"), exams)?.next).toBe("semester");
    expect(seasonOf(programme("m2"), exams)?.next).toBe("retakes");
    expect(
      seasonOf(programme("m2"), planning(["2027-02-08"], 2))?.next,
    ).toBe("none");
  });

  test("an M2 retake planning reopens the exam season", () => {
    const retakes = seasonOf(programme("m2"), planning(["2027-02-08"], 2));
    expect(seasonPhase(retakes, "2027-02-01")).toBe("exams");
    expect(seasonPhase(retakes, "2027-02-09")).toBe("after");
  });

  test("a section without exams follows the faculty session", () => {
    const empty = seasonOf(programme(), planning([]));
    expect(empty?.hasExams).toBe(false);
    expect(seasonPhase(empty, "2027-01-10")).toBe("exams");
  });

  test("a partial planning does not claim to know the first or last exam", () => {
    const partial = seasonOf(programme("l1"), {
      ...planning(["2027-01-11"]),
      partial: true,
    });
    expect(partial?.firstExam).toBeNull();
    expect(seasonPhase(partial, "2027-01-12")).toBe("exams");
    expect(seasonPhase(partial, "2027-01-22")).toBe("after");
  });

  test("a postponed exam is never reported as finished", () => {
    const undated = [{ status: "postponed", module: "ISE" }] as const;
    expect(
      seasonOf(programme(), { ...exams, undated: [...undated] })?.postponed,
    ).toBe(true);
    expect(season?.postponed).toBe(false);
  });

  test("an unknown academic year changes nothing", () => {
    expect(
      seasonOf({ ...programme(), academicYear: "2030/2031" }, exams),
    ).toBeNull();
    expect(seasonPhase(null, "2027-01-10")).toBe("classes");
  });

  test("the inline script agrees with the season rules", () => {
    for (const level of ["l2", "m2"]) {
      for (const semester of [1, 2] as const) {
        const current = seasonOf(programme(level, semester), exams);
        if (!current) throw new Error("missing season");
        for (const day of [
          "2026-12-17",
          "2026-12-21",
          "2027-01-02",
          "2027-01-03",
          "2027-01-21",
          "2027-01-22",
        ]) {
          const phase = seasonPhase(current, day);
          const dataset = runScript(current, day);
          expect([day, dataset.season]).toEqual([day, phase]);
          expect(dataset.view).toBe(phase === "classes" ? "day" : "exams");
        }
      }
    }
  });

  test("the old timetable stays visible only for the semester it was asked for", () => {
    if (!season) throw new Error("missing season");
    const asked = runScript(season, "2027-01-05", {}, season.term);
    const older = runScript(season, "2027-01-05", {}, "2025/2026-1");
    expect("archive" in asked).toBe(true);
    expect("archive" in older).toBe(false);
  });

  test("the inline script keeps a tab the student chose", () => {
    if (!season) throw new Error("missing season");
    const pinned = runScript(season, "2027-01-05", {
      view: "week",
      viewPinned: "",
    });
    expect(pinned.view).toBe("week");
  });
});
