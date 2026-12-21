"use client";

import { ChevronRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { nextExam } from "@/lib/exams/schedule";
import type { ExamPlanning } from "@/lib/exams/types";
import { formatDayTitle, parseIsoDate } from "@/lib/format";
import { useExamCountdown } from "@/lib/hooks/use-exam-countdown";
import { useNow } from "@/lib/stores/clock";
import { setView } from "@/lib/stores/view-store";

export function ExamNotice({ planning }: { planning: ExamPlanning | null }) {
  const t = useTranslations("Exams");
  const locale = useLocale();
  const now = useNow();
  const countdown = useExamCountdown();
  const next = now && planning && nextExam(planning.scheduled, now);
  if (!next) return null;

  return (
    <div data-view-panel="day" className="px-gutter pb-4">
      <button
        type="button"
        onClick={() => {
          setView("exams");
          window.scrollTo({ top: 0 });
        }}
        className="flex min-w-0 flex-1 items-center gap-3 rounded-banner bg-glass px-4 py-3 text-left ring-1 ring-hairline ring-inset transition-colors duration-120 ease-out hover:bg-muted active:bg-muted-hover motion-reduce:transition-none"
      >
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-overline text-link">
            {t("next")} · {countdown(next, now)}
          </span>
          <span className="font-heading text-label font-medium wrap-anywhere">
            {next.module}
          </span>
          <span className="text-meta text-foreground-secondary">
            {formatDayTitle(parseIsoDate(next.date), locale)} · {next.start}
          </span>
        </span>
        <ChevronRight
          size={16}
          strokeWidth={1.6}
          aria-hidden="true"
          className="shrink-0 text-foreground-muted"
        />
      </button>
    </div>
  );
}
