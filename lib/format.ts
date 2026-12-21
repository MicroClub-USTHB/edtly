import { capitalize } from "./dates";

const formatter = (locale: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(locale, options);

export const formatDayTitle = (date: Date, locale: string) =>
  capitalize(
    formatter(locale, { weekday: "long", day: "numeric", month: "long" }).format(
      date,
    ),
  );

/** `start`/`end` for "du 5 au 10 décembre" phrasing; `range` is the locale's own range ("December 5 – 10"). */
export function formatWeekRange(start: Date, end: Date, locale: string) {
  const long = formatter(locale, { day: "numeric", month: "long" });
  const sameMonth = start.getMonth() === end.getMonth();
  return {
    start: sameMonth ? String(start.getDate()) : long.format(start),
    end: long.format(end),
    range: long.formatRange(start, end),
  };
}

export const formatShortDate = (date: Date, locale: string) =>
  formatter(locale, { day: "numeric", month: "short" }).format(date);

export const formatWeekday = (date: Date, locale: string) =>
  formatter(locale, { weekday: "short" }).format(date);

export const formatMonth = (date: Date, locale: string) =>
  formatter(locale, { month: "short" }).format(date);

export const formatDayMonth = (date: Date, locale: string) =>
  formatter(locale, { weekday: "long", day: "numeric", month: "long" }).format(
    date,
  );

export const parseIsoDate = (iso: string) => {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
};

export const formatLongDate = (date: Date, locale: string) =>
  formatter(locale, { day: "numeric", month: "long" }).format(date);

export const sentenceDay = (name: string, locale: string) =>
  locale === "fr" ? name.toLowerCase() : name;
