import type { ProgrammeSource, SystemId } from "@/lib/timetable/types";

export type ScheduledExam = {
  status: "scheduled";
  date: string;
  start: string;
  end: string;
  module: string;
  rooms: string[];
};

export type UndatedExam = {
  status: "online" | "postponed";
  module: string;
};

export type Exam = ScheduledExam | UndatedExam;

export type ExamSection = { id: string; exams: Exam[] };

export type ExamFile = {
  system: SystemId;
  level: string;
  speciality: string;
  academicYear: string;
  semester: 1 | 2;
  session: 1 | 2;
  partial?: boolean;
  source: ProgrammeSource;
  sections: ExamSection[];
};

export type ExamPlanning = Omit<ExamFile, "sections"> & {
  scheduled: ScheduledExam[];
  undated: UndatedExam[];
};
