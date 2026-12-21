import { useTranslations } from "next-intl";
import type { UndatedExam } from "@/lib/exams/types";

export function UndatedExamRow({ exam }: { exam: UndatedExam }) {
  const t = useTranslations("Exams");
  const postponed = exam.status === "postponed";

  return (
    <li className="flex flex-col gap-1.5 rounded-session bg-glass p-4 ring-1 ring-hairline ring-inset">
      <span className="flex items-start justify-between gap-2.5">
        <h4 className="min-w-0 font-heading text-heading font-semibold wrap-anywhere">
          {exam.module}
        </h4>
        <span
          className={
            postponed
              ? "shrink-0 rounded-full bg-warning-tint px-2.5 py-1 text-meta font-medium text-warning"
              : "shrink-0 rounded-full bg-lecture px-2.5 py-1 text-meta font-medium text-lecture-foreground"
          }
        >
          {t(exam.status)}
        </span>
      </span>
      <span className="text-sm text-foreground-secondary">
        {t(postponed ? "postponedHint" : "onlineHint")}
      </span>
    </li>
  );
}
