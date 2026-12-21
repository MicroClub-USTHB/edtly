import { BLOCK_LENGTH, WING_OFFSET, type Wing } from "./floors";
import type { Block, LabBlock, RoomPlace } from "./locate";

export type WideSide = "top" | "bottom" | "left" | "right";

export type AmphiShape = {
  name: string;
  x: number;
  at: number;
  wide: WideSide;
  large?: boolean;
};

export type Box = { x: number; y: number; width: number; height: number };

export const VIEW = { width: 360, height: 404 } as const;

const TOP = 34;
const UNIT = 6.9;
const BLOCK_WIDTH = 42;
const BLOCK_X: Record<Block, number> = { new: 188, old: 238 };
const WING_LENGTH: Record<Wing, number> = {
  odd: 20,
  even: BLOCK_LENGTH - WING_OFFSET.even,
};

export const alongBlock = (at: number) => TOP + at * UNIT;

export const blockBox = (block: Block): Box => ({
  x: BLOCK_X[block],
  y: TOP,
  width: BLOCK_WIDTH,
  height: BLOCK_LENGTH * UNIT,
});

export const wingBox = (block: Block, wing: Wing): Box => ({
  x: BLOCK_X[block],
  y: alongBlock(WING_OFFSET[wing]),
  width: BLOCK_WIDTH,
  height: WING_LENGTH[wing] * UNIT,
});

export const pinOf = ({ block, side, center }: RoomPlace) => ({
  x: BLOCK_X[block] + BLOCK_WIDTH * (side === "left" ? 0.25 : 0.75),
  y: alongBlock(center),
});

export const AMPHI_SHAPES: readonly AmphiShape[] = [
  { name: "X", x: 152, at: 2.9, wide: "top", large: true },
  { name: "W", x: 135, at: 7.8, wide: "left" },
  { name: "V", x: 168, at: 9.3, wide: "right" },
  { name: "U", x: 135, at: 11.9, wide: "left" },
  { name: "T", x: 168, at: 13.7, wide: "right" },
  { name: "S", x: 135, at: 16, wide: "left" },
  { name: "R", x: 168, at: 17.8, wide: "right" },
  { name: "Z", x: 135, at: 27.2, wide: "left" },
  { name: "P", x: 135, at: 31.1, wide: "left" },
  { name: "O", x: 168, at: 32.8, wide: "right" },
  { name: "N", x: 135, at: 35, wide: "left" },
  { name: "M", x: 152, at: 40, wide: "bottom", large: true },
  { name: "L", x: 337, at: 2.9, wide: "right", large: true },
  { name: "K", x: 301, at: 4.1, wide: "left", large: true },
  { name: "H", x: 337, at: 9.6, wide: "right" },
  { name: "G", x: 301, at: 12, wide: "left" },
  { name: "I", x: 337, at: 13.9, wide: "right" },
  { name: "F", x: 301, at: 16.3, wide: "left" },
  { name: "J", x: 337, at: 18.2, wide: "right" },
  { name: "A", x: 337, at: 28.7, wide: "right" },
  { name: "E", x: 301, at: 30.9, wide: "left" },
  { name: "B", x: 337, at: 33, wide: "right" },
  { name: "D", x: 301, at: 35.3, wide: "left" },
  { name: "C", x: 337, at: 37.3, wide: "right" },
];

export const LAB_SHAPES: readonly (Box & {
  block: LabBlock;
  rooms?: readonly [string, string];
})[] = [
  { block: "C", x: 50, y: 34, width: 58, height: 32 },
  { block: "B", x: 4, y: 40, width: 40, height: 92, rooms: ["R1–R8", "E1–E8"] },
  { block: "A", x: 50, y: 106, width: 58, height: 32 },
  { block: "C'", x: 50, y: 162, width: 58, height: 32 },
  { block: "B'", x: 4, y: 168, width: 40, height: 92, rooms: ["C1–C8", "D1–D8"] },
  { block: "A'", x: 50, y: 234, width: 58, height: 32 },
];

export const LAB_HALLS = [
  { number: 1, x: 79, y: 86 },
  { number: 2, x: 79, y: 214 },
] as const;

const REGULAR = { length: 24, breadth: 22, taper: 4 };
const LARGE = { length: 30, breadth: 32, taper: 5 };

export function amphiPath({ x, at, wide, large }: AmphiShape) {
  const { length, breadth, taper } = large ? LARGE : REGULAR;
  const y = alongBlock(at);
  const half = breadth / 2;
  const reach = length / 2;
  const outward = wide === "right" || wide === "bottom" ? 1 : -1;
  const corners = [
    [outward * reach, -half],
    [outward * reach, half],
    [-outward * reach, half - taper],
    [-outward * reach, -half + taper],
  ];
  const points = corners.map(([along, across]) =>
    wide === "left" || wide === "right"
      ? [x + along, y + across]
      : [x + across, y + along],
  );
  return `M${points.map(([px, py]) => `${px} ${py.toFixed(1)}`).join("L")}Z`;
}
