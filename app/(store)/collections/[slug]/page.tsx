import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCollectionBySlug } from "@/lib/catalog";
import { CatalogListing, type SearchParams } from "@/components/product/CatalogListing";
import { JsonLd } from "@/components/ui/JsonLd";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<SearchParams> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "all") {
    return { title: "All Carpets", description: "Browse every AAVARAN carpet.", alternates: { canonical: "/collections/all" } };
  }
  const c = await getCollectionBySlug(slug);
  if (!c) return {};
  return {
    title: c.seoTitle ?? c.name,
    description: c.seoDescription ?? c.tagline ?? undefined,
    // Filter, sort and currency choices never create new canonical URLs.
    alternates: { canonical: `/collections/${c.slug}` },
  };
}

export default async function CollectionPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const collection = slug === "all" ? null : await getCollectionBySlug(slug);
  if (slug !== "all" && !collection) notFound();
  const title = collection?.name ?? "All Carpets";

  return (
    <div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Collections", item: absoluteUrl("/collections") },
            { "@type": "ListItem", position: 3, name: title, item: absoluteUrl(`/collections/${slug}`) },
          ],
        }}
      />
      <header className={collection?.image ? "on-dark relative -mt-px flex min-h-[62vh] items-end overflow-hidden bg-obsidian text-ivory" : "border-b hairline bg-bone/60"}>
        {collection?.image && (
          <>
            <Image src={collection.image} alt="" fill priority sizes="100vw" className="animate-slow-zoom object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/40 to-obsidian/30" aria-hidden="true" />
          </>
        )}
        <div className="container-site relative pb-14 pt-16 lg:pb-20 lg:pt-24">
          <nav aria-label="Breadcrumb" className={`mb-10 text-[0.7rem] uppercase tracking-[0.18em] ${collection?.image ? "text-sandstone/80" : "text-muted"}`}>
            <ol className="flex gap-2.5">
              <li>
                <Link href="/" className="hover:underline">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/collections" className="hover:underline">Collections</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className={collection?.image ? "text-ivory" : "text-ink"}>{title}</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <h1 className="text-display-sm">{title}</h1>
            {collection?.tagline && <p className={`mt-5 font-serif text-xl italic sm:text-2xl ${collection.image ? "text-sandstone" : "text-walnut"}`}>{collection.tagline}</p>}
            {collection?.description && <p className={`mt-6 max-w-2xl leading-[1.85] ${collection.image ? "text-sandstone/85" : "text-muted"}`}>{collection.description}</p>}
          </div>
        </div>
      </header>
      <div className="container-site py-16 lg:py-24">
        <CatalogListing basePath={`/collections/${slug}`} searchParams={await searchParams} collection={slug} />
      </div>
    </div>
  );
}
