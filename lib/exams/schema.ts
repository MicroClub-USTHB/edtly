import { z } from "zod";
import {
  academicYear,
  isoDate,
  semester,
  slug,
  source,
  time,
} from "@/lib/timetable/schema";
import { SYSTEMS } from "@/lib/timetable/types";
import type { ExamFile } from "./types";

const scheduledSchema = z
  .object({
    status: z.literal("scheduled"),
    date: isoDate,
    start: time,
    end: time,
    module: z.string().min(1),
    rooms: z.array(z.string().min(1)).min(1),
  })
  .refine((exam) => exam.start < exam.end, {
    message: "start must be before end",
  });

const undatedSchema = z.object({
  status: z.enum(["online", "postponed"]),
  module: z.string().min(1),
});

export const examFileSchema: z.ZodType<ExamFile> = z.object({
  system: z.enum(SYSTEMS),
  level: slug,
  speciality: slug,
  academicYear,
  semester,
  session: z.union([z.literal(1), z.literal(2)]),
  partial: z.boolean().optional(),
  source,
  sections: z.array(
    z.object({
      id: slug,
      exams: z.array(z.union([scheduledSchema, undatedSchema])),
    }),
  ),
});
