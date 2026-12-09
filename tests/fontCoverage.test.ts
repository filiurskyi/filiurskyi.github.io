import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { FONT_DIR } from "@/utils/fontSubset";
import { codePointCoverage } from "@/utils/og/fontCoverage";
import { decodeWoff2 } from "@/utils/woff2";

const font = (file: string) => readFileSync(join(FONT_DIR, file));

describe("codePointCoverage", () => {
  const samples = [0x41, 0x7a, 0x2026, 0x416, 0x4e2d, 0x1f600];

  it("reads a WOFF file", () => {
    const covers = codePointCoverage(font("inter-latin-400-normal.woff"));
    expect(covers(0x41)).toBe(true);
    expect(covers(0x4e2d)).toBe(false);
  });

  it("reads a plain TrueType file like the WOFF of the same font", () => {
    const woff = codePointCoverage(font("inter-latin-400-normal.woff"));
    const sfnt = codePointCoverage(
      decodeWoff2(font("inter-latin-400-normal.woff2"))
    );
    for (const codePoint of samples)
      expect(sfnt(codePoint), codePoint.toString(16)).toBe(woff(codePoint));
  });
});
