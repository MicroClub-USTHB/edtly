"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Chip } from "@/components/ui/chip";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { FLOORS, type FloorId } from "@/lib/campus/floors";
import { locate, normalizeRoom, suggestRooms } from "@/lib/campus/locate";
import { CampusOverview } from "./campus-overview";
import { FloorPlan } from "./floor-plan";
import { PlaceCard } from "./place-card";
import { RoomSearch } from "./room-search";

type CampusView = "campus" | FloorId;

export function CampusFinder({ rooms }: { rooms: string[] }) {
  const t = useTranslations("Campus");
  const browsing = rooms.length === 0;
  const [room, setRoom] = useState(
    () => rooms.find((name) => locate(name)) ?? rooms[0] ?? "",
  );
  const [view, setView] = useState<CampusView>("campus");
  const place = locate(room);
  const suggestions = browsing && !place ? suggestRooms(room, 5) : [];
  const related = rooms.flatMap((name) =>
    name === room ? [] : (locate(name) ?? []),
  );
  const floors = browsing
    ? FLOORS
    : place?.kind === "room"
      ? [place.floor]
      : [];

  const typed = normalizeRoom(room).replace(/\s+/g, "");
  const officialName =
    place?.kind === "room" && !place.names.includes(typed)
      ? place.names[place.names.length - 1]
      : typed;
  const label = browsing ? officialName : room;

  const choose = (next: string) => {
    setRoom(next);
    const found = locate(next);
    if (view === "campus" || (!found && browsing)) return;
    setView(found?.kind === "room" ? found.floor : "campus");
  };

  return (
    <>
      {browsing && (
        <RoomSearch
          query={room}
          suggestions={suggestions}
          onChange={choose}
        />
      )}

      {rooms.length > 1 && (
        <div
          role="group"
          aria-label={t("rooms")}
          className="flex flex-wrap gap-2"
        >
          {rooms.map((name) => (
            <Chip
              key={name}
              selected={name === room}
              className="min-w-0 px-3.5"
              onClick={() => choose(name)}
            >
              {name}
            </Chip>
          ))}
        </div>
      )}

      {(place || (room.trim() && suggestions.length === 0)) && (
        <PlaceCard room={label} place={place} />
      )}

      {floors.length > 0 && (
        <SegmentedControl<CampusView>
          id="campus-view"
          label={t("viewLabel")}
          size="sm"
          value={view}
          onChange={setView}
          options={[
            {
              value: "campus",
              label: browsing ? t("short") : t("viewCampus"),
            },
            ...floors.map((floor) => ({
              value: floor,
              label: browsing ? floor : t("viewFloor"),
              ariaLabel: t("floorLabel", { floor }),
            })),
          ]}
        />
      )}

      {view === "campus" ? (
        <CampusOverview
          selected={place}
          related={related}
          onOpenFloor={browsing ? setView : undefined}
        />
      ) : (
        <FloorPlan floor={view} selected={place} related={related} />
      )}
    </>
  );
}
