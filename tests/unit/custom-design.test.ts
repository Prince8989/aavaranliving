import { describe, expect, it } from "vitest";
import { customDesignSchema, customSizeSchema, describeDesign, DESIGNS, parseCustomDesign, priceForSize } from "@/lib/custom-design";
import { feetToCm } from "@/lib/units";

const ft = feetToCm;
const points = [
  { widthCm: ft(5), lengthCm: ft(8), amount: 189000 },
  { widthCm: ft(6), lengthCm: ft(9), amount: 249000 },
  { widthCm: ft(8), lengthCm: ft(10), amount: 349000 },
  { widthCm: ft(9), lengthCm: ft(12), amount: 449000 },
];

describe("custom size pricing", () => {
  it("matches the standard price exactly at each standard size", () => {
    for (const p of points) expect(priceForSize(points, p.widthCm, p.lengthCm)).toBe(p.amount);
  });
  it("charges the smallest standard price for anything smaller, and nothing beyond the largest", () => {
    expect(priceForSize(points, ft(3), ft(3))).toBe(189000);
    expect(priceForSize(points, ft(10), ft(12))).toBeNull();
    expect(priceForSize([], ft(5), ft(8))).toBeNull();
  });
  it("never gets cheaper as the carpet grows and rounds to whole tens", () => {
    let last = 0;
    for (let w = ft(3); w <= ft(9); w += 3) {
      const a = priceForSize(points, w, ft(12))!;
      expect(a).toBeGreaterThanOrEqual(last);
      expect(a % 1000).toBe(0);
      last = a;
    }
  });
});

describe("custom design validation", () => {
  it("accepts every design's own defaults", () => {
    for (const d of DESIGNS) expect(customDesignSchema.safeParse({ design: d.id, colours: d.defaults }).success).toBe(true);
  });
  it("rejects unknown designs, unknown colours and missing colours", () => {
    expect(parseCustomDesign({ design: "nope", colours: [] })).toBeNull();
    expect(parseCustomDesign({ design: "frame", colours: ["ivory", "ivory", "url(x)"] })).toBeNull();
    expect(parseCustomDesign({ design: "frame", colours: ["ivory"] })).toBeNull();
  });
  it("describes the design in words", () => {
    expect(describeDesign({ design: "frame", colours: ["sand", "forest", "ivory"] })).toBe("Frame: Field Sand, Border Forest, Inner line Ivory");
  });
  it("orders the sides and enforces the size limits", () => {
    expect(customSizeSchema.parse({ widthCm: ft(10), lengthCm: ft(8) })).toEqual({ widthCm: ft(8), lengthCm: ft(10) });
    expect(customSizeSchema.safeParse({ widthCm: ft(2), lengthCm: ft(8) }).success).toBe(false);
    expect(customSizeSchema.safeParse({ widthCm: ft(10), lengthCm: ft(12) }).success).toBe(false);
    expect(customSizeSchema.safeParse({ widthCm: NaN, lengthCm: 200 }).success).toBe(false);
  });
});
