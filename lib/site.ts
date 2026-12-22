// Business configuration. Each value can be overridden with the environment variable named beside it.

const env = process.env;

export const site = {
  name: "AAVARAN",
  devanagari: "आवरण",
  parent: "MATRIKAVA GLOBAL",
  parentUrl: "https://www.matrikavaglobal.com",
  tagline: "The Art of Belonging.",
  statement: "Rooted in India. Crafted for the World.",
  url: (env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  supportEmail: env.NEXT_PUBLIC_SUPPORT_EMAIL || "princekumardubey@matrikavaglobal.com",
  legalName: env.BUSINESS_LEGAL_NAME || "Matrikava Global",
  legalAddress: env.BUSINESS_ADDRESS || "AVS Orchard, Sector 77, Noida, U.P. 201306, India",
  social: {
    instagram: env.NEXT_PUBLIC_INSTAGRAM_URL || null,
    pinterest: env.NEXT_PUBLIC_PINTEREST_URL || null,
  },
} as const;

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Sample products are visible in development, and in production only if explicitly allowed (e.g. staging). */
export function sampleProductsVisible() {
  return process.env.NODE_ENV !== "production" || process.env.ALLOW_SAMPLE_PRODUCTS === "true";
}
