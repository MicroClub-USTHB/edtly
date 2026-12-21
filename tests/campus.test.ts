import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { cellsOf, FLOORS, SIDES, WINGS } from "@/lib/campus/floors";
import { isPhysical, locate } from "@/lib/campus/locate";

const DATA_DIR = path.join(import.meta.dir, "..", "data");

const roomsInData = () => {
  const rooms = new Set<string>();
  const collect = (value: unknown): void => {
    if (Array.isArray(value)) return value.forEach(collect);
    if (typeof value !== "object" || value === null) return;
    for (const [key, item] of Object.entries(value)) {
      if (key === "room") rooms.add(String(item));
      else if (key === "rooms") (item as string[]).forEach((room) => rooms.add(room));
      else collect(item);
    }
  };
  for (const file of readdirSync(DATA_DIR, { recursive: true }) as string[]) {
    if (file.endsWith(".json")) {
      collect(JSON.parse(readFileSync(path.join(DATA_DIR, file), "utf8")));
    }
  }
  return [...rooms];
};

describe("floor plans", () => {
  test("both sides of a wing have the length drawn on the official plan", () => {
    for (const floor of FLOORS) {
      for (const wing of WINGS) {
        for (const side of SIDES) {
          const length = cellsOf(floor, wing, side).reduce(
            (total, { span }) => total + span,
            0,
          );
          expect([floor, wing, side, length]).toEqual([
            floor,
            wing,
            side,
            wing === "odd" ? 20 : 21,
          ]);
        }
      }
    }
  });

  test("no room is drawn twice", () => {
    const names = FLOORS.flatMap((floor) =>
      WINGS.flatMap((wing) =>
        SIDES.flatMap((side) =>
          cellsOf(floor, wing, side).flatMap((cell) => cell.names),
        ),
      ),
    );
    expect(new Set(names).size).toBe(names.length);
  });
});

describe("locate", () => {
  test("finds amphitheatres next to their block", () => {
    expect(locate("K")).toEqual({ kind: "amphi", name: "K", block: "old" });
    expect(locate("amphi x")).toEqual({ kind: "amphi", name: "X", block: "new" });
    expect(locate("Q")).toBeNull();
  });

  test("finds lab block rooms and their level", () => {
    expect(locate("R3")).toEqual({ kind: "lab", block: "B", level: 0 });
    expect(locate("D8")).toEqual({ kind: "lab", block: "B'", level: 1 });
    expect(locate("BLOC TP C Salles 1.2.3.4.5.6")).toEqual({
      kind: "lab",
      block: "C'",
      level: 1,
    });
  });

  test("finds numbered rooms, their aliases and other suffixes", () => {
    expect(locate("149T")).toMatchObject({
      block: "old",
      floor: "100",
      wing: "odd",
      level: 0,
    });
    expect(locate("DM12")).toEqual(locate("419D"));
    expect(locate("126S")).toEqual(locate("126"));
    expect(locate("430D")).toMatchObject({ block: "new", wing: "even", level: 1 });
  });

  test("every 100 to 400 room in the data is on the plan", () => {
    const numbered = roomsInData().filter((room) =>
      /^[1-4]\d\d[TDS]?$/.test(room),
    );
    expect(numbered.length).toBeGreaterThan(150);
    expect(numbered.filter((room) => !locate(room))).toEqual([]);
  });

  test("does not guess rooms missing from the plan", () => {
    for (const room of ["AM1", "TP.C4", "TP132", "BM3-5", "SC", "DM14", "E2.08", ""]) {
      expect(locate(room)).toBeNull();
    }
  });

  test("tells online sessions from rooms", () => {
    expect(isPhysical("AM1")).toBe(true);
    expect(["", "En ligne", "-en ligne", "À distance"].some(isPhysical)).toBe(false);
  });
});
