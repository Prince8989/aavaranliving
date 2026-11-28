import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getCollectionsWithProducts } from "@/lib/catalog";
import { Motif } from "@/components/ui/Motif";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Collections",
  description: "Explore AAVARAN's carpet collections — premium hand-tufted carpets made by hand in Bhadohi, India, inspired by India's textile traditions.",
  alternates: { canonical: "/collections" },
};

export default async function CollectionsPage() {
  const collections = await getCollectionsWithProducts();
  return (
    <div className="pb-28 pt-20 lg:pb-40 lg:pt-28">
      <div className="container-site">
        <SectionHeading
          as="h1"
          eyebrow="The Collections"
          title="Carpets made to belong"
          intro="Each collection interprets India's textile heritage in its own language — from quiet ornament to sculptural statement pieces."
        />
      </div>
      <div className="container-site mt-20 space-y-28 lg:mt-28 lg:space-y-40">
        {collections.map((c, i) => (
          <Reveal key={c.id}>
            <article className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
              <Link
                href={`/collections/${c.slug}`}
                className={`group block overflow-hidden lg:col-span-7 ${i % 2 ? "lg:order-2 lg:col-start-6" : ""}`}
                aria-label={`Explore ${c.name}`}
              >
                {c.image ? (
                  <div className="relative aspect-[4/5] w-full sm:aspect-[5/4]">
                    <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-luxe group-hover:scale-[1.03]" />
                  </div>
                ) : (
                  <Motif className="aspect-[5/4] w-full" tone={i % 2 ? "walnut" : "dark"} seed={i + 3} label={`${c.name} — photography forthcoming`} />
                )}
              </Link>
              <div className={`lg:col-span-4 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-9"}`}>
                <p className="numeral">Collection {String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-5 font-serif text-5xl leading-[1.02] sm:text-6xl">{c.name}</h2>
                {c.tagline && <p className="mt-5 font-serif text-xl italic text-walnut">{c.tagline}</p>}
                {c.description && <p className="mt-6 leading-[1.85] text-muted">{c.description}</p>}
                <p className="label mt-8 text-muted">
                  {c.productCount} {c.productCount === 1 ? "piece" : "pieces"}
                </p>
                <div className="mt-8">
                  <ButtonLink href={`/collections/${c.slug}`} variant="outline">
                    Explore {c.name.replace(/^The /, "")}
                  </ButtonLink>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <div className="container-site mt-28 flex flex-col items-center text-center lg:mt-40">
        <Eyebrow className="justify-center">Every piece, in one place</Eyebrow>
        <div className="mt-8">
          <ButtonLink href="/collections/all">View all carpets</ButtonLink>
        </div>
      </div>
    </div>
  );
}
