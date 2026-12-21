"use client";

import { Info, Map } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { SeasonNote } from "@/components/season/season-note";
import { ExternalLink } from "@/components/shared/external-link";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { StateBlock } from "@/components/ui/state-block";
import { googleEventUrl } from "@/lib/calendar/links";
import { EXAM_RULES_PDF, EXAMS_PAGE } from "@/lib/exams/links";
import type { ExamPlanning, ScheduledExam } from "@/lib/exams/types";
import { formatShortDate, parseIsoDate } from "@/lib/format";
import type { Season } from "@/lib/season/season";
import { ExamList } from "./exam-list";
import { UndatedExamRow } from "./undated-exam-row";

type ExamsPanelProps = {
  planning: ExamPlanning | null;
  season: Season | null;
  programme: string;
  pageUrl: string;
  onMap: (rooms: string[]) => void;
};

export function ExamsPanel({
  planning,
  season,
  programme,
  pageUrl,
  onMap,
}: ExamsPanelProps) {
  const t = useTranslations("Exams");
  const timetable = useTranslations("Timetable");
  const campus = useTranslations("Campus");
  const event = useTranslations("Calendar.event");
  const locale = useLocale();
  const scheduled = planning?.scheduled ?? [];
  const undated = planning?.undated ?? [];
  const count = scheduled.length + undated.length;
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
      <div className="flex items-end justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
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
        <Button
          variant="soft"
          size="sm"
          aria-haspopup="dialog"
          aria-label={campus("title")}
          onClick={() => onMap([])}
        >
          <Map size={16} strokeWidth={1.75} aria-hidden="true" />
          {campus("short")}
        </Button>
      </div>

      <SeasonNote season={season} />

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
        <ExamList
          scheduled={scheduled}
          calendarUrl={calendarUrl}
          onMap={onMap}
        />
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
        <ExternalLink href={pdfUrl}>{t("officialPdf")}</ExternalLink>
        <ExternalLink href={EXAM_RULES_PDF}>{t("rules")}</ExternalLink>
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
