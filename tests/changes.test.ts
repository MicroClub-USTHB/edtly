import { describe, expect, test } from "bun:test";
import { parseSeen } from "@/lib/stores/changes-store";

describe("parseSeen", () => {
  test("reads a stored map of seen sessions", () => {
    const seen = { "lmd/l1/informatique/1": { version: "2026-11-30", keys: ["a", "b"] } };
    expect(parseSeen(JSON.stringify(seen))).toEqual(seen);
  });

  test("treats a missing value as empty", () => {
    expect(parseSeen(null)).toEqual({});
  });

  test.each(["null", "[]", "42", '"text"', "{not json", '{"x":{"version":1,"keys":"a"}}'])(
    "ignores corrupt data: %s",
    (raw) => {
      const seen = parseSeen(raw);
      expect(seen).toEqual({});
      expect(() => {
        const { x, ...others } = seen;
        return [x, others];
      }).not.toThrow();
    },
  );
});
