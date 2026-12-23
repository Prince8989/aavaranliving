// Real AAVARAN catalogue. Seeded idempotently on every deploy: a product is created only if its
// slug does not exist yet, so later edits made in /admin are never overwritten.
// Prices are in minor units (cents / pence / paise). INR prices include GST and are set against the Indian
// market for hand-tufted NZ-wool rugs (Dec 2026: ~₹44–50k mass-premium, ~₹1 lakh designer, per 8 × 10 ft).
// Every size is made to order. Existing products get new sizes/INR prices via migration 20261204120000_india_prices_sizes.

import { CUSTOM_PRODUCT_NAME, CUSTOM_PRODUCT_SLUG } from "../lib/custom-design";

type CatalogueImage = { url: string; alt: string; kind: "GALLERY" | "TEXTURE" | "ROOM" };
type CatalogueVariant = { label: string; w: number; l: number; stock: number; usd: number; gbp: number; eur: number; inr: number };

export type CatalogueProduct = {
  slug: string;
  sku: string;
  name: string;
  collection: string;
  description: string;
  material: string;
  construction: string;
  colour: string;
  pattern: string;
  careInstructions: string;
  featured: boolean;
  featuredRank: number | null;
  seoTitle: string;
  seoDescription: string;
  videoUrl?: string;
  videoPoster?: string;
  images: CatalogueImage[];
  variants: CatalogueVariant[];
};

const LEAD_TIME =
  "Made to order by hand in Bhadohi, India. Each carpet takes around 45 days to complete; drying and finishing can take a little longer in humid or cold seasons.";

const CARE =
  "Vacuum regularly on a low setting without a beater bar.\nBlot spills straight away with a clean, dry cloth. Do not rub.\nRotate every few months for even wear and light exposure.\nProfessional wool-carpet cleaning only.";

// Stock is a made-to-order allowance (orders accepted before the queue is reviewed), not finished inventory.
const MADE_TO_ORDER_ALLOWANCE = 10;

type SizePrices = { usd: number; gbp: number; eur: number; inr: number };
const SIZES = [
  { label: "5 × 8 ft", w: 152, l: 244 },
  { label: "6 × 9 ft", w: 183, l: 274 },
  { label: "8 × 10 ft", w: 244, l: 305 },
  { label: "9 × 12 ft", w: 274, l: 366 },
] as const;
/** Prices in whole units, one entry per size in SIZES order. */
function sizes(prices: [SizePrices, SizePrices, SizePrices, SizePrices]): CatalogueVariant[] {
  return SIZES.map((s, i) => ({
    ...s,
    stock: MADE_TO_ORDER_ALLOWANCE,
    usd: prices[i].usd * 100,
    gbp: prices[i].gbp * 100,
    eur: prices[i].eur * 100,
    inr: prices[i].inr * 100,
  }));
}

// Agni and Neel: complex hand-carved designs. Alankar: classic border and medallion.
// USD prices = landed cost + 50% margin (see docs/PRICING.md, scripts/us-pricing.py): supplier, packing, express
// courier, US import duty (~18%, shipped DDP), payment fees and a returns allowance are all included.
const SIGNATURE_PRICES = sizes([
  { usd: 1890, gbp: 950, eur: 1090, inr: 39900 },
  { usd: 2490, gbp: 1230, eur: 1390, inr: 52900 },
  { usd: 3490, gbp: 1750, eur: 1990, inr: 74900 },
  { usd: 4490, gbp: 2290, eur: 2590, inr: 99900 },
]);
const HERITAGE_PRICES = sizes([
  { usd: 1790, gbp: 890, eur: 1040, inr: 36900 },
  { usd: 2390, gbp: 1170, eur: 1330, inr: 48900 },
  { usd: 3290, gbp: 1650, eur: 1890, inr: 69900 },
  { usd: 4290, gbp: 2190, eur: 2490, inr: 92900 },
]);

