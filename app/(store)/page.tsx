import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { CarpetPreview } from "@/components/design/CarpetPreview";
import { OrderSteps } from "@/components/design/OrderSteps";
import { DESIGNS } from "@/lib/custom-design";
import { LEAD_TIME_DAYS } from "@/lib/lead-time";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/ui/JsonLd";
import { getCollectionsWithProducts, getShowcaseProducts } from "@/lib/catalog";
import { getContent } from "@/lib/content";
import { db } from "@/lib/db";
import { EDITORIAL, isLandscape } from "@/lib/media";
import { formatMoney } from "@/lib/money";
import { uploadsAvailable } from "@/lib/storage";
import { getCurrency } from "@/lib/preferences";
import { absoluteUrl, site } from "@/lib/site";
import { excerpt } from "@/lib/format-words";

export const metadata = { alternates: { canonical: "/" } };

const CRAFT_POINTS = [
  { title: "Fibre", text: "Wool, silk, cotton and plant fibres — each chosen for how it feels, wears and holds colour." },
  { title: "Technique", text: "Hand-knotting, hand-tufting and flat-weaving each give a carpet a distinct character and life." },
  { title: "Texture", text: "Pile height, finish and surface carving shape how light falls across a carpet." },
  { title: "Workmanship", text: "Small variations of tone and line are the signature of work made by hand." },
];

