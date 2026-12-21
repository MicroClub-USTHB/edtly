"use client";

import { useLocale, useTranslations } from "next-intl";
import { Banner } from "@/components/ui/banner";
import { formatDayMonth, formatLongDate, parseIsoDate } from "@/lib/format";
import type { Season } from "@/lib/season/season";

export function SeasonNote({ season }: { season: Season | null }) {
  const t = useTranslations("Season");
  const locale = useLocale();
  if (!season) return null;

  const end =
    season.breakEnd && formatLongDate(parseIsoDate(season.breakEnd), locale);

  return (
    <>
      {end && (
        <div data-season-panel="break" className="flex-col">
          <Banner>
            {season.firstExam
              ? t("holidaysFirst", {
                  end,
                  first: formatDayMonth(parseIsoDate(season.firstExam), locale),
                })
              : t("holidays", { end })}
          </Banner>
        </div>
      )}

      {season.timetableOver && (
        <div data-season-panel="after" className="flex-col">
          <Banner tone={season.postponed ? "warning" : "neutral"}>
            {season.postponed
              ? t("postponed")
              : t("after", { next: season.next })}
          </Banner>
        </div>
      )}
    </>
  );
}
