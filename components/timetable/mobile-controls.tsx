"use client";

import { Check, SlidersHorizontal } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MenuChip } from "@/components/ui/menu-chip";
import { Sheet } from "@/components/ui/sheet";
import { setMode, type TimetableMode } from "@/lib/stores/mode-store";
import { cn } from "@/lib/utils";
import { GroupSwitches } from "./group-switches";

type MobileControlsProps = {
  mode: TimetableMode;
  groups: string[];
  group: string | null;
  tpGroups: string[];
  tpGroup: string | null;
  groupLabel: string;
  onGroupChange: (group: string) => void;
  onTpGroupChange: (group: string) => void;
  onCustomize: () => void;
};

const MODES = ["mine", "full"] as const satisfies readonly TimetableMode[];

export function MobileControls({
  mode,
  groups,
  group,
  tpGroups,
  tpGroup,
  groupLabel,
  onGroupChange,
  onTpGroupChange,
  onCustomize,
}: MobileControlsProps) {
  const t = useTranslations("Personal");
  const timetable = useTranslations("Timetable");
  const session = useTranslations("Session");
  const [open, setOpen] = useState<"mode" | "group" | null>(null);
  const close = () => setOpen(null);
  const hasGroups = groups.length > 1 || tpGroups.length > 1;

  return (
    <div data-view-panel="day week" className="gap-2 px-gutter pt-3">
      <MenuChip selected onClick={() => setOpen("mode")}>
        {t(mode)}
      </MenuChip>

      {(hasGroups || mode === "mine") && (
        <MenuChip
          aria-label={`${timetable("group")}: ${groupLabel}`}
          onClick={() => setOpen("group")}
        >
          {groupLabel || t("customize")}
        </MenuChip>
      )}

      <Sheet
        open={open === "mode"}
        onClose={close}
        label={t("view")}
        closeLabel={session("close")}
        heading={<h2 className="text-heading">{t("view")}</h2>}
      >
        <ul className="flex flex-col gap-1">
          {MODES.map((value) => {
            const selected = value === mode;
            return (
              <li key={value}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setMode(value);
                    close();
                  }}
                  className={cn(
                    "flex min-h-12 w-full items-center justify-between gap-3 rounded-chip px-4 text-left text-label transition-colors duration-120 ease-out motion-reduce:transition-none",
                    selected
                      ? "bg-td text-td-foreground"
                      : "hover:bg-muted active:bg-muted-hover",
                  )}
                >
                  {t(value)}
                  {selected && (
                    <Check size={18} strokeWidth={2} aria-hidden="true" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </Sheet>

      <Sheet
        open={open === "group"}
        onClose={close}
        label={timetable("group")}
        closeLabel={session("close")}
        heading={<h2 className="text-heading">{timetable("group")}</h2>}
      >
        {hasGroups && (
          <GroupSwitches
            id="group-mobile"
            groups={groups}
            group={group}
            tpGroups={tpGroups}
            tpGroup={tpGroup}
            onGroupChange={onGroupChange}
            onTpGroupChange={onTpGroupChange}
          />
        )}

        {mode === "mine" && (
          <Button
            variant="soft"
            onClick={() => {
              close();
              onCustomize();
            }}
          >
            <SlidersHorizontal size={16} strokeWidth={1.75} aria-hidden="true" />
            {t("customize")}
          </Button>
        )}
      </Sheet>
    </div>
  );
}
