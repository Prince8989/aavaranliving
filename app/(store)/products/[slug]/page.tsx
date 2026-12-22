import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { getProductBySlug, getRedirectForSlug, getRelatedProducts } from "@/lib/catalog";
import { availabilityMap } from "@/lib/inventory";
import { getCurrency } from "@/lib/preferences";
import { formatDimensions, formatWeight } from "@/lib/units";
import { absoluteUrl } from "@/lib/site";
import { estimatedDelivery, formatDeliveryDate, LEAD_TIME_DAYS } from "@/lib/lead-time";
import { sentences } from "@/lib/format-words";
import { EDITORIAL, imageSize } from "@/lib/media";
import { ProductGallery } from "@/components/product/ProductGallery";
import { VariantPicker } from "@/components/product/VariantPicker";
import { ProductGrid } from "@/components/product/ProductCard";
import { JsonLd } from "@/components/ui/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PaymentMethods } from "@/components/ui/PaymentMethods";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProductBySlug(slug);
  if (!p) return {};
  const img = p.images[0];
  return {
    title: p.seoTitle ?? p.name,
    description: p.seoDescription ?? p.description.slice(0, 155),
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { title: p.name, description: p.description.slice(0, 155), images: img ? [{ url: img.url, alt: img.alt }] : undefined },
    robots: p.isSample ? { index: false, follow: false } : undefined,
  };
}

const PROCESS = [
  { title: "Drawn", text: "The design is drawn full-size onto the base cloth, line by line." },
  { title: "Tufted", text: "Wool is punched through by hand, colour by colour, to build the pile." },
  { title: "Backed", text: "A backing is laid and bonded so the carpet holds its shape for years." },
  { title: "Finished", text: "Every contour is sheared and carved by hand until the lines read cleanly." },
];

const ICON = {
  shield: "M12 3l8 3v5.5c0 4.6-3.3 8-8 9.5-4.7-1.5-8-4.9-8-9.5V6l8-3Zm-3.5 9 2.5 2.5 4.5-5",
  hand: "M8 13V5.5a1.5 1.5 0 0 1 3 0V12m0-6.5v-1a1.5 1.5 0 0 1 3 0V12m0-6a1.5 1.5 0 0 1 3 0v6m0-3.5a1.5 1.5 0 0 1 3 0V15a7 7 0 0 1-7 7h-1.2a7 7 0 0 1-5.6-2.8L3.4 15.6a1.6 1.6 0 0 1 2.5-2L8 15.5",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4.5l3 2",
  fibre: "M4 20c4-1 7-4 8-8s4-7 8-8M4 14c3-1 5-3 6-6M14 20c1-3 3-5 6-6",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-9-9h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z",
};

function LineIcon({ d }: { d: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-walnut">
      <path d={d} />
    </svg>
  );
}