export const CATALOGUE: CatalogueProduct[] = [
  {
    slug: "agni-hand-tufted-wool-carpet",
    sku: "AAV-AGNI",
    name: "Agni",
    collection: "the-bhadohi-collection",
    description: `A sculptural statement in vermilion and black. Agni (fire, in Sanskrit) traces molten, organic forms that spill across a free-form silhouette, so the carpet reads as a piece of art on the floor rather than a rectangle. Hand-tufted in New Zealand wool and finished by hand. ${LEAD_TIME}`,
    material: "100% New Zealand wool pile",
    construction: "Hand-tufted",
    colour: "Red / Black",
    pattern: "Abstract organic, irregular shape",
    careInstructions: CARE,
    featured: true,
    featuredRank: 1,
    seoTitle: "Agni — Red & Black Organic-Shape Hand-Tufted Wool Rug, 5 × 8 to 9 × 12 ft",
    seoDescription:
      "Agni: a free-form red and black hand-tufted New Zealand wool carpet, in four sizes. Made to order by hand in Bhadohi, India. Delivered to the US, UK and Europe.",
    videoUrl: "/media/agni-film.mp4",
    videoPoster: "/media/agni-film-poster.jpg",
    images: [
      { url: "/catalogue/agni-top-down.webp", alt: "Agni carpet seen from above: red organic forms on a black free-form ground", kind: "GALLERY" },
      { url: "/catalogue/agni-full-view.webp", alt: "Agni carpet laid flat on a concrete floor, full length", kind: "GALLERY" },
      { url: "/catalogue/agni-angle.webp", alt: "Agni carpet photographed at an angle showing its irregular scalloped outline", kind: "GALLERY" },
      { url: "/catalogue/agni-wide.webp", alt: "Agni carpet, wide view of the complete design", kind: "GALLERY" },
      { url: "/catalogue/agni-texture-pile.webp", alt: "Close-up of the dense wool pile where red meets black", kind: "TEXTURE" },
      { url: "/catalogue/agni-texture-edge.webp", alt: "Close-up of the bound edge and the backing", kind: "TEXTURE" },
    ],
    variants: SIGNATURE_PRICES,
  },
  {
    slug: "alankar-hand-tufted-wool-carpet",
    sku: "AAV-ALANKAR",
    name: "Alankar",
    collection: "the-bhadohi-collection",
    description: `Quiet ornament on an ivory field. Alankar (adornment) frames a calm cream ground with a fine walnut-brown double border, scrolling corner motifs and a central filigree medallion, finished with knotted fringes at each end. A heritage composition drawn with restraint, made for light, refined rooms. Hand-tufted in New Zealand wool. ${LEAD_TIME}`,
    material: "100% New Zealand wool pile",
    construction: "Hand-tufted",
    colour: "Ivory / Walnut brown",
    pattern: "Border and central medallion",
    careInstructions: `${CARE}\nDo not pull loose fringe threads; trim them level with scissors.`,
    featured: true,
    featuredRank: 2,
    seoTitle: "Alankar — Ivory & Brown Medallion Hand-Tufted Wool Rug, 5 × 8 to 9 × 12 ft",
    seoDescription:
      "Alankar: an ivory hand-tufted New Zealand wool carpet with a walnut-brown border and filigree medallion, in four sizes. Made to order in Bhadohi, India.",
    images: [
      { url: "/catalogue/alankar-top-down.webp", alt: "Alankar carpet from above: ivory field, brown double border, scroll corners and central medallion", kind: "GALLERY" },
      { url: "/catalogue/alankar-angle.webp", alt: "Alankar carpet at an angle on a marble floor, showing the border and fringe", kind: "GALLERY" },
      { url: "/catalogue/alankar-room.webp", alt: "Alankar carpet in a light living room with linen armchairs", kind: "ROOM" },
    ],
    variants: HERITAGE_PRICES,
  },
  {
    slug: "neel-hand-tufted-wool-carpet",
    sku: "AAV-NEEL",
    name: "Neel",
    collection: "the-bhadohi-collection",
    description: `A study in blue. Neel (indigo) layers midnight, ocean and sky-blue fields in sweeping arcs, drawn together by fine ivory lines that run across the carpet like currents. Contemporary and calm, it anchors a living room without overpowering it. Hand-tufted in New Zealand wool and trimmed by hand along every line. ${LEAD_TIME}`,
    material: "100% New Zealand wool pile",
    construction: "Hand-tufted",
    colour: "Navy / Blue / Ivory",
    pattern: "Abstract contemporary arcs",
    careInstructions: CARE,
    featured: true,
    featuredRank: 3,
    seoTitle: "Neel — Navy & Blue Abstract Hand-Tufted Wool Rug, 5 × 8 to 9 × 12 ft",
    seoDescription:
      "Neel: a navy, blue and ivory abstract hand-tufted New Zealand wool carpet, in four sizes. Made to order by hand in Bhadohi, India. Delivered to the US, UK and Europe.",
    videoUrl: "/media/neel-film.mp4",
    videoPoster: "/media/neel-film-poster.jpg",
    images: [
      { url: "/catalogue/neel-angle.webp", alt: "Neel carpet at an angle: navy, ocean and sky-blue arcs separated by fine ivory lines", kind: "GALLERY" },
      { url: "/catalogue/neel-room.webp", alt: "Neel carpet in a living room with a beige sectional sofa and brass coffee table", kind: "ROOM" },
      { url: "/catalogue/neel-texture.webp", alt: "Close-up of the wool pile where blue fields meet an ivory line", kind: "TEXTURE" },
      { url: "/catalogue/neel-hand-finishing.webp", alt: "An artisan in Bhadohi trimming the Neel carpet by hand with shears", kind: "GALLERY" },
    ],
    variants: SIGNATURE_PRICES,
  },
];

/** Covers drawing a one-off pattern and dyeing its colours (about ₹3,000, estimated) plus duty, fees and margin. */
const CUSTOM_DESIGN_FEE_USD = 150;

/**
 * Sizes and prices for the /design page. Kept as DRAFT so it never shows as an ordinary carpet; archive it in
 * /admin/products to switch the designer off. Agni/Neel price plus CUSTOM_DESIGN_FEE_USD per size.
 */
export const DESIGNER_PRODUCT = {
  slug: CUSTOM_PRODUCT_SLUG,
  sku: "AAV-OWN",
  name: CUSTOM_PRODUCT_NAME,
  description: `A carpet made to the customer's own design, colours and size. ${LEAD_TIME}`,
  material: "100% New Zealand wool pile",
  construction: "Hand-tufted",
  careInstructions: CARE,
  variants: SIGNATURE_PRICES.map((v) => ({ ...v, usd: v.usd + CUSTOM_DESIGN_FEE_USD * 100 })),
};
