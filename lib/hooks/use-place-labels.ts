import { useTranslations } from "next-intl";
import { locate, type Place } from "@/lib/campus/locate";

export function usePlaceLabels() {
  const t = useTranslations("Campus");

  const partsOf = (place: Place, count = 1) => {
    if (place.kind === "amphi") {
      return [t("amphi", { count }), t("amphiSide", { block: place.block })];
    }
    const level = t("level", { level: String(place.level) });
    return place.kind === "lab"
      ? [t("labBlock", { name: place.block }), level]
      : [
          t("block", { block: place.block }),
          level,
          t("wing", { wing: place.wing }),
        ];
  };

  const describe = (place: Place) =>
    place.kind === "amphi" ? partsOf(place).slice(1) : partsOf(place);

  const summarize = (rooms: string[]) => {
    const places = rooms.map(locate).filter((place) => place !== null);
    if (places.length === 0) return [];
    const parts = places.map((place) => partsOf(place, places.length));
    const [first] = parts;
    return parts.every((other) => other[0] === first[0])
      ? first.filter((part) => parts.every((other) => other.includes(part)))
      : [...new Set(parts.map(([area]) => area))];
  };

  return { describe, summarize };
}
