"use client";

import type { ReactNode } from "react";
import { isoDate } from "@/lib/dates";
import { seasonPhase, type Season } from "@/lib/season/season";
import { useArchive } from "@/lib/stores/archive-store";
import { useNow } from "@/lib/stores/clock";

type WhileClassesProps = {
  season: Season | null;
  children: ReactNode;
};

export function WhileClasses({ season, children }: WhileClassesProps) {
  const now = useNow();
  const shown = useArchive();
  const replaceable = season?.timetableOver ?? false;
  const over = now !== null && seasonPhase(season, isoDate(now)) !== "classes";
  if (replaceable && over && !shown) return null;

  return (
    <div data-classes-only={replaceable ? "" : undefined} className="contents">
      {children}
    </div>
  );
}
