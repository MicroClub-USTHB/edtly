import { useTranslations } from "next-intl";
import type { Cell } from "@/lib/campus/floors";
import { cn } from "@/lib/utils";
import type { Emphasis } from "./emphasis";
import { FACILITY_ICONS } from "./facility-icons";

type FloorCellProps = {
  cell: Cell;
  emphasis: Emphasis;
};

export function FloorCell({ cell, emphasis }: FloorCellProps) {
  const t = useTranslations("Campus.facilities");
  const { names, facility, span } = cell;
  const style = { gridRow: `span ${span}` };

  if (facility === "reserved") {
    return (
      <li
        aria-hidden="true"
        style={style}
        className="rounded-md border border-dashed border-hairline"
      />
    );
  }

  if (facility) {
    const Icon = FACILITY_ICONS[facility];
    return (
      <li
        style={style}
        className="flex items-center justify-center rounded-md border border-dashed border-border text-foreground-secondary"
      >
        <Icon size={13} strokeWidth={1.8} aria-hidden="true" />
        <span className="sr-only">{t(facility)}</span>
      </li>
    );
  }

  return (
    <li
      aria-current={emphasis === "active" ? "location" : undefined}
      style={style}
      className={cn(
        "flex scroll-my-16 items-center justify-center gap-1.5 rounded-md bg-muted text-note font-medium",
        emphasis === "related" &&
          "bg-tint text-tint-foreground ring-1 ring-primary ring-inset",
        emphasis === "active" &&
          "bg-primary font-semibold text-primary-foreground",
      )}
    >
      {names[names.length - 1]}
      {names.length > 1 && <span className="opacity-75">{names[0]}</span>}
    </li>
  );
}
