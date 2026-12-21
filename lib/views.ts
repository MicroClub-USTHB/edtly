export const VIEWS = ["day", "week", "exams", "settings"] as const;

export type View = (typeof VIEWS)[number];

export const VIEW_PARAM = "view";
