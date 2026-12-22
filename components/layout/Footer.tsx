import Link from "next/link";
import { site } from "@/lib/site";
import { getCollectionsWithProducts } from "@/lib/catalog";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { CurrencySelector } from "./CurrencySelector";
import { ConsentSettingsLink } from "@/components/consent/ConsentBanner";

const HOUSE = [
  { href: "/our-story", label: "Our Story" },
  { href: "/the-craft", label: "The Craft" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

const CARE = [
  { href: "/track", label: "Track Your Order" },
  { href: "/policies/shipping", label: "Shipping Policy" },
  { href: "/policies/returns", label: "Return Policy" },
  { href: "/policies/privacy", label: "Privacy Policy" },
  { href: "/policies/terms", label: "Terms and Conditions" },
  { href: "/account", label: "Account" },
];

export async function Footer() {
  let collections: { slug: string; name: string }[] = [];
  try {
    collections = await getCollectionsWithProducts();
  } catch {
    /* the footer must render even if the catalogue is unavailable */
  }
  const cols = [
    { title: "Collections", links: [...collections.map((c) => ({ href: `/collections/${c.slug}`, label: c.name })), { href: "/collections/all", label: "All Carpets" }, { href: "/design", label: "Design Your Own" }, { href: "/bespoke", label: "Bespoke Enquiries" }] },
    { title: "The House", links: HOUSE },
    { title: "Client Care", links: CARE },
  ];

  return (
    <footer className="on-dark bg-obsidian text-sandstone">
      <div className="container-site pt-24 lg:pt-32">
        <div className="grid gap-16 border-b border-sandstone/10 pb-20 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <div>
            <h2 className="label text-gold">Letters from the house</h2>
            <p className="mt-6 max-w-md font-serif text-[2.4rem] leading-[1.1] text-ivory sm:text-5xl">
              New pieces, stories from the loom, and the occasional invitation.
            </p>
            <div className="mt-10 max-w-md">
              <NewsletterForm dark title={null} />
            </div>
          </div>
          <div className="grid gap-12 sm:grid-cols-3">
            {cols.map((col) => (
              <div key={col.title}>
                <h2 className="label mb-6 text-gold">{col.title}</h2>
                <ul className="space-y-3.5 text-[0.9rem]">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="link-draw text-sandstone/80 transition-colors hover:text-ivory">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center py-16 text-center lg:py-20">
          <p className="font-serif text-[clamp(3rem,11vw,9.5rem)] font-medium leading-none tracking-[0.3em] text-ivory/95 [padding-left:0.3em]">AAVARAN</p>
          <p className="mt-5 font-serif text-2xl text-gold">{site.devanagari}</p>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-sandstone/70">
            {site.tagline} {site.statement}
          </p>
          <p className="label mt-6 text-gold/90">
            A House of{" "}
            <a href={site.parentUrl} className="link-draw" rel="noopener">
              {site.parent}
            </a>
          </p>
          <address className="mt-8 text-sm not-italic leading-relaxed text-sandstone/70">
            {site.legalName}, {site.legalAddress}
            <br />
            <a href={`mailto:${site.supportEmail}`} className="link-draw text-sandstone">
              {site.supportEmail}
            </a>
          </address>
        </div>
      </div>
      <div className="border-t border-sandstone/10">
        <div className="container-site flex flex-col items-start justify-between gap-4 py-6 text-xs text-sandstone/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {`AAVARAN · ${site.legalName}`}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {site.social.instagram && (
              <a href={site.social.instagram} rel="noopener" className="hover:text-ivory">
                Instagram
              </a>
            )}
            {site.social.pinterest && (
              <a href={site.social.pinterest} rel="noopener" className="hover:text-ivory">
                Pinterest
              </a>
            )}
            <ConsentSettingsLink />
            <CurrencySelector light />
          </div>
        </div>
      </div>
    </footer>
  );
}
