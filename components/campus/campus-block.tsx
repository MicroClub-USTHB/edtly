import { useTranslations } from "next-intl";
import { FLOORS, WINGS, type FloorId, type Wing } from "@/lib/campus/floors";
import type { Block } from "@/lib/campus/locate";
import { blockBox, wingBox } from "@/lib/campus/overview";
import { cn } from "@/lib/utils";

const BLOCK_FLOORS: Record<Block, readonly FloorId[]> = {
  old: FLOORS.slice(0, 2),
  new: FLOORS.slice(2),
};

type CampusBlockProps = {
  block: Block;
  highlighted: ReadonlySet<Wing>;
  onOpen?: (floor: FloorId) => void;
};

export function CampusBlock({ block, highlighted, onOpen }: CampusBlockProps) {
  const t = useTranslations("Campus");
  const box = blockBox(block);
  const center = box.x + box.width / 2;
  const floors = BLOCK_FLOORS[block];

  return (
    <g
      onClick={onOpen && (() => onOpen(floors[0]))}
      className={cn(onOpen && "cursor-pointer")}
    >
      <rect {...box} rx={8} className="fill-surface stroke-border" />
      {WINGS.map((wing) => {
        const area = wingBox(block, wing);
        const active = highlighted.has(wing);
        const middle = area.y + area.height / 2;
        return (
          <g key={wing}>
            <rect
              {...area}
              rx={8}
              className={cn(
                "fill-muted stroke-border",
                active && "fill-tint stroke-primary",
              )}
            />
            <line
              x1={center}
              x2={center}
              y1={area.y + 8}
              y2={area.y + area.height - 8}
              strokeDasharray="2 4"
              className={cn("stroke-border", !active && "hidden")}
            />
            {!active && (
              <text
                x={center}
                textAnchor="middle"
                className="fill-foreground text-[12px] font-semibold"
              >
                {floors.map((floor, index) => (
                  <tspan key={floor} x={center} y={middle - 12 + index * 15}>
                    {floor}
                  </tspan>
                ))}
                <tspan
                  x={center}
                  y={middle + 20}
                  className="fill-foreground-secondary text-[10px] font-normal"
                >
                  {t("parity", { wing })}
                </tspan>
              </text>
            )}
          </g>
        );
      })}
      <text
        x={center}
        y={(wingBox(block, "odd").y + wingBox(block, "odd").height + wingBox(block, "even").y) / 2}
        dy="0.36em"
        textAnchor="middle"
        className="fill-foreground-secondary text-[10px]"
      >
        {t("hall")}
      </text>
    </g>
  );
}