export default async function HomePage() {
  const currency = await getCurrency();
  const [hero, philosophy, craft, bespoke, collections, showcase, articles] = await Promise.all([
    getContent("hero"),
    getContent("philosophy"),
    getContent("craft"),
    getContent("bespoke"),
    getCollectionsWithProducts(),
    getShowcaseProducts(currency, 3),
    db.journalArticle.findMany({ where: { status: "PUBLISHED" }, orderBy: { publishedAt: "desc" }, take: 3 }),
  ]);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "AAVARAN",
          url: site.url,
          logo: absoluteUrl("/icon.svg"),
          parentOrganization: { "@type": "Organization", name: site.parent, url: site.parentUrl },
          slogan: site.tagline,
        }}
      />

      {/* Hero */}
      <section className="on-dark relative -mt-20 flex min-h-[100svh] items-end overflow-hidden bg-obsidian text-ivory">
        <Image
          src={EDITORIAL.hero.url}
          alt={EDITORIAL.hero.alt}
          fill
          priority
          sizes="100vw"
          className="animate-slow-zoom object-cover object-[50%_70%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/30 to-obsidian/55" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/70 via-obsidian/20 to-transparent" aria-hidden="true" />
        <div className="container-site relative pb-16 pt-40 sm:pb-24">
          <div className="max-w-4xl animate-fade-up">
            <Eyebrow dark>{hero.eyebrow}</Eyebrow>
            <h1 className="mt-8 text-display text-ivory">{hero.headline}</h1>
            <p className="mt-8 max-w-xl text-[1.0625rem] leading-[1.8] text-sandstone/90 sm:text-lg">{hero.subheading}</p>
            <div className="mt-12 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/collections" variant="light">
                Explore the Collection
              </ButtonLink>
              <ButtonLink href="/design" variant="outline-light">
                Design Your Own
              </ButtonLink>
            </div>
          </div>
          <div className="mt-16 hidden items-end justify-between border-t border-ivory/15 pt-6 sm:flex">
            <p className="label text-sandstone/75">Hand-tufted in Bhadohi, India</p>
            <p className="label text-sandstone/75">New Zealand wool · Made to order</p>
            <p className="label text-sandstone/75">Around {LEAD_TIME_DAYS} days to your door</p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="container-site py-28 lg:py-44">
        <div className="grid items-center gap-20 lg:grid-cols-12 lg:gap-12">
          <Reveal className="relative lg:col-span-6">
            <div className="relative aspect-[4/5] w-[86%] overflow-hidden bg-bone">
              <Image src={EDITORIAL.philosophy.url} alt={EDITORIAL.philosophy.alt} fill sizes="(min-width: 1024px) 42vw, 86vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-12 right-0 aspect-[3/4] w-[42%] overflow-hidden border-[10px] border-ivory bg-bone shadow-[0_30px_60px_-30px_rgba(27,22,19,0.45)]">
              <Image src={EDITORIAL.philosophyDetail.url} alt={EDITORIAL.philosophyDetail.alt} fill sizes="(min-width: 1024px) 20vw, 42vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-5 lg:col-start-8">
            <p className="font-serif text-[5.5rem] leading-none text-gold/70" aria-hidden="true">
              {site.devanagari}
            </p>
            <div className="mt-8">
              <SectionHeading align="left" eyebrow="Our Philosophy" title={philosophy.headline} />
            </div>
            <div className="mt-8 space-y-5 text-[1.0625rem] leading-[1.85] text-muted">
              {philosophy.body.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <div className="mt-10">
              <ButtonLink href="/our-story" variant="ghost">
                Read our story <span aria-hidden="true">→</span>
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Signature pieces */}
      {showcase.length > 0 && (
        <section className="border-t hairline bg-bone/60 py-28 lg:py-40">
          <div className="container-site">
            <Reveal>
              <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
                <SectionHeading align="left" eyebrow="Signature Pieces" title="Each one drawn, tufted and finished by hand" />
                <ButtonLink href="/collections/all" variant="ghost">
                  View all carpets <span aria-hidden="true">→</span>
                </ButtonLink>
              </div>
            </Reveal>

            <div className="mt-20 space-y-28 lg:mt-28 lg:space-y-40">
              {showcase.map((p, i) => {
                const main = p.images[0];
                const second = p.images.find((img) => img.kind === "ROOM" && img !== main) ?? p.images.find((img) => img.kind === "TEXTURE") ?? p.images[1];
                const wide = isLandscape(main?.url);
                const reverse = i % 2 === 1;
                return (
                  <Reveal key={p.id}>
                    <article className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10" data-testid="featured-product">
                      <Link
                        href={`/products/${p.slug}`}
                        className={`group relative block ${wide ? "lg:col-span-7" : "lg:col-span-6"} ${reverse ? `lg:order-2 ${wide ? "lg:col-start-6" : "lg:col-start-7"}` : ""}`}
                        aria-label={`${p.name} — view the carpet`}
                      >
                        <div className={`relative overflow-hidden bg-sandstone ${wide ? "aspect-[4/5] sm:aspect-[3/2]" : "aspect-[4/5]"}`}>
                          {main && (
                            <Image
                              src={main.url}
                              alt={main.alt}
                              fill
                              sizes="(min-width: 1024px) 55vw, 100vw"
                              className="object-cover transition-transform duration-[1.6s] ease-luxe group-hover:scale-[1.03]"
                            />
                          )}
                        </div>
                        {second && (
                          <div
                            className={`absolute -bottom-10 hidden aspect-[3/4] w-[32%] overflow-hidden border-[8px] border-ivory bg-sandstone shadow-[0_30px_60px_-30px_rgba(27,22,19,0.5)] sm:block ${
                              reverse ? "-left-6" : "-right-6"
                            }`}
                          >
                            <Image src={second.url} alt="" fill sizes="20vw" className="object-cover" />
                          </div>
                        )}
                      </Link>
                      <div className={`lg:col-span-4 ${reverse ? "lg:order-1 lg:col-start-1" : "lg:col-start-9"}`}>
                        <p className="numeral">No. {String(i + 1).padStart(2, "0")}</p>
                        {p.collection && <p className="label mt-6 text-walnut">{p.collection}</p>}
                        <h3 className="mt-3 font-serif text-6xl leading-none sm:text-7xl">{p.name}</h3>
                        {p.colour && <p className="mt-4 font-serif text-xl italic text-muted">{p.colour.replace(/\s*\/\s*/g, " & ")}</p>}
                        <p className="mt-7 leading-[1.85] text-muted">{excerpt(p.description, 2)}</p>
                        <dl className="mt-8 grid grid-cols-2 gap-y-4 border-t hairline pt-6 text-sm">
                          {p.sizeLabel && (
                            <div>
                              <dt className="label text-[0.6rem] text-muted">Size</dt>
                              <dd className="mt-1">{p.sizeLabel}</dd>
                            </div>
                          )}
                          <div>
                            <dt className="label text-[0.6rem] text-muted">Price</dt>
                            <dd className="mt-1">
                              {p.fromPrice != null ? `${p.multiplePrices ? "From " : ""}${formatMoney(p.fromPrice, p.currency)}` : "Price on request"}
                            </dd>
                          </div>
                          {p.construction && (
                            <div>
                              <dt className="label text-[0.6rem] text-muted">Technique</dt>
                              <dd className="mt-1">{p.construction}</dd>
                            </div>
                          )}
                          {p.material && (
                            <div>
                              <dt className="label text-[0.6rem] text-muted">Material</dt>
                              <dd className="mt-1">{p.material.replace(/ pile$/i, "")}</dd>
                            </div>
                          )}
                        </dl>
                        <div className="mt-10">
                          <ButtonLink href={`/products/${p.slug}`} variant="outline">
                            Discover {p.name}
                          </ButtonLink>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Ordering */}
      <section className="border-t hairline py-24 lg:py-32" aria-labelledby="ordering-heading">
        <div className="container-site">
          <Reveal>
            <h2 id="ordering-heading" className="mb-14 max-w-2xl text-display-sm">From your order to your floor in around {LEAD_TIME_DAYS} days</h2>
            <OrderSteps />
          </Reveal>
        </div>
      </section>

      {/* In the home */}
      <section className="on-dark relative flex min-h-[85vh] items-center overflow-hidden bg-obsidian text-ivory">
        <Image src={EDITORIAL.room.url} alt={EDITORIAL.room.alt} fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/85 via-obsidian/45 to-transparent" aria-hidden="true" />
        <div className="container-site relative py-28">
          <Reveal className="max-w-xl">
            <Eyebrow dark>In the Home</Eyebrow>
            <h2 className="mt-7 text-display-sm text-ivory">The foundation of a room</h2>
            <p className="mt-7 text-[1.0625rem] leading-[1.85] text-sandstone/90">
              A carpet gathers the elements of a space — furniture, light, colour — into one composition. It sets the tone for conversations,
              celebrations and quiet mornings alike.
            </p>
            <div className="mt-10">
              <ButtonLink href="/collections/all" variant="outline-light">
                View the carpets
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="py-28 lg:py-44">
        <div className="container-site grid gap-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading align="left" eyebrow="The Craft" title={craft.headline} intro={craft.body} />
            <ol className="mt-14 border-t hairline">
              {CRAFT_POINTS.map((c, i) => (
                <li key={c.title} className="grid grid-cols-[3rem_1fr] gap-4 border-b hairline py-6">
                  <span className="numeral">0{i + 1}</span>
                  <div>
                    <h3 className="font-serif text-2xl">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-12">
              <ButtonLink href="/the-craft">Explore the craft</ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={150} className="grid grid-cols-2 items-start gap-4 sm:gap-6 lg:col-span-6 lg:col-start-7">
            <figure className="mt-16">
              <div className="relative aspect-[3/4] overflow-hidden bg-sandstone">
                <Image src={EDITORIAL.artisan.url} alt={EDITORIAL.artisan.alt} fill sizes="(min-width: 1024px) 24vw, 50vw" className="object-cover" />
              </div>
              <figcaption className="mt-4 text-xs leading-relaxed text-muted">Hand-finishing in Bhadohi — every line is trimmed with shears.</figcaption>
            </figure>
            <figure>
              <video
                className="aspect-[9/16] w-full bg-obsidian object-cover"
                src={EDITORIAL.film.url}
                poster={EDITORIAL.film.poster}
                controls
                muted
                loop
                playsInline
                preload="none"
                aria-label="Film: the making of the Agni carpet"
              />
              <figcaption className="mt-4 text-xs leading-relaxed text-muted">Film — the making of Agni.</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Collections */}
      {collections.length > 0 && (
        <section className="on-dark bg-obsidian py-28 text-ivory lg:py-36">
          <div className="container-site">
            <Reveal>
              <SectionHeading dark eyebrow="The Collections" title={collections.length === 1 ? "Begin with Bhadohi" : "The collections"} />
            </Reveal>
            <div className={`mt-16 grid gap-6 ${collections.length === 1 ? "" : collections.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
              {collections.map((c, i) => (
                <Reveal key={c.id} delay={i * 100}>
                  <Link href={`/collections/${c.slug}`} className="group relative block overflow-hidden">
                    <div className={`relative ${collections.length === 1 ? "aspect-[4/5] sm:aspect-[21/9]" : "aspect-[3/4]"}`}>
                      <Image
                        src={c.image ?? EDITORIAL.hero.url}
                        alt=""
                        fill
                        sizes={collections.length === 1 ? "100vw" : "33vw"}
                        className="object-cover transition-transform duration-[1.6s] ease-luxe group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-end sm:p-12">
                        <div>
                          <p className="label text-gold">
                            {c.productCount} {c.productCount === 1 ? "piece" : "pieces"}
                          </p>
                          <h3 className="mt-3 font-serif text-4xl sm:text-5xl">{c.name}</h3>
                          {c.tagline && <p className="mt-3 max-w-md font-serif text-lg italic text-sandstone/85">{c.tagline}</p>}
                        </div>
                        <span className="label link-draw text-ivory">Explore the collection →</span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bespoke */}
      <section className="container-site py-28 lg:py-44">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5 lg:col-start-1">
            <SectionHeading align="left" eyebrow="Bespoke" title={bespoke.headline} intro={bespoke.body} />
            <ul className="mt-10 border-t hairline text-[0.95rem]">
              {[uploadsAvailable() ? "Choose a design, or upload your own" : "Choose a design to start from", "Set every colour yourself", "Any size from 3 × 3 ft to 9 × 12 ft"].map((t, i) => (
                <li key={t} className="flex items-baseline gap-5 border-b hairline py-4">
                  <span className="numeral text-base">0{i + 1}</span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <ButtonLink href="/design">Design your carpet</ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-6 lg:col-start-7">
            <ul className="grid grid-cols-3 gap-4 bg-bone p-6 sm:gap-7 sm:p-10">
              {DESIGNS.filter((d) => d.zones.length > 0).slice(0, 6).map((d) => (
                <li key={d.id}>
                  <Link href={`/design?start=${d.id}`} className="group block" aria-label={`Start with ${d.name}`}>
                    <CarpetPreview
                      design={{ design: d.id, colours: [...d.defaults] }}
                      className="w-full shadow-[0_18px_36px_-20px_rgba(27,22,19,0.6)] transition-transform duration-700 ease-luxe group-hover:-translate-y-1"
                    />
                    <span className="mt-3 block text-sm">{d.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Journal */}
      {articles.length > 0 && (
        <section className="border-t hairline bg-bone/60 py-28 lg:py-36">
          <div className="container-site">
            <Reveal>
              <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
                <SectionHeading align="left" eyebrow="Journal" title="Notes on carpets and the home" />
                <ButtonLink href="/journal" variant="ghost">
                  All stories <span aria-hidden="true">→</span>
                </ButtonLink>
              </div>
            </Reveal>
            <div className="mt-16 grid border-t hairline md:grid-cols-3">
              {articles.map((a, i) => (
                <Reveal key={a.id} delay={i * 100} className={`border-b hairline md:border-b-0 ${i > 0 ? "md:border-l" : ""}`}>
                  <Link href={`/journal/${a.slug}`} className="group flex h-full flex-col py-10 md:px-10 md:first:pl-0">
                    <div className="flex items-baseline justify-between">
                      <span className="numeral">0{i + 1}</span>
                      {a.topic && <span className="label text-walnut">{a.topic}</span>}
                    </div>
                    <h3 className="mt-10 font-serif text-[1.9rem] leading-[1.15] transition-colors group-hover:text-walnut">{a.title}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted">{a.excerpt}</p>
                    <span className="label mt-auto pt-10 text-ink">
                      <span className="link-draw">Read</span> →
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
