"use client";

import { useTranslations } from "next-intl";
import { useDragState } from "@/components/overrides/timetable-dnd";
import type { SheetAnchor } from "@/components/ui/sheet";
import { minutesNow, minutesOf } from "@/lib/dates";
import type { Week } from "@/lib/hooks/use-week";
import {
  busyDays,
  daySpan,
  gridSlots,
  weekRows,
  type Conflicts,
  type Matcher,
  type Slot,
} from "@/lib/timetable/schedule";
import { DAYS, type Session } from "@/lib/timetable/types";
import { cn } from "@/lib/utils";
import { DesktopCell } from "./desktop-cell";

type DesktopWeekProps = {
  sessions: Session[];
  group: string | null;
  mine: Matcher;
  week: Week;
  days: number[];
  conflicts: Conflicts;
  changed: ReadonlySet<string>;
  editable: Matcher;
  onOpen: (
    dayIndex: number,
    slot: Slot,
    anchor: SheetAnchor,
    focus: string,
  ) => void;
};

export function DesktopWeek({
  sessions,
  group,
  mine,
  week,
  days,
  conflicts,
  changed,
  editable,
  onOpen,
}: DesktopWeekProps) {
  const t = useTranslations("Timetable");
  const names = useTranslations("Days.long");
  const short = useTranslations("Days.short");
  const dragging = useDragState().source !== null;
  const rows = weekRows(sessions, mine, gridSlots(sessions, dragging));
  const spans = DAYS.map((day) => daySpan(sessions, day, mine));
  const minutes = week.now && week.today !== null ? minutesNow(week.now) : null;
  const busy = busyDays(sessions);
  const wide = (index: number) => dragging || busy.has(index);
  const grid = {
    gridTemplateColumns: [
      "3.5rem",
      ...days.map((index) =>
        wide(index) ? "minmax(9rem, 1fr)" : "2.75rem",
      ),
    ].join(" "),
    gridTemplateRows: `auto repeat(${rows.length}, minmax(4.5rem, 1fr))`,
  };

  return (
    <div className="-mx-1 flex min-h-0 flex-1 flex-col overflow-auto px-1 scrollbar-subtle">
      <div className="grid min-h-full flex-1 gap-2" style={grid}>
        <span style={{ gridRow: 1, gridColumn: 1 }} />
        {days.map((index, column) => {
          const today = week.today === index;
          const date = week.dates?.[index].getDate();
          return (
            <div
              key={DAYS[index]}
              data-today-mark={index}
              style={{ gridRow: 1, gridColumn: column + 2 }}
              className={cn(
                "flex h-9 items-center justify-center gap-1.5 rounded-cell px-2 text-note font-medium",
                today
                  ? "bg-primary font-semibold text-primary-foreground"
                  : "text-foreground-secondary",
              )}
            >
              {date && (
                <span className="sr-only">{`${names(DAYS[index])} ${date}`}</span>
              )}
              <span aria-hidden={date ? true : undefined}>
                {wide(index) ? names(DAYS[index]) : short(DAYS[index])}
              </span>
              {wide(index) && (
                <span aria-hidden="true" className="tabular-nums">
                  {date}
                </span>
              )}
            </div>
          );
        })}

        {days.map((index, column) =>
          wide(index) ? null : (
            <div
              key={`free-${DAYS[index]}`}
              style={{ gridRow: `2 / span ${rows.length}`, gridColumn: column + 2 }}
              className="grid place-items-center rounded-cell bg-[repeating-linear-gradient(135deg,transparent_0_0.5rem,var(--glass)_0.5rem_1rem)] ring-1 ring-hairline ring-inset"
            >
              <span className="rotate-180 font-mono text-overline text-foreground-muted uppercase [writing-mode:vertical-rl]">
                {t("freeShort")}
              </span>
            </div>
          ),
        )}

        {rows.map((row, line) => {
          const running =
            minutes !== null &&
            minutesOf(row.start) <= minutes &&
            minutes < minutesOf(row.end);
          return [
            <span
              key={`time-${row.start}-${row.end}`}
              style={{ gridRow: line + 2, gridColumn: 1 }}
              className="flex flex-col gap-0.5 pt-1.5 font-mono tabular-nums"
            >
              <span className="text-note font-medium">{row.start}</span>
              <span className="text-meta text-foreground-muted">{row.end}</span>
            </span>,
            ...days.map((index, column) => {
              if (!wide(index)) return null;
              const cell = row.cells[index];
              const span = spans[index];
              return (
                <div
                  key={`${DAYS[index]}-${row.start}-${row.end}`}
                  style={{ gridRow: line + 2, gridColumn: column + 2 }}
                  className="flex min-w-0"
                >
                  <DesktopCell
                    day={DAYS[index]}
                    dayName={names(DAYS[index])}
                    cell={cell}
                    group={group}
                    current={running && week.today === index}
                    today={week.today === index}
                    free={
                      cell.mains.length === 0 &&
                      span !== null &&
                      row.start >= span.start &&
                      row.end <= span.end
                    }
                    conflicts={conflicts}
                    changed={changed}
                    editable={editable}
                    onOpen={(anchor, focus) =>
                      onOpen(index, row, anchor, focus)
                    }
                  />
                </div>
              );
            }),
          ];
        })}
      </div>
    </div>
  );
}
