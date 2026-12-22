// Design-your-own carpets: options, validation and pricing. Pure (no I/O), shared by browser and server.
import { z } from "zod";
import { cmToFeetInches, feetToCm } from "@/lib/units";

export const CUSTOM_PRODUCT_SLUG = "design-your-own";
export const CUSTOM_PRODUCT_NAME = "Your Own Design";

export const PALETTE = [
  { id: "ivory", name: "Ivory", hex: "#EFE6D6" },
  { id: "sand", name: "Sand", hex: "#D3BE9C" },
  { id: "stone", name: "Stone", hex: "#A79F93" },
  { id: "charcoal", name: "Charcoal", hex: "#3A3837" },
  { id: "black", name: "Black", hex: "#191717" },
  { id: "walnut", name: "Walnut", hex: "#6B4A35" },
  { id: "terracotta", name: "Terracotta", hex: "#B5603F" },
  { id: "vermilion", name: "Vermilion", hex: "#B02A22" },
  { id: "madder", name: "Madder", hex: "#6E2028" },
  { id: "rose", name: "Dusty rose", hex: "#C99A90" },
  { id: "saffron", name: "Saffron", hex: "#CF9433" },
  { id: "olive", name: "Olive", hex: "#74713F" },
  { id: "forest", name: "Forest", hex: "#2F4A3A" },
  { id: "sage", name: "Sage", hex: "#9DAA92" },
  { id: "sky", name: "Sky", hex: "#8DB0C2" },
  { id: "ocean", name: "Ocean", hex: "#2F6485" },
  { id: "midnight", name: "Midnight", hex: "#1D2B45" },
  { id: "plum", name: "Plum", hex: "#4F3048" },
] as const;

export const colourOf = (id: string) => PALETTE.find((c) => c.id === id) ?? PALETTE[0];

export const DESIGNS = [
  { id: "currents", name: "Currents", zones: ["Ground", "Large arcs", "Small arc", "Lines"], defaults: ["midnight", "ocean", "sky", "ivory"] },
  { id: "ember", name: "Ember", zones: ["Ground", "Forms", "Inner forms"], defaults: ["black", "vermilion", "terracotta"] },
  { id: "filigree", name: "Filigree", zones: ["Field", "Border", "Medallion"], defaults: ["ivory", "walnut", "sand"] },
  { id: "frame", name: "Frame", zones: ["Field", "Border", "Inner line"], defaults: ["sand", "forest", "ivory"] },
  { id: "lattice", name: "Lattice", zones: ["Ground", "Lattice", "Centres"], defaults: ["ivory", "charcoal", "saffron"] },
  { id: "checker", name: "Checker", zones: ["First square", "Second square", "Edge"], defaults: ["ivory", "olive", "olive"] },
  { id: "bands", name: "Bands", zones: ["Wide band", "Second band", "Fine line"], defaults: ["terracotta", "rose", "ivory"] },
  { id: "artwork", name: "Your artwork", zones: [], defaults: [] },
] as const satisfies readonly { id: string; name: string; zones: readonly string[]; defaults: readonly string[] }[];

export type DesignId = (typeof DESIGNS)[number]["id"];
export const designOf = (id: string) => DESIGNS.find((d) => d.id === id);

const colourId = z.string().refine((c) => PALETTE.some((p) => p.id === c), "Choose a colour from the palette");

export const customDesignSchema = z
  .object({
    design: z.enum(DESIGNS.map((d) => d.id) as [DesignId, ...DesignId[]]),
    colours: z.array(colourId).max(6),
    notes: z.string().trim().max(500).optional(),
    artworkUrl: z.string().max(500).optional(),
  })
  .superRefine((d, ctx) => {
    if (d.colours.length !== designOf(d.design)!.zones.length) {
      ctx.addIssue({ code: "custom", path: ["colours"], message: "Choose a colour for every part of the design" });
    }
  });

export type CustomDesign = z.infer<typeof customDesignSchema>;

/** Reads a stored design. Returns null for ordinary carpets. */
export function parseCustomDesign(json: unknown): CustomDesign | null {
  if (!json) return null;
  const r = customDesignSchema.safeParse(json);
  return r.success ? r.data : null;
}

/** One-line specification, e.g. "Currents: Ground Midnight, Large arcs Ocean". Used in emails, orders and admin. */
export function describeDesign(d: CustomDesign): string {
  const meta = designOf(d.design)!;
  if (d.design === "artwork") return "Made from your own artwork";
  return `${meta.name}: ${meta.zones.map((z, i) => `${z} ${colourOf(d.colours[i]).name}`).join(", ")}`;
}

// ── Size and price ──────────────────────────────────────────────────────────

/** Limits match the largest carpet priced in docs/PRICING.md (9 × 12 ft). Larger pieces go to a bespoke enquiry. */
export const SIZE_LIMITS = { minCm: feetToCm(3), maxWidthCm: feetToCm(9), maxLengthCm: feetToCm(12) } as const;

export const customSizeSchema = z
  .object({ widthCm: z.number().int(), lengthCm: z.number().int() })
  .transform((s) => ({ widthCm: Math.min(s.widthCm, s.lengthCm), lengthCm: Math.max(s.widthCm, s.lengthCm) }))
  .superRefine((s, ctx) => {
    if (s.widthCm < SIZE_LIMITS.minCm) ctx.addIssue({ code: "custom", message: "The smallest side we make is 3 ft." });
    else if (s.widthCm > SIZE_LIMITS.maxWidthCm || s.lengthCm > SIZE_LIMITS.maxLengthCm)
      ctx.addIssue({ code: "custom", message: "The largest size available online is 9 × 12 ft. For anything larger, send us a bespoke enquiry." });
  });

export type PricePoint = { widthCm: number; lengthCm: number; amount: number };

/**
 * Price by area, between the standard sizes set in /admin. Anything smaller than the smallest standard size costs the
 * same as it. Rounded up to the next 10 currency units and never above the next standard size.
 */
export function priceForSize(points: PricePoint[], widthCm: number, lengthCm: number): number | null {
  const pts = points.map((p) => ({ area: p.widthCm * p.lengthCm, amount: p.amount })).sort((a, b) => a.area - b.area);
  if (pts.length === 0) return null;
  const area = widthCm * lengthCm;
  if (area <= pts[0].area) return pts[0].amount;
  const hi = pts.findIndex((p) => p.area >= area);
  if (hi === -1) return null;
  const a = pts[hi - 1];
  const b = pts[hi];
  const raw = a.amount + ((b.amount - a.amount) * (area - a.area)) / (b.area - a.area);
  return Math.min(b.amount, Math.ceil(raw / 1000) * 1000);
}

export function customSizeLabel(widthCm: number, lengthCm: number): string {
  return `${cmToFeetInches(widthCm)} × ${cmToFeetInches(lengthCm)}`;
}
