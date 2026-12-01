"use client";

import { useLocale, useTranslations } from "next-intl";
import type { SheetAnchor } from "@/components/ui/sheet";
import { sentenceDay } from "@/lib/format";
import { useDuration } from "@/lib/hooks/use-duration";
import { useSessionLabels } from "@/lib/hooks/use-session-labels";
import { sessionKey, type DayStatus } from "@/lib/timetable/schedule";
import { DAYS, type Session } from "@/lib/timetable/types";
import { Glow } from "@/components/brand/glow";
import { cn } from "@/lib/utils";
import { NowRow } from "./now-row";

type NowNextProps = {
  status: DayStatus;
  todayIndex: number;
  group: string | null;
  layout?: "stack" | "row";
  className?: string;
  onOpen: (
    dayIndex: number,
    session: Session,
    anchor: SheetAnchor,
    focus: string,
  ) => void;
};

export function NowNext({
  status,
  todayIndex,
  group,
  layout = "stack",
  className,
  onOpen,
}: NowNextProps) {
  const t = useTranslations("Now");
  const days = useTranslations("Days.long");
  const duration = useDuration();
  const labels = useSessionLabels();
  const locale = useLocale();

  const open =
    (session: Session, dayIndex = todayIndex) =>
    (anchor: DOMRect) =>
      onOpen(dayIndex, session, anchor, sessionKey(session));

  const rows = (() => {
    if (status.kind === "now") {
      const [first] = status.current;
      return [
        <NowRow
          key="now"
          live
          label={`${t("now")} · ${t("until", { time: status.endsAt })}`}
          aside={t("remaining", { duration: duration(status.remaining) })}
          title={status.current.map(({ module }) => module).join(" + ")}
          meta={labels.meta(first, group)}
          progress={status.progress}
          onOpen={open(first)}
        />,
        status.next ? (
          <NowRow
            key="next"
            label={`${t("next")} · ${status.next.start}`}
            aside={t("in", { duration: duration(status.nextIn) })}
            title={status.next.module}
            meta={labels.meta(status.next, group)}
            onOpen={open(status.next)}
          />
        ) : (
          <NowRow key="last" label={t("next")} title={t("last")} />
        ),
      ];
    }

    if (status.kind === "free") {
      return [
        <NowRow
          key="free"
          label={
            status.started
              ? t("freeUntil", { time: status.next.start })
              : `${t("first")} · ${status.next.start}`
          }
          aside={t("in", { duration: duration(status.nextIn) })}
          title={status.next.module}
          meta={labels.meta(status.next, group)}
          onOpen={open(status.next)}
        />,
      ];
    }

    const next = status.next;
    return [
      <NowRow
        key="done"
        label={t("done")}
        title={
          next
            ? t("doneNext", {
                day: sentenceDay(days(DAYS[next.dayIndex]), locale),
                time: next.session.start,
                module: next.session.module,
              })
            : t("doneNone")
        }
        onOpen={next ? open(next.session, next.dayIndex) : undefined}
      />,
    ];
  })();

  return (
    <section
      aria-label={t("region")}
      className={cn(
        "glass relative flex flex-col divide-y divide-hairline overflow-hidden rounded-banner bg-[linear-gradient(100deg,var(--now-wash),transparent_60%)]",
        layout === "row" && "lg:flex-row lg:divide-x lg:divide-y-0 lg:pr-24",
        className,
      )}
    >
      {rows}
      {layout === "row" && (
        <Glow className="pointer-events-none absolute top-1/2 right-5 hidden w-16 -translate-y-1/2 lg:block" />
      )}
    </section>
  );
}
