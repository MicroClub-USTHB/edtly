import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import {
  cellsOf,
  SIDES,
  WINGS,
  type FloorId,
  type Wing,
} from "@/lib/campus/floors";
import type { Place, RoomPlace } from "@/lib/campus/locate";
import { FACILITY_ICONS } from "./facility-icons";
import { FloorWing } from "./floor-wing";

type FloorPlanProps = {
  floor: FloorId;
  selected: Place | null;
  related: Place[];
};

const LEGEND = ["entrance", "stairs", "ramp", "wc", "office"] as const;

export function FloorPlan({ floor, selected, related }: FloorPlanProps) {
  const t = useTranslations("Campus");
  const container = useRef<HTMLDivElement>(null);
  const here = (place: Place | null): place is RoomPlace =>
    place?.kind === "room" && place.floor === floor;
  const active = here(selected) ? selected : null;
  const others = related.filter(here);
  const used = new Set<Wing>([active, ...others].flatMap((place) => place?.wing ?? []));
  const wings = active ? WINGS.filter((wing) => used.has(wing)) : WINGS;
  const facilities = new Set(
    wings.flatMap((wing) =>
      SIDES.flatMap((side) =>
        cellsOf(floor, wing, side).flatMap(({ facility }) => facility ?? []),
      ),
    ),
  );
  const oldBlock = floor === "100" || floor === "200";
  const activeName = active?.names[0];

  useEffect(() => {
    container.current
      ?.querySelector("[aria-current=location]")
      ?.scrollIntoView({ block: "nearest" });
  }, [activeName, floor]);

  return (
    <div ref={container} className="flex flex-col gap-2">
      <div className="grid grid-cols-2 gap-6 text-center text-meta text-foreground-secondary">
        <span>← {t(oldBlock ? "facesNew" : "facesNewAmphis")}</span>
        <span>{t(oldBlock ? "facesOldAmphis" : "facesOld")} →</span>
      </div>

      {wings.includes("odd") && (
        <FloorWing
          floor={floor}
          wing="odd"
          selected={active}
          related={others}
        />
      )}

      <p className="flex h-9 items-center justify-center rounded-lg border border-dashed border-border-strong text-note font-medium">
        {t("mainHall", { floor })}
      </p>

      {wings.includes("even") && (
        <FloorWing
          floor={floor}
          wing="even"
          selected={active}
          related={others}
        />
      )}

      <ul
        aria-hidden="true"
        className="flex flex-wrap justify-center gap-x-4 gap-y-1 pt-1 text-meta text-foreground-secondary"
      >
        {LEGEND.filter((facility) => facilities.has(facility)).map(
          (facility) => {
            const Icon = FACILITY_ICONS[facility];
            return (
              <li key={facility} className="flex items-center gap-1.5">
                <Icon size={13} strokeWidth={1.8} />
                {t(`facilities.${facility}`)}
              </li>
            );
          },
        )}
      </ul>
    </div>
  );
}
