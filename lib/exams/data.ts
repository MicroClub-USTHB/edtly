import { readFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import type { SectionRef } from "@/lib/timetable/paths";
import { splitExams } from "./schedule";
import { examFileSchema } from "./schema";
import type { ExamPlanning } from "./types";

const EXAMS_DIR = path.join(process.cwd(), "data", "exams");

export async function getExamPlanning({
  system,
  level,
  speciality,
  section,
}: SectionRef): Promise<ExamPlanning | null> {
  "use cache";
  cacheLife("max");

  let raw: unknown;
  try {
    raw = JSON.parse(
      await readFile(
        path.join(EXAMS_DIR, system, level, `${speciality}.json`),
        "utf8",
      ),
    );
  } catch {
    return null;
  }

  const result = examFileSchema.safeParse(raw);
  if (!result.success) {
    console.warn(
      `[edtly] data/exams/${system}/${level}/${speciality}.json is invalid and was ignored`,
      result.error.issues,
    );
    return null;
  }

  const { sections, ...info } = result.data;
  const exams = sections.find(({ id }) => id === section)?.exams ?? [];
  return { ...info, ...splitExams(exams) };
}
