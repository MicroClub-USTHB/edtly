import { CalendarPlus, Clock } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ExamPhase } from "@/lib/exams/schedule";
import type { ScheduledExam } from "@/lib/exams/types";
import { cn } from "@/lib/utils";
import { ExamLocation } from "./exam-location";
import { ExamRooms } from "./exam-rooms";

type ExamCardProps = {
  exam: ScheduledExam;
  phase: ExamPhase;
  highlighted: boolean;
  countdown: string;
  calendarUrl: string;
  onMap: (rooms: string[]) => void;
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

const TYPICAL_WAIT = { days: 20, hours: 22 };

export function ExamCard({
  exam,
  phase,
  highlighted,
  countdown,
  calendarUrl,
  onMap,
}: ExamCardProps) {
  const t = useTranslations("Exams");
  const past = phase === "past";
  const tone = TONES[highlighted ? "next" : past ? "past" : "upcoming"];

  return (
    <div
      className={cn(
        "flex min-w-0 flex-1 flex-col gap-2.5 rounded-session p-4",
        tone.card,
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
        <h3 className="min-w-min flex-1 basis-0 text-heading font-semibold">
          {exam.module}
        </h3>
        <span
          aria-hidden={!countdown}
          className={cn(
            "flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-meta font-medium",
            highlighted ? "bg-primary text-primary-foreground" : tone.chip,
            !countdown && "invisible",
          )}
        >
          {phase === "now" && (
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-current"
            />
          )}
          {countdown || t("inDays", TYPICAL_WAIT)}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-lg leading-6 font-semibold">
          <Clock
            size={17}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0 opacity-75"
          />
          {exam.start} – {exam.end}
        </p>

        {phase === "upcoming" && (
          <a
            href={calendarUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={t("addLabel", { module: exam.module })}
            className="-my-2.5 -mr-2.5 flex size-11 shrink-0 items-center justify-center rounded-full transition-colors duration-120 ease-out hover:bg-glass active:bg-muted motion-reduce:transition-none"
          >
            <CalendarPlus size={20} strokeWidth={1.6} aria-hidden="true" />
          </a>
        )}
      </div>

      <ExamRooms rooms={exam.rooms} className={tone.chip} />
      <ExamLocation rooms={exam.rooms} quiet={past} onOpen={onMap} />
    </div>
  );
}
