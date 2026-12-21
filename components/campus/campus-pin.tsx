import type { RoomPlace } from "@/lib/campus/locate";
import { pinOf } from "@/lib/campus/overview";
import { cn } from "@/lib/utils";

type CampusPinProps = {
  place: RoomPlace;
  active: boolean;
};

export function CampusPin({ place, active }: CampusPinProps) {
  const { x, y } = pinOf(place);

  return (
    <g>
      {active && (
        <circle
          cx={x}
          cy={y}
          r={9}
          className="origin-center fill-primary opacity-60 [transform-box:fill-box] motion-safe:animate-ping"
        />
      )}
      <circle
        cx={x}
        cy={y}
        r={active ? 7 : 4.5}
        className={cn(
          "stroke-2",
          active
            ? "fill-primary stroke-primary-foreground"
            : "fill-tint-foreground stroke-tint",
        )}
      />
    </g>
  );
}
