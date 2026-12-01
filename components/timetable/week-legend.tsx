"use client";

import { useTranslations } from "next-intl";
import { SESSION_TYPES } from "@/lib/timetable/types";
import { cn } from "@/lib/utils";
import { SESSION_SWATCHES } from "./session-tones";

export function WeekLegend({ className }: { className?: string }) {
  const types = useTranslations("SessionTypes");

  return (
    <ul
      className={cn(
        "flex flex-wrap items-center text-foreground-secondary",
        className,
      )}
    >
      {SESSION_TYPES.map((type) => (
        <li key={type} className="flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className={cn(
              "size-3 shrink-0 rounded-[4px] ring-1 ring-border ring-inset",
              SESSION_SWATCHES[type],
            )}
          />
          {types(type)}
        </li>
      ))}
    </ul>
  );
}
