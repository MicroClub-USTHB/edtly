"use client";

import { Info } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Banner } from "@/components/ui/banner";
import { StateBlock } from "@/components/ui/state-block";
import { googleEventUrl } from "@/lib/calendar/links";
import {
  EXAM_ROOMS_PDF,
  EXAM_RULES_PDF,
  EXAMS_PAGE,
} from "@/lib/exams/links";
import { examPhase, nextExam, sameSlot } from "@/lib/exams/schedule";
import type { ExamPlanning, ScheduledExam } from "@/lib/exams/types";
import { formatShortDate, parseIsoDate } from "@/lib/format";
import { useExamCountdown } from "@/lib/hooks/use-exam-countdown";
import { useNow } from "@/lib/stores/clock";
import { ExamLink } from "./exam-link";
import { ExamRow } from "./exam-row";
import { UndatedExamRow } from "./undated-exam-row";

type ExamsPanelProps = {
  planning: ExamPlanning | null;
  programme: string;
  pageUrl: string;
};

export function ExamsPanel({ planning, programme, pageUrl }: ExamsPanelProps) {
  const t = useTranslations("Exams");
  const timetable = useTranslations("Timetable");
  const event = useTranslations("Calendar.event");
  const locale = useLocale();
  const now = useNow();
  const countdown = useExamCountdown();
  const scheduled = planning?.scheduled ?? [];
  const undated = planning?.undated ?? [];
  const count = scheduled.length + undated.length;
  const next = now && nextExam(scheduled, now);
  const pdfUrl = planning?.source.url ?? EXAMS_PAGE;

  const calendarUrl = (exam: ScheduledExam) =>
    googleEventUrl(
      {
        summary: t("event", { module: exam.module }),
        location: `${exam.rooms.join(", ")}, USTHB`,
        description: [
          programme,
          "",
          event("page", { url: pageUrl }),
          event("pdf", { url: pdfUrl }),
        ].join("\n"),
        category: t("title"),
      },
      {
        date: parseIsoDate(exam.date),
        start: exam.start,
        end: exam.end,
        until: null,
      },
    );

  return (
    <div
      data-view-panel="exams"
      className="flex-1 flex-col gap-5 px-gutter pt-5 pb-6"
    >
      <div className="flex flex-col gap-0.5">
        {planning && (
          <span className="text-overline text-foreground-muted">
            {t("session", {
              semester: planning.semester,
              session: planning.session,
              year: planning.academicYear,
            })}
          </span>
        )}
        <h2 className="text-screen">{t("title")}</h2>
        <p className="text-note text-foreground-secondary">
          {[programme, count > 0 && t("count", { count })]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </div>

      {planning?.partial && (
        <Banner
          tone="warning"
          icon={
            <Info
              size={15}
              strokeWidth={1.75}
              aria-hidden="true"
              className="shrink-0"
            />
          }
        >
          {t("partial")}
        </Banner>
      )}

      {count === 0 && (
        <StateBlock
          title={t("emptyTitle")}
          description={t("emptyBody", { programme })}
        />
      )}

      {scheduled.length > 0 && (
        <ol className="flex flex-col gap-3">
          {scheduled.map((exam) => (
            <ExamRow
              key={`${exam.date}-${exam.start}-${exam.module}`}
              exam={exam}
              phase={now ? examPhase(exam, now) : "upcoming"}
              highlighted={next ? sameSlot(exam, next) : false}
              countdown={now ? countdown(exam, now) : ""}
              calendarUrl={calendarUrl(exam)}
            />
          ))}
        </ol>
      )}

      {undated.length > 0 && (
        <section className="flex flex-col gap-3">
          <h3 className="text-overline text-foreground-muted">
            {t("undated")}
          </h3>
          <ul className="flex flex-col gap-2.5">
            {undated.map((exam) => (
              <UndatedExamRow key={exam.module} exam={exam} />
            ))}
          </ul>
        </section>
      )}

      <div className="flex flex-wrap items-center gap-x-5 text-meta text-foreground-muted">
        <ExamLink href={pdfUrl}>{t("officialPdf")}</ExamLink>
        <ExamLink href={EXAM_RULES_PDF}>{t("rules")}</ExamLink>
        <ExamLink href={EXAM_ROOMS_PDF}>{t("roomsMap")}</ExamLink>
        {planning && (
          <span>
            {timetable("updatedOn", {
              date: formatShortDate(
                parseIsoDate(planning.source.updatedAt),
                locale,
              ),
            })}
          </span>
        )}
      </div>
    </div>
  );
}
