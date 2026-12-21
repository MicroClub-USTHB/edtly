"use client";

import type { Season } from "@/lib/season/season";
import { seasonScript } from "@/lib/season/season-script";

export function SeasonBoot({ season }: { season: Season }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: seasonScript(season) }}
    />
  );
}
