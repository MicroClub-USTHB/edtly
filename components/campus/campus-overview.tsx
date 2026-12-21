import { useTranslations } from "next-intl";
import type { FloorId, Wing } from "@/lib/campus/floors";
import type { Block, Place } from "@/lib/campus/locate";
import {
  AMPHI_SHAPES,
  LAB_HALLS,
  LAB_SHAPES,
  VIEW,
} from "@/lib/campus/overview";
import { usePlaceLabels } from "@/lib/hooks/use-place-labels";
import { CampusAmphi } from "./campus-amphi";
import { CampusBlock } from "./campus-block";
import { CampusLab } from "./campus-lab";
import { CampusPin } from "./campus-pin";
import type { Emphasis } from "./emphasis";

type CampusOverviewProps = {
  selected: Place | null;
  related: Place[];
  onOpenFloor?: (floor: FloorId) => void;
};

const BLOCKS: readonly Block[] = ["new", "old"];
const CAPTION = "fill-foreground-secondary text-[10.5px]";

export function CampusOverview({
  selected,
  related,
  onOpenFloor,
}: CampusOverviewProps) {
  const t = useTranslations("Campus");
  const { describe } = usePlaceLabels();
  const places = selected ? [...related, selected] : related;
  const rooms = related.filter((place) => place.kind === "room");

  const emphasisOf = (matches: (place: Place) => boolean): Emphasis => {
    if (selected && matches(selected)) return "active";
    return related.some(matches) ? "related" : "none";
  };

  const wingsOf = (block: Block) =>
    new Set<Wing>(
      places.flatMap((place) =>
        place.kind === "room" && place.block === block ? [place.wing] : [],
      ),
    );

  return (
    <svg
      viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
      role="img"
      aria-label={
        selected ? `${t("title")}: ${describe(selected).join(", ")}` : t("title")
      }
      className="mx-auto h-auto w-full max-w-100 shrink-0 font-sans select-none"
    >
      <text x={56} y={22} textAnchor="middle" className={CAPTION}>
        {t("labs")}
      </text>
      <text x={152} y={22} textAnchor="middle" className={CAPTION}>
        {t("amphis")}
      </text>
      <text x={209} y={22} textAnchor="middle" className={CAPTION}>
        {t("newShort")}
      </text>
      <text x={259} y={22} textAnchor="middle" className={CAPTION}>
        {t("oldShort")}
      </text>
      <text x={319} y={22} textAnchor="middle" className={CAPTION}>
        {t("amphis")}
      </text>
      <text x={234} y={8} textAnchor="middle" className={CAPTION}>
        ↑ {t("mosque")}
      </text>

      {LAB_SHAPES.map((shape) => (
        <CampusLab
          key={shape.block}
          shape={shape}
          emphasis={emphasisOf(
            (place) => place.kind === "lab" && place.block === shape.block,
          )}
        />
      ))}
      {LAB_HALLS.map(({ number, x, y }) => (
        <text
          key={number}
          x={x}
          y={y}
          dy="0.36em"
          textAnchor="middle"
          className={CAPTION}
        >
          {t("labHall", { number })}
        </text>
      ))}

      {AMPHI_SHAPES.map((shape) => (
        <CampusAmphi
          key={shape.name}
          shape={shape}
          emphasis={emphasisOf(
            (place) => place.kind === "amphi" && place.name === shape.name,
          )}
        />
      ))}

      {BLOCKS.map((block) => (
        <CampusBlock
          key={block}
          block={block}
          highlighted={wingsOf(block)}
          onOpen={onOpenFloor}
        />
      ))}
      {rooms.map((place) => (
        <CampusPin key={place.names[0]} place={place} active={false} />
      ))}
      {selected?.kind === "room" && <CampusPin place={selected} active />}

      <rect
        x={4}
        y={292}
        width={72}
        height={26}
        rx={6}
        className="fill-none stroke-border"
      />
      <text x={40} y={305} dy="0.36em" textAnchor="middle" className={CAPTION}>
        {t("languages")}
      </text>
      <text x={4} y={340} className={CAPTION}>
        ← {t("station")}
      </text>
      <rect
        x={4}
        y={356}
        width={72}
        height={26}
        rx={6}
        className="fill-none stroke-border"
      />
      <text x={40} y={369} dy="0.36em" textAnchor="middle" className={CAPTION}>
        {t("infirmary")}
      </text>
      <text x={188} y={376} textAnchor="middle" className={CAPTION}>
        ↙ {t("parking")}
      </text>
      <text x={300} y={376} textAnchor="middle" className={CAPTION}>
        ↘ {t("faculties")}
      </text>
    </svg>
  );
}
