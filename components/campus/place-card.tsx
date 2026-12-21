import { MapPin, MapPinOff } from "lucide-react";
import { useTranslations } from "next-intl";
import type { Place } from "@/lib/campus/locate";
import { usePlaceLabels } from "@/lib/hooks/use-place-labels";
import { useSessionLabels } from "@/lib/hooks/use-session-labels";
import { cn } from "@/lib/utils";
import { PlaceText } from "./place-text";

type PlaceCardProps = {
  room: string;
  place: Place | null;
};

export function PlaceCard({ room, place }: PlaceCardProps) {
  const t = useTranslations("Campus");
  const { describe } = usePlaceLabels();
  const labels = useSessionLabels();
  const Icon = place ? MapPin : MapPinOff;
  const aliases =
    place?.kind === "room" ? place.names.filter((name) => name !== room) : [];

  return (
    <div
      role="status"
      className={cn(
        "flex items-start gap-3 rounded-session px-4.5 py-3.5",
        place
          ? "bg-tint text-tint-foreground"
          : "bg-muted text-foreground-secondary",
      )}
    >
      <Icon
        size={20}
        strokeWidth={1.75}
        aria-hidden="true"
        className="mt-0.75 shrink-0"
      />
      <p className="flex min-w-0 flex-col gap-0.5">
        <span
          className={cn(
            "font-heading text-heading font-semibold wrap-anywhere",
            !place && "text-foreground",
          )}
        >
          {place?.kind === "amphi"
            ? t("amphiNamed", { name: place.name })
            : [labels.room(room), ...(aliases.length === 1 ? aliases : [])].join(
                " · ",
              )}
        </span>
        <span className="text-note">
          {place ? <PlaceText parts={describe(place)} /> : t("unknown")}
        </span>
      </p>
    </div>
  );
}
