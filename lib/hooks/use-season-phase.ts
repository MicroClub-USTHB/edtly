import { useLayoutEffect } from "react";
import { isoDate } from "@/lib/dates";
import { seasonPhase, type Season } from "@/lib/season/season";
import { syncArchive } from "@/lib/stores/archive-store";
import { useNow } from "@/lib/stores/clock";
import { applySeason } from "@/lib/stores/view-store";

export function useSeasonPhase(season: Season | null) {
  const now = useNow();
  const phase = now ? seasonPhase(season, isoDate(now)) : null;
  const hasExams = season?.hasExams ?? false;

  useLayoutEffect(() => {
    if (phase) applySeason(phase, hasExams);
  }, [phase, hasExams]);

  const term = season?.term;

  useLayoutEffect(() => {
    if (term) syncArchive(term);
  }, [term]);

  return phase;
}
