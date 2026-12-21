import type { LAB_SHAPES } from "@/lib/campus/overview";
import { cn } from "@/lib/utils";
import type { Emphasis } from "./emphasis";

type CampusLabProps = {
  shape: (typeof LAB_SHAPES)[number];
  emphasis: Emphasis;
};

export function CampusLab({ shape, emphasis }: CampusLabProps) {
  const { block, rooms, x, y, width, height } = shape;
  const center = x + width / 2;
  const text = cn(
    "fill-foreground",
    emphasis === "related" && "fill-tint-foreground",
    emphasis === "active" && "fill-primary-foreground",
  );

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={6}
        className={cn(
          "fill-muted stroke-border",
          emphasis === "related" && "fill-tint stroke-primary",
          emphasis === "active" && "fill-primary stroke-primary stroke-2",
        )}
      />
      <text
        x={center}
        y={rooms ? y + 24 : y + height / 2}
        dy="0.36em"
        textAnchor="middle"
        className={cn(text, "text-[13px] font-semibold")}
      >
        {block}
      </text>
      {rooms?.map((label, index) => (
        <text
          key={label}
          x={center}
          y={y + 50 + index * 16}
          dy="0.36em"
          textAnchor="middle"
          className={cn(text, "text-[10px]")}
        >
          {label}
        </text>
      ))}
    </g>
  );
}
