export const NAV = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
  { href: "/design", label: "Design Your Own" },
  { href: "/our-story", label: "Our Story" },
  { href: "/the-craft", label: "The Craft" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
  { href: "/track", label: "Track Your Order" },
] as const;

/** Shown in the header bar on wide screens. Everything else is in the menu and footer. */
export const HEADER_LEFT = NAV.slice(1, 4);
export const HEADER_RIGHT = NAV.filter((n) => n.href === "/the-craft" || n.href === "/contact");
