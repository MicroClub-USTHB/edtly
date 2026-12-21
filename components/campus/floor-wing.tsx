import { useTranslations } from "next-intl";
import {
  cellsOf,
  SIDES,
  type Cell,
  type FloorId,
  type Wing,
} from "@/lib/campus/floors";
import type { RoomPlace } from "@/lib/campus/locate";
import type { Emphasis } from "./emphasis";
import { FloorCell } from "./floor-cell";

type FloorWingProps = {
  floor: FloorId;
  wing: Wing;
  selected: RoomPlace | null;
  related: RoomPlace[];
};

const isCell = (place: RoomPlace, cell: Cell) =>
  place.names[0] === cell.names[0];

export function FloorWing({ floor, wing, selected, related }: FloorWingProps) {
  const t = useTranslations("Campus");

  const emphasisOf = (cell: Cell): Emphasis => {
    if (cell.facility) return "none";
    if (selected && isCell(selected, cell)) return "active";
    return related.some((place) => isCell(place, cell)) ? "related" : "none";
  };

  return (
    <section
      aria-label={t("wing", { wing })}
      className="grid grid-cols-[1fr_--spacing(6)_1fr]"
    >
      {SIDES.map((side) => (
        <ol
          key={side}
          className={
            side === "left"
              ? "col-start-1 row-start-1 grid auto-rows-[22px] gap-0.75"
              : "col-start-3 row-start-1 grid auto-rows-[22px] gap-0.75"
          }
        >
          {cellsOf(floor, wing, side).map((cell) => (
            <FloorCell
              key={cell.start}
              cell={cell}
              emphasis={emphasisOf(cell)}
            />
          ))}
        </ol>
      ))}
      <span
        aria-hidden="true"
        className="col-start-2 row-start-1 mx-auto w-px border-l border-dashed border-border-strong"
      />
    </section>
  );
}
