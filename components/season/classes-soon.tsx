"use client";

import { useTranslations } from "next-intl";
import { Banner } from "@/components/ui/banner";
import type { Season } from "@/lib/season/season";
import { cn } from "@/lib/utils";

type ClassesSoonProps = {
  season: Season | null;
  className?: string;
};

export function ClassesSoon({ season, className }: ClassesSoonProps) {
  const t = useTranslations("Season");
  if (!season || season.timetableOver) return null;

  return (
    <div
      data-season-panel="break exams after"
      className={cn("flex-col", className)}
    >
      <Banner>{t("classesSoon")}</Banner>
    </div>
  );
}
