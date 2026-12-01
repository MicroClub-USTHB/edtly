"use client";

import { useLocale, useTranslations } from "next-intl";
import { formatDayTitle } from "@/lib/format";
import { useRelativeWeek } from "@/lib/hooks/use-relative-week";
import type { Week } from "@/lib/hooks/use-week";
import { useSelectedDay } from "@/lib/stores/view-store";
import { DAYS } from "@/lib/timetable/types";
import { TodayButton } from "./today-button";

/**
 * Writes this week's dates into the day headings during HTML parsing, so the first paint already shows
 * "Tuesday, December 1" (same output as formatDayTitle) instead of growing after hydration, which
 * would make the heading a late LCP. Pattern: docs 01-app/02-guides/preventing-flash-before-hydration.
 */
const datesScript = (locale: string) =>
  `(function(){try{var d=new Date(),i=(d.getDay()+1)%7,s=new Date(d.getFullYear(),d.getMonth(),d.getDate()+(i===6?1:-i)),f=new Intl.DateTimeFormat(${JSON.stringify(locale)},{weekday:"long",day:"numeric",month:"long"});document.currentScript.parentNode.querySelectorAll("[data-day-title] h2").forEach(function(h){var t=f.format(new Date(s.getFullYear(),s.getMonth(),s.getDate()+Number(h.parentNode.getAttribute("data-day-title"))));h.textContent=t.charAt(0).toUpperCase()+t.slice(1)})}catch(e){}})()`;

type DayTitleProps = {
  week: Week;
  weekOffset: number;
  todayIndex: number | null;
  onToday: () => void;
};

export function DayTitle({
  week,
  weekOffset,
  todayIndex,
  onToday,
}: DayTitleProps) {
  const t = useTranslations("Timetable");
  const days = useTranslations("Days.long");
  const locale = useLocale();
  const relativeWeek = useRelativeWeek();
  const selected = useSelectedDay();
  const away =
    weekOffset !== 0 ||
    (todayIndex !== null && selected !== null && selected !== todayIndex);

  const relative = (index: number) => {
    if (weekOffset !== 0) return relativeWeek(weekOffset);
    if (week.today === null) return "";
    if (index === week.today) return t("today");
    return index === week.today + 1 ? t("tomorrow") : "";
  };

  return (
    <div data-view-panel="day" className="relative flex-col px-gutter pt-4">
      {DAYS.map((day, index) => (
        <div key={day} data-day-title={index} className="flex-col">
          <span className="flex min-h-7 items-center pr-32 text-overline text-foreground-muted uppercase">
            {relative(index)}
          </span>
          <h2 className="text-screen" suppressHydrationWarning>
            {week.dates ? formatDayTitle(week.dates[index], locale) : days(day)}
          </h2>
        </div>
      ))}

      {weekOffset === 0 && (
        <script
          type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: datesScript(locale) }}
        />
      )}

      {away && (
        <TodayButton
          compact
          onToday={onToday}
          className="absolute top-4 right-gutter"
        />
      )}
    </div>
  );
}
