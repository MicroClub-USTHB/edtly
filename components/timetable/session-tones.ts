import type { SessionType } from "@/lib/timetable/types";

export const SESSION_TONES: Record<SessionType, string> = {
  cours: "bg-lecture text-lecture-foreground",
  td: "bg-td text-td-foreground",
  tp: "bg-tp text-tp-foreground",
};

export const SESSION_SWATCHES: Record<SessionType, string> = {
  cours: "bg-lecture",
  td: "bg-td",
  tp: "bg-tp",
};
