"use client";

import { useTranslations } from "next-intl";
import { useId } from "react";
import { Button } from "@/components/ui/button";
import { StateBlock } from "@/components/ui/state-block";
import { Switch } from "@/components/ui/switch";
import type { Season } from "@/lib/season/season";
import { setArchive, useArchive } from "@/lib/stores/archive-store";
import { setView } from "@/lib/stores/view-store";
import { cn } from "@/lib/utils";

type ClassesDoneProps = {
  season: Season | null;
  className?: string;
};

export function ClassesDone({ season, className }: ClassesDoneProps) {
  const t = useTranslations("Season");
  const id = useId();
  const shown = useArchive();
  if (!season?.timetableOver) return null;

  const showExams = () => {
    setView("exams");
    window.scrollTo({ top: 0 });
  };

  return (
    <div
      data-season-panel="break exams after"
      className={cn("flex-col gap-8", className)}
    >
      <div className="flex min-h-14 items-center justify-between gap-3 rounded-banner bg-glass py-1.5 pr-3 pl-4 ring-1 ring-hairline ring-inset">
        <label htmlFor={id} className="flex-1 cursor-pointer py-2 text-label">
          {t("archive")}
        </label>
        <Switch
          id={id}
          checked={shown}
          onCheckedChange={(checked) => setArchive(season.term, checked)}
        />
      </div>

      {!shown && (
        <div data-archive-off>
          <StateBlock
            title={t("doneTitle")}
            description={t("doneBody", { next: season.next })}
          >
            <Button className="self-start" onClick={showExams}>
              {t("seeExams")}
            </Button>
          </StateBlock>
        </div>
      )}
    </div>
  );
}
