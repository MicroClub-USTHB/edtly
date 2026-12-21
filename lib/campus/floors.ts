export const FLOORS = ["100", "200", "300", "400"] as const;
export const WINGS = ["odd", "even"] as const;
export const SIDES = ["left", "right"] as const;

export type FloorId = (typeof FLOORS)[number];
export type Wing = (typeof WINGS)[number];
export type Side = (typeof SIDES)[number];

export type Facility =
  | "wc"
  | "entrance"
  | "stairs"
  | "ramp"
  | "office"
  | "reserved";

export type Cell = {
  names: string[];
  facility: Facility | null;
  start: number;
  span: number;
};

type Row = Record<Side, string>;

export const WING_OFFSET: Record<Wing, number> = { odd: 0, even: 25 };
export const BLOCK_LENGTH = 46;

const FACILITIES: readonly Facility[] = [
  "wc",
  "entrance",
  "stairs",
  "ramp",
  "office",
  "reserved",
];

const LAYOUT: Record<FloorId, Record<Wing, Row>> = {
  "100": {
    odd: {
      left: "wc 125T*3 119T*3 117D*2 113D*2 wc wc entrance*2 109T*3 103D*2",
      right: "wc office*2 143T*3 149T*3 155T*3 161T*3 135D*2 167T*3",
    },
    even: {
      left: "102 104 106 108 110 112 114 116 118 120 wc wc entrance*2 122 124 126 128T*3 wc",
      right:
        "170 168 166 164 162 160 158 156 154 152 150 148 146 144 142 140 138 136 134 132 wc",
    },
  },
  "200": {
    odd: {
      left: "wc 229D*2 225D*2 221D*2 217 215 213 211 wc wc stairs*2 209 207 205 203 201",
      right:
        "wc 231D*2 237D*2 241D*2 243 245 247 249 251 253 255 257 259 261 263 265 267",
    },
    even: {
      left: "202 204 206 208 210 212 214 216 218 220 wc wc stairs office TME/222T*3 TMF/228T*3 wc",
      right:
        "272 270 268 266 264 262 260 258 256 254 252 250 248 246 TMH/244T*3 TMG/238T*3 wc",
    },
  },
  "300": {
    odd: {
      left: "wc TMD/395T*3 391D*2 389 387 385 383 381 379 377 375 373 371 369 367 365 363",
      right:
        "wc 315T*3 309D*2 307 305 DM10/303D*2 entrance*2 wc wc reserved 303 301D*2 300 reserved",
    },
    even: {
      left: "ramp*3 362 360 358 356 354 352 350 348 346 344 342 340 338 DM8/336D*2 DM7/332D*2 wc",
      right:
        "office 302 304 306 308 310 312 314 316 318 wc stairs entrance DM9/320D*2 320 DM5/322D*2 DM6/326D*2 wc",
    },
  },
  "400": {
    odd: {
      left: "wc TMA/431T*3 DM11/435D*2 437 439 441 443 445 447 449 451 453 455 457 459 461 463",
      right:
        "wc TMB/421T*3 DM12/419D*2 DM13/415T*4 stairs wc wc 411 409 407 405 403 401 reserved",
    },
    even: {
      left: "ramp*3 462 460 458 456 454 452 450 448 446 444 442 440 438 434D*2 430D*2 wc",
      right:
        "402 404 406 408 410 412 414 416 418 wc wc stairs 420T*3 420 422D*2 426D*2 wc",
    },
  },
};

function toCell(token: string, start: number): Cell {
  const [name, span = "1"] = token.split("*");
  const facility = FACILITIES.find((known) => known === name) ?? null;
  return {
    names: facility ? [] : name.split("/"),
    facility,
    start,
    span: Number(span),
  };
}

export function cellsOf(floor: FloorId, wing: Wing, side: Side) {
  const cells: Cell[] = [];
  let start = 0;
  for (const token of LAYOUT[floor][wing][side].split(" ")) {
    const cell = toCell(token, start);
    cells.push(cell);
    start += cell.span;
  }
  return cells;
}
