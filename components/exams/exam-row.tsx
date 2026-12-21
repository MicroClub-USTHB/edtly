import { useLocale } from "next-intl";
import type { ReactNode } from "react";
import {
  formatDayTitle,
  formatMonth,
  formatWeekday,
  parseIsoDate,
} from "@/lib/format";
import { cn } from "@/lib/utils";

type ExamRowProps = {
  date: string;
  past: boolean;
  children: ReactNode;
};

export function ExamRow({ date, past, children }: ExamRowProps) {
  const locale = useLocale();
  const day = parseIsoDate(date);

  return (
    <li className="flex gap-3">
      <time
        dateTime={date}
        className={cn(
          "flex w-12 shrink-0 flex-col items-center pt-3.5 text-center text-note",
          past ? "text-foreground-muted" : "text-foreground-secondary",
        )}
      >
        <span className="sr-only">{formatDayTitle(day, locale)}</span>
        <span aria-hidden="true">{formatWeekday(day, locale)}</span>
        <span
          aria-hidden="true"
          className={cn(
            "font-heading text-title font-semibold",
            !past && "text-foreground",
          )}
        >
          {day.getDate()}
        </span>
        <span aria-hidden="true">{formatMonth(day, locale)}</span>
      </time>

      {children}
    </li>
  );
}
