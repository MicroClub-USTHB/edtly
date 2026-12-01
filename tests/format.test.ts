import { describe, expect, test } from "bun:test";
import { sentenceDay } from "@/lib/format";

describe("day names inside a sentence", () => {
  test("French lowercases the day", () => {
    expect(sentenceDay("Mercredi", "fr")).toBe("mercredi");
  });

  test("English keeps the capital", () => {
    expect(sentenceDay("Wednesday", "en")).toBe("Wednesday");
  });
});
