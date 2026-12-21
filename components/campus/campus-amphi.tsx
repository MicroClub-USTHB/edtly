import {
  alongBlock,
  amphiPath,
  type AmphiShape,
} from "@/lib/campus/overview";
import { cn } from "@/lib/utils";
import type { Emphasis } from "./emphasis";

type CampusAmphiProps = {
  shape: AmphiShape;
  emphasis: Emphasis;
};

export function CampusAmphi({ shape, emphasis }: CampusAmphiProps) {
  return (
    <g>
      <path
        d={amphiPath(shape)}
        strokeLinejoin="round"
        className={cn(
          "fill-muted stroke-border",
          emphasis === "related" && "fill-tint stroke-primary",
          emphasis === "active" && "fill-primary stroke-primary stroke-2",
        )}
      />
      <text
        x={shape.x}
        y={alongBlock(shape.at)}
        dy="0.36em"
        textAnchor="middle"
        className={cn(
          "fill-foreground text-[13px] font-semibold",
          emphasis === "related" && "fill-tint-foreground",
          emphasis === "active" && "fill-primary-foreground",
        )}
      >
        {shape.name}
      </text>
    </g>
  );
}
