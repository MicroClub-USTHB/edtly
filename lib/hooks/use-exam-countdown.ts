import { useTranslations } from "next-intl";
import { examPhase, timeUntil } from "@/lib/exams/schedule";
import type { ScheduledExam } from "@/lib/exams/types";
import { useDuration } from "./use-duration";

export function useExamCountdown() {
  const t = useTranslations("Exams");
  const duration = useDuration();

  return (exam: ScheduledExam, now: Date) => {
    const phase = examPhase(exam, now);
    if (phase !== "upcoming") return t(phase);
    const { days, hours, minutes } = timeUntil(exam, now);
    return days > 0
      ? t("inDays", { days, hours })
      : t("in", { duration: duration(hours * 60 + minutes) });
  };
}
