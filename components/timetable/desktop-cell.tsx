"use client";

import { useTranslations } from "next-intl";
import { ChangeNote } from "@/components/overrides/change-note";
import { DraggableButton } from "@/components/overrides/draggable-button";
import { DropZone } from "@/components/overrides/drop-zone";
import type { SheetAnchor } from "@/components/ui/sheet";
import { useSessionLabels } from "@/lib/hooks/use-session-labels";
import { isCancelled } from "@/lib/timetable/overrides";
import {
  otherGroupCount,
  sessionKey,
  type Conflicts,
  type Matcher,
  type SlotSessions,
} from "@/lib/timetable/schedule";
import type { Day } from "@/lib/timetable/types";
import { cn } from "@/lib/utils";
import { ConflictNote } from "./conflict-note";
import { SESSION_TONES } from "./session-tones";

type DesktopCellProps = {
  day: Day;
  dayName: string;
  cell: SlotSessions;
  group: string | null;
  current: boolean;
  today: boolean;
  free: boolean;
  conflicts: Conflicts;
  changed: ReadonlySet<string>;
  editable: Matcher;
  onOpen: (anchor: SheetAnchor, focus: string) => void;
};

export function DesktopCell({
  day,
  dayName,
  cell,
  group,
  current,
  today,
  free,
  conflicts,
  changed,
  editable,
  onOpen,
}: DesktopCellProps) {
  const t = useTranslations("Timetable");
  const labels = useSessionLabels();

  return (
    <DropZone
      id={`desktop:${day}:${cell.start}-${cell.end}`}
      target={{
        kind: "slot",
        day,
        slot: { start: cell.start, end: cell.end },
        label: `${dayName} ${cell.start}`,
      }}
      shape="cell"
      className="flex min-w-0 flex-1 flex-col gap-1"
    >
      {free && (
        <span className="flex flex-1 items-start rounded-cell border border-dashed border-hairline px-3 py-2 text-meta text-foreground-muted">
          {group ? t("freeFor", { group }) : t("freeShort")}
        </span>
      )}

      {cell.mains.map((session) => {
        const key = sessionKey(session);
        const preview = session.change?.preview;
        const cancelled = isCancelled(session);
        const conflict = labels.conflict(conflicts.get(key));
        return (
          <DraggableButton
            key={key}
            dragId={`desktop:${key}`}
            session={session}
            surface="desktop"
            label={`${session.module}, ${labels.type(session)}, ${dayName} ${session.start}`}
            draggable={!preview && !cancelled && editable(session)}
            aria-haspopup="dialog"
            data-drop-preview={preview === "target" ? "" : undefined}
            onClick={(event) =>
              onOpen(event.currentTarget.getBoundingClientRect(), key)
            }
            className={cn(
              "flex min-h-0 flex-1 flex-col gap-0.5 overflow-hidden rounded-cell px-3 py-2 text-left transition-[color,background-color,opacity,filter] duration-200 ease-out motion-reduce:transition-none",
              today && !cancelled && "ring-[1.5px] ring-glow/55 ring-inset",
              cancelled
                ? "bg-muted text-foreground-muted hover:bg-muted-hover"
                : cn(SESSION_TONES[session.type], "hover:brightness-110"),
              conflict && "outline-1 outline-warning/60",
              changed.has(key) && "outline-2 outline-primary",
              preview === "target" && "outline-2 outline-offset-1 outline-primary",
              preview === "source" &&
                "opacity-40 outline-1 outline-offset-1 outline-border-strong outline-dashed",
            )}
          >
            <span
              className={cn(
                "font-mono text-sm leading-4.75 font-medium tracking-[-0.02em] wrap-anywhere",
                cancelled && "line-through decoration-1",
              )}
            >
              {session.module}
            </span>
            <span className="truncate text-meta opacity-85">
              {labels.meta(session, group)}
              {current && !cancelled && ` · ${t("now")}`}
            </span>
            <ChangeNote session={session} className="pt-0.5" />
            {conflict && <ConflictNote text={conflict} className="pt-0.5" />}
          </DraggableButton>
        );
      })}

      {cell.others.length > 0 && (
        <button
          type="button"
          aria-haspopup="dialog"
          aria-label={`${dayName} ${cell.start}, ${t("otherSessions", { count: cell.others.length })}. ${t("seeAllGroups")}`}
          onClick={(event) =>
            onOpen(
              event.currentTarget.getBoundingClientRect(),
              sessionKey(cell.others[0]),
            )
          }
          className="relative flex min-h-6 items-center self-start rounded-full after:absolute after:-inset-x-1 after:-inset-y-2.5 border border-border px-2.5 font-mono text-meta text-foreground-muted transition-colors duration-120 ease-out hover:text-foreground motion-reduce:transition-none"
        >
          {t("moreGroups", { count: otherGroupCount(cell.others) })}
        </button>
      )}
    </DropZone>
  );
}
