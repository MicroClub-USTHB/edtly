import { examPhase, nextExam, sameSlot } from "@/lib/exams/schedule";
import type { ScheduledExam } from "@/lib/exams/types";
import { useExamCountdown } from "@/lib/hooks/use-exam-countdown";
import { useNow } from "@/lib/stores/clock";
import { ExamCard } from "./exam-card";
import { ExamRow } from "./exam-row";

type ExamListProps = {
  scheduled: ScheduledExam[];
  calendarUrl: (exam: ScheduledExam) => string;
  onMap: (rooms: string[]) => void;
};

export function ExamList({ scheduled, calendarUrl, onMap }: ExamListProps) {
  const now = useNow();
  const countdown = useExamCountdown();
  const next = now && nextExam(scheduled, now);

  return (
    <ol className="flex flex-col gap-3">
      {scheduled.map((exam) => {
        const phase = now ? examPhase(exam, now) : "upcoming";
        return (
          <ExamRow
            key={`${exam.date}-${exam.start}-${exam.module}`}
            date={exam.date}
            past={phase === "past"}
          >
            <ExamCard
              exam={exam}
              phase={phase}
              highlighted={next ? sameSlot(exam, next) : false}
              countdown={now ? countdown(exam, now) : ""}
              calendarUrl={calendarUrl(exam)}
              onMap={onMap}
            />
          </ExamRow>
        );
      })}
    </ol>
  );
}