function Spec({ label, value }: { label: string; value: string | null | undefined }) {
  if (!value) return null;
  return (
    <div className="grid grid-cols-[8.5rem_1fr] gap-4 border-b hairline py-3.5 text-sm">
      <dt className="text-muted">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function Fold({ title, children, open = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details className="group border-b hairline" open={open}>
      <summary className="flex cursor-pointer list-none items-center justify-between py-5 [&::-webkit-details-marker]:hidden">
        <span className="label text-ink">{title}</span>
        <span aria-hidden="true" className="relative h-3 w-3">
          <span className="absolute left-0 top-1/2 h-px w-3 bg-ink" />
          <span className="absolute left-1/2 top-0 h-3 w-px bg-ink transition-transform duration-300 group-open:scale-y-0" />
        </span>
      </summary>
      <div className="pb-6">{children}</div>
    </details>
  );
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    const target = await getRedirectForSlug(slug);
    if (target) permanentRedirect(`/products/${target}`);
    notFound();
  }

  const currency = await getCurrency();
  const availability = await availabilityMap(product.variants.map((v) => v.id));
  const variants = product.variants.map((v) => ({
    id: v.id,
    label: v.label,
    dimensions: formatDimensions(v.lengthCm, v.widthCm),
    weight: formatWeight(v.weightGrams),
    price: v.prices.find((p) => p.currency === currency)?.amount ?? null,
    available: availability.get(v.id) ?? 0,
  }));
  const collection = product.collections[0]?.collection;
  const related = await getRelatedProducts(product.id, product.collections.map((c) => c.collectionId), currency);
  const construction = product.construction ?? "";
  const handmade = /hand/i.test(construction) || /flatweave|dhurrie|kilim/i.test(construction);
  const tufted = /tuft/i.test(construction);
  const bhadohi = /bhadohi/i.test(product.description);

  // The story is the product description; its first sentence is used as the pull quote.
  const story = sentences(product.description);
  const madeToOrder = /made to order/i.test(product.description);
  const intro = story.filter((s) => !/made to order|days to complete|drying and finishing/i.test(s));
  // Opening line sits beside the buy box; the rest of the story gets its own section below.
  const [lead, pull, ...rest] = intro;
  const subtitle = [product.colour?.replace(/\s*\/\s*/g, " & "), construction ? `${construction.toLowerCase()} ${/wool/i.test(product.material ?? "") ? "wool" : ""}`.trim() : null]
    .filter(Boolean)
    .join(" — ");

  const assurances = [
    handmade && product.countryOfOrigin ? { icon: ICON.hand, text: `Made by hand in ${bhadohi ? "Bhadohi, " : ""}${product.countryOfOrigin}` } : null,
    product.material ? { icon: ICON.fibre, text: product.material.replace(/ pile$/i, "") } : null,
    madeToOrder ? { icon: ICON.clock, text: `Made to order, at your door in around ${LEAD_TIME_DAYS} days` } : null,
    currency === "INR"
      ? { icon: ICON.globe, text: "Free insured delivery across India · prices include GST" }
      : currency === "USD"
        ? { icon: ICON.globe, text: "US duties included · free insured shipping" }
        : { icon: ICON.globe, text: "Free insured shipping · VAT payable on delivery" },
    { icon: ICON.shield, text: "Damaged or faulty on arrival? We repair, replace or refund" },
  ].filter((a): a is { icon: string; text: string } => a !== null);

  const poster = imageSize(product.videoPoster);
  const filmRatio = poster ? `${poster.width} / ${poster.height}` : "16 / 9";
  const filmPortrait = poster ? poster.height > poster.width : false;

  const usdOffers = product.variants
    .map((v) => ({ v, amount: v.prices.find((p) => p.currency === "USD")?.amount }))
    .filter((x) => x.amount != null);

  return (
    <div>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            sku: product.sku,
            description: product.description,
            image: product.images.map((i) => i.url),
            brand: { "@type": "Brand", name: "AAVARAN" },
            material: product.material ?? undefined,
            color: product.colour ?? undefined,
            countryOfOrigin: product.countryOfOrigin ?? undefined,
            offers: usdOffers.map(({ v, amount }) => ({
              "@type": "Offer",
              sku: v.sku,
              name: v.label,
              price: (amount! / 100).toFixed(2),
              priceCurrency: "USD",
              availability: (availability.get(v.id) ?? 0) > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
              url: absoluteUrl(`/products/${product.slug}`),
            })),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              ...(collection ? [{ "@type": "ListItem", position: 2, name: collection.name, item: absoluteUrl(`/collections/${collection.slug}`) }] : []),
              { "@type": "ListItem", position: collection ? 3 : 2, name: product.name, item: absoluteUrl(`/products/${product.slug}`) },
            ],
          },
        ]}
      />

      <div className="container-site pb-24 pt-6 lg:pb-32 lg:pt-10">
        <nav aria-label="Breadcrumb" className="mb-6 text-[0.7rem] uppercase tracking-[0.18em] text-muted lg:mb-10">
          <ol className="flex flex-wrap items-center gap-2.5">
            <li>
              <Link href="/" className="hover:text-ink">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            {collection && (
              <>
                <li>
                  <Link href={`/collections/${collection.slug}`} className="hover:text-ink">{collection.name}</Link>
                </li>
                <li aria-hidden="true">/</li>
              </>
            )}
            <li aria-current="page" className="text-ink">{product.name}</li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-20">
          <div className="lg:col-span-7">
            <ProductGallery images={product.images.map((i) => ({ url: i.url, alt: i.alt, kind: i.kind }))} name={product.name} />
          </div>

          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            {product.isSample && (
              <p className="label mb-5 inline-block bg-sandstone px-3 py-1.5 text-walnut">Sample product — not genuine inventory</p>
            )}
            {collection && (
              <Link href={`/collections/${collection.slug}`} className="label link-draw text-walnut">
                {collection.name}
              </Link>
            )}
            <h1 className="mt-4 font-serif text-[3.5rem] leading-[0.95] sm:text-7xl">{product.name}</h1>
            {subtitle && <p className="mt-4 font-serif text-xl italic text-muted">{subtitle}</p>}
            {lead && <p className="mt-7 max-w-lg text-[1.0625rem] leading-[1.8] text-muted">{lead}</p>}

            <div className="mt-10 border-t hairline pt-10">
              <VariantPicker productId={product.id} productName={product.name} variants={variants} currency={currency} madeToOrder={madeToOrder} deliveryBy={formatDeliveryDate(estimatedDelivery())} />
            </div>

            {assurances.length > 0 && (
              <ul className="mt-10 grid gap-x-6 gap-y-4 border-y hairline py-7 text-sm sm:grid-cols-2">
                {assurances.map((a) => (
                  <li key={a.text} className="flex items-start gap-3">
                    <LineIcon d={a.icon} />
                    <span className="leading-snug">{a.text}</span>
                  </li>
                ))}
              </ul>
            )}

            <PaymentMethods currency={currency} className="border-b hairline py-6" />

            <div className="mt-2">
              <Fold title="Details & dimensions" open>
                <dl>
                  {variants.length === 1 && <Spec label="Dimensions" value={variants[0].dimensions} />}
                  <Spec label="Material" value={product.material} />
                  <Spec label="Construction" value={product.construction} />
                  <Spec label="Country of origin" value={product.countryOfOrigin} />
                  <Spec label="Colour" value={product.colour} />
                  <Spec label="Pattern" value={product.pattern} />
                  <Spec label="Pile height" value={product.pileHeightMm ? `${product.pileHeightMm} mm (${(product.pileHeightMm / 25.4).toFixed(2)} in)` : null} />
                  <Spec label="Weight" value={variants.length === 1 ? variants[0].weight : null} />
                  <Spec label="Reference" value={product.sku} />
                </dl>
              </Fold>
              <Fold title="Delivery & duties">
                <p className="text-sm leading-relaxed text-muted">
                  {madeToOrder && `Each carpet is made for you after you order and arrives in around ${LEAD_TIME_DAYS} days. `}
                  {currency === "INR" && "Delivery anywhere in India is free and insured, and prices include GST. "}
                  {currency === "USD" && "For the United States, import duties are included in the price: there is nothing more to pay on delivery. "}
                  Shipping costs for your destination are shown in your bag before payment. For the UK and Europe, VAT and import charges
                  are not prepaid and may be payable by the recipient on delivery. See our{" "}
                  <Link href="/policies/shipping" className="underline underline-offset-4">Shipping Policy</Link>.
                </p>
              </Fold>
              {product.careInstructions && (
                <Fold title="Care">
                  <ul className="space-y-2 text-sm leading-relaxed text-muted">
                    {product.careInstructions.split("\n").filter(Boolean).map((line) => (
                      <li key={line} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.6rem] h-px w-3 shrink-0 bg-walnut/60" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </Fold>
              )}
              {handmade && (
                <Fold title="Made by hand">
                  <p className="text-sm leading-relaxed text-muted">
                    Handcrafted carpets carry natural variations in colour, texture and dimension. Slight tonal shifts (abrash) and small differences in size
                    are characteristics of handwork, not defects.
                  </p>
                </Fold>
              )}
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-4 bg-bone px-7 py-6 sm:flex-row sm:gap-6">
              <div>
                <p className="font-serif text-xl">A different size or colour?</p>
                <p className="mt-1.5 text-sm text-muted">Choose your own design, colours and size, and see the price as you go.</p>
              </div>
              <ButtonLink href="/design" variant="ghost" className="shrink-0 sm:mt-1">
                Design your own →
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>

      {/* The story */}
      {pull && (
        <section className="border-t hairline bg-bone/60 py-24 lg:py-36" aria-labelledby="story-heading">
          <div className="container-site grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-3">
              <Eyebrow>The story</Eyebrow>
              <h2 id="story-heading" className="sr-only">The story of {product.name}</h2>
            </Reveal>
            <Reveal delay={100} className="lg:col-span-8 lg:col-start-5">
              <p className="font-serif text-[1.9rem] leading-[1.25] sm:text-[2.6rem] sm:leading-[1.2]">{pull}</p>
              {rest.length > 0 && <p className="mt-10 max-w-2xl text-[1.0625rem] leading-[1.9] text-muted">{rest.join(" ")}</p>}
            </Reveal>
          </div>
        </section>
      )}

      {/* The making */}
      {tufted && (
        <section className="on-dark bg-obsidian py-24 text-ivory lg:py-36" aria-labelledby="making-heading">
          <div className="container-site grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6">
              <Eyebrow dark>The making</Eyebrow>
              <h2 id="making-heading" className="mt-7 text-display-sm text-ivory">
                From yarn to {product.name}
              </h2>
              <p className="mt-7 max-w-lg text-[1.0625rem] leading-[1.85] text-sandstone/85">
                {product.name} is drawn, tufted, backed and finished by hand by our artisans{bhadohi ? " in Bhadohi" : ""}.
              </p>
              <ol className="mt-12 grid gap-px bg-sandstone/15 sm:grid-cols-2">
                {PROCESS.map((p, i) => (
                  <li key={p.title} className="bg-obsidian p-6 sm:p-7">
                    <span className="font-serif text-lg italic text-gold">0{i + 1}</span>
                    <h3 className="mt-3 font-serif text-2xl">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-sandstone/75">{p.text}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={150} className="lg:col-span-5 lg:col-start-8">
              {product.videoUrl ? (
                <figure>
                  <video
                    className={`mx-auto block w-full bg-black object-cover ${filmPortrait ? "max-w-[24rem]" : ""}`}
                    style={{ aspectRatio: filmRatio }}
                    src={product.videoUrl}
                    poster={product.videoPoster ?? undefined}
                    controls
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-label={`Film: the making of ${product.name}`}
                  />
                  <figcaption className={`label mt-4 text-sandstone/60 ${filmPortrait ? "mx-auto max-w-[24rem]" : ""}`}>Film · {product.name} in the making</figcaption>
                </figure>
              ) : (
                <figure>
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image src={EDITORIAL.artisan.url} alt={EDITORIAL.artisan.alt} fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="label mt-4 text-sandstone/60">Hand-finishing at the workshop</figcaption>
                </figure>
              )}
            </Reveal>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="container-site py-24 lg:py-36">
          <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>{collection ? `Also from ${collection.name}` : "You may also consider"}</Eyebrow>
              <h2 className="mt-6 text-display-sm">Complete the picture</h2>
            </div>
            <ButtonLink href={collection ? `/collections/${collection.slug}` : "/collections/all"} variant="ghost">
              View the collection →
            </ButtonLink>
          </div>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
