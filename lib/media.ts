// Intrinsic sizes of the photography shipped in /public, so layouts can respect each picture's real
// proportions instead of forcing every image into one crop. Images uploaded through /admin are not
// listed here; components fall back to a portrait frame for those.

const SIZES: Record<string, [number, number]> = {
  "/catalogue/agni-angle.webp": [1500, 2000],
  "/catalogue/agni-full-view.webp": [1500, 2000],
  "/catalogue/agni-texture-edge.webp": [1500, 2000],
  "/catalogue/agni-texture-pile.webp": [1500, 2000],
  "/catalogue/agni-top-down.webp": [1500, 2000],
  "/catalogue/agni-wide.webp": [1500, 1000],
  "/catalogue/alankar-angle.webp": [1500, 836],
  "/catalogue/alankar-room.webp": [1500, 836],
  "/catalogue/alankar-top-down.webp": [1500, 2000],
  "/catalogue/neel-angle.webp": [1500, 1000],
  "/catalogue/neel-hand-finishing.webp": [1500, 2000],
  "/catalogue/neel-room.webp": [1500, 996],
  "/catalogue/neel-texture.webp": [1500, 2000],
  "/media/agni-film-poster.jpg": [720, 1280],
  "/media/making-of-agni-poster.jpg": [720, 1280],
  "/media/neel-film-poster.jpg": [1280, 720],
};

/** Width / height of a known image, or null when unknown. */
export function imageSize(url: string | null | undefined): { width: number; height: number } | null {
  if (!url) return null;
  const s = SIZES[url];
  return s ? { width: s[0], height: s[1] } : null;
}

export function isLandscape(url: string | null | undefined) {
  const s = imageSize(url);
  return s ? s.width > s.height : false;
}

/** Photography used for editorial sections of the storefront. */
export const EDITORIAL = {
  hero: { url: "/catalogue/neel-room.webp", alt: "The Neel carpet in a calm living room with a beige sofa and a brass table" },
  heroDetail: { url: "/catalogue/agni-texture-pile.webp", alt: "Close-up of dense red and black wool pile" },
  philosophy: { url: "/catalogue/alankar-top-down.webp", alt: "The Alankar carpet from above: ivory field, walnut border and filigree medallion" },
  philosophyDetail: { url: "/catalogue/neel-texture.webp", alt: "Close-up of blue wool pile meeting an ivory line" },
  room: { url: "/catalogue/alankar-room.webp", alt: "The Alankar carpet in a light room with linen armchairs" },
  artisan: { url: "/catalogue/neel-hand-finishing.webp", alt: "An artisan in Bhadohi trimming a carpet by hand with shears" },
  bespoke: { url: "/catalogue/alankar-angle.webp", alt: "The Alankar carpet on a marble floor, showing its border and fringe" },
  film: { url: "/media/making-of-agni.mp4", poster: "/media/making-of-agni-poster.jpg" },
} as const;
