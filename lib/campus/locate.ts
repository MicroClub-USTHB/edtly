import {
  cellsOf,
  FLOORS,
  SIDES,
  WING_OFFSET,
  WINGS,
  type FloorId,
  type Side,
  type Wing,
} from "./floors";

export type Block = "old" | "new";
export type LabBlock = "A" | "B" | "C" | "A'" | "B'" | "C'";
export type Level = 0 | 1;

export type AmphiPlace = { kind: "amphi"; name: string; block: Block };
export type LabPlace = { kind: "lab"; block: LabBlock; level: Level };
export type RoomPlace = {
  kind: "room";
  block: Block;
  level: Level;
  floor: FloorId;
  wing: Wing;
  side: Side;
  center: number;
  names: string[];
};

export type Place = AmphiPlace | LabPlace | RoomPlace;

const AMPHIS: Record<Block, string> = {
  old: "ABCDEFGHIJKL",
  new: "MNOPRSTUVWXZ",
};

const LAB_ROOMS: Record<string, Omit<LabPlace, "kind">> = {
  R: { block: "B", level: 0 },
  E: { block: "B", level: 1 },
  C: { block: "B'", level: 0 },
  D: { block: "B'", level: 1 },
};

const PHYSICS_LABS = /^BLOC TP C SALLES [1-6.]+$/;

const FLOOR_PLACES: Record<FloorId, Pick<RoomPlace, "block" | "level">> = {
  "100": { block: "old", level: 0 },
  "200": { block: "old", level: 1 },
  "300": { block: "new", level: 0 },
  "400": { block: "new", level: 1 },
};

const places = new Map<string, Place>();

for (const block of ["old", "new"] as const) {
  for (const name of AMPHIS[block]) {
    places.set(name, { kind: "amphi", name, block });
  }
}

for (const [letter, lab] of Object.entries(LAB_ROOMS)) {
  for (let number = 1; number <= 8; number++) {
    places.set(`${letter}${number}`, { kind: "lab", ...lab });
  }
}

for (const floor of FLOORS) {
  for (const wing of WINGS) {
    for (const side of SIDES) {
      for (const { names, start, span } of cellsOf(floor, wing, side)) {
        for (const name of names) {
          places.set(name, {
            kind: "room",
            ...FLOOR_PLACES[floor],
            floor,
            wing,
            side,
            center: WING_OFFSET[wing] + start + span / 2,
            names,
          });
        }
      }
    }
  }
}

const NAMES = [...places.keys()].sort((a, b) =>
  a.localeCompare(b, "en", { numeric: true }),
);

export const normalizeRoom = (room: string) =>
  room
    .trim()
    .toUpperCase()
    .replace(/^(AMPHI(THEATRE|THÉÂTRE)?|SALLE|ROOM)\s+/, "");

function withOtherSuffix(name: string) {
  const number = name.match(/^([1-4]\d\d)[TDS]?$/)?.[1];
  if (!number) return null;
  return (
    [number, `${number}T`, `${number}D`]
      .map((candidate) => places.get(candidate))
      .find((place) => place !== undefined) ?? null
  );
}

export function locate(room: string): Place | null {
  const name = normalizeRoom(room);
  if (PHYSICS_LABS.test(name)) return { kind: "lab", block: "C'", level: 1 };
  const compact = name.replace(/\s+/g, "");
  return places.get(compact) ?? withOtherSuffix(compact);
}

export function suggestRooms(query: string, limit = 8) {
  const prefix = normalizeRoom(query).replace(/\s+/g, "");
  if (!prefix) return [];
  return NAMES.filter((name) => name.startsWith(prefix)).slice(0, limit);
}

export const isPhysical = (room: string) =>
  room.trim() !== "" && !/ligne|distance/i.test(room);
