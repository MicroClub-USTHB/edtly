import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../styles/globals.css", import.meta.url), "utf8");

const block = (selector: string) => {
  const start = css.indexOf(`${selector} {`);
  return css.slice(start, css.indexOf("\n}", start));
};

const tokens = (selector: string) =>
  Object.fromEntries(
    [...block(selector).matchAll(/--([\w-]+):\s*(#[0-9a-f]{6});/g)].map(
      ([, name, value]) => [name, value],
    ),
  );

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((index) => {
    const channel = parseInt(hex.slice(index, index + 2), 16) / 255;
    return channel <= 0.03928
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

const TEXT_PAIRS = [
  ["foreground", "background"],
  ["foreground-secondary", "background"],
  ["foreground-muted", "background"],
  ["foreground-muted", "muted"],
  ["link", "background"],
  ["link", "surface"],
  ["link", "tint"],
  ["foreground-secondary", "surface"],
  ["foreground-secondary", "muted"],
  ["foreground-muted", "surface"],
  ["tint-foreground", "tint-strong"],
  ["primary-foreground", "primary"],
  ["tint-foreground", "tint"],
  ["lecture-foreground", "lecture"],
  ["td-foreground", "td"],
  ["tp-foreground", "tp"],
] as const;

describe.each([":root,\n.dark", ".light"])("theme %p", (selector) => {
  const theme = tokens(selector);

  test.each(TEXT_PAIRS)("%s on %s meets WCAG AA", (fg, bg) => {
    expect(contrast(theme[fg], theme[bg])).toBeGreaterThanOrEqual(4.5);
  });

  test("strong borders meet the 3:1 non-text minimum", () => {
    expect(
      contrast(theme["border-strong"], theme.background),
    ).toBeGreaterThanOrEqual(3);
  });
});
