"use client";

import { CalendarPlus, Clock } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { ExamPhase } from "@/lib/exams/schedule";
import type { ScheduledExam } from "@/lib/exams/types";
import {
  formatDayTitle,
  formatMonth,
  formatWeekday,
  parseIsoDate,
} from "@/lib/format";
import { cn } from "@/lib/utils";
import { ExamRooms } from "./exam-rooms";

type ExamRowProps = {
  exam: ScheduledExam;
  phase: ExamPhase;
  highlighted: boolean;
  countdown: string;
  calendarUrl: string;
};

const TONES = {
  next: {
    card: "bg-tint text-tint-foreground",
    chip: "bg-tint-strong",
  },
  upcoming: {
    card: "bg-glass ring-1 ring-hairline ring-inset",
    chip: "bg-muted",
  },
  past: {
    card: "bg-muted text-foreground-muted",
    chip: "bg-background",
  },
} as const;

export function ExamRow({
  exam,
  phase,
  highlighted,
  countdown,
  calendarUrl,
}: ExamRowProps) {
  const t = useTranslations("Exams");
  const locale = useLocale();
  const date = parseIsoDate(exam.date);
  const past = phase === "past";
  const tone = TONES[highlighted ? "next" : past ? "past" : "upcoming"];

  return (
    <li className="flex gap-3">
      <time
        dateTime={exam.date}
        className={cn(
          "flex w-12 shrink-0 flex-col items-center pt-3.5 text-center text-note text-foreground-secondary",
          past && "text-foreground-muted",
        )}
      >
        <span className="sr-only">{formatDayTitle(date, locale)}</span>
        <span aria-hidden="true">{formatWeekday(date, locale)}</span>
        <span
          aria-hidden="true"
          className={cn(
            "font-heading text-title font-semibold",
            !past && "text-foreground",
          )}
        >
          {date.getDate()}
        </span>
        <span aria-hidden="true">{formatMonth(date, locale)}</span>
      </time>

      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col gap-2.5 rounded-session p-4",
          tone.card,
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 text-heading font-semibold wrap-anywhere">
            {exam.module}
          </h3>
          {countdown && (
            <span
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-meta font-medium",
                highlighted && "bg-primary text-primary-foreground",
                !highlighted && tone.chip,
              )}
            >
              {phase === "now" && (
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-current"
                />
              )}
              {countdown}
            </span>
          )}
        </div>

        <div className="flex items-end justify-between gap-2">
          <div className="flex min-w-0 flex-col gap-2">
            <p className="flex items-center gap-2 text-lg leading-6 font-semibold">
              <Clock
                size={17}
                strokeWidth={1.75}
                aria-hidden="true"
                className="shrink-0 opacity-75"
              />
              {exam.start} – {exam.end}
            </p>
            <ExamRooms rooms={exam.rooms} className={tone.chip} />
          </div>

          {phase === "upcoming" && (
            <a
              href={calendarUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={t("addLabel", { module: exam.module })}
              className="-mr-2 -mb-2 flex size-11 shrink-0 items-center justify-center rounded-full transition-colors duration-120 ease-out hover:bg-glass active:bg-muted motion-reduce:transition-none"
            >
              <CalendarPlus size={20} strokeWidth={1.6} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </li>
  );
}
