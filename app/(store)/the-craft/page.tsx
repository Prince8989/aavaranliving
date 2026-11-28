import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import Image from "next/image";
import { Motif } from "@/components/ui/Motif";

// Real photography only where it shows the technique described; other techniques keep the neutral motif.
const PHOTOS: Record<string, { url: string; alt: string }> = {
  Materials: { url: "/catalogue/neel-texture.webp", alt: "Close-up of New Zealand wool pile in blue and ivory" },
  "Hand-tufting": { url: "/catalogue/agni-texture-edge.webp", alt: "The bound edge and backing of a hand-tufted carpet" },
  "Texture & finish": { url: "/catalogue/agni-texture-pile.webp", alt: "Dense, evenly sheared wool pile where red meets black" },
  "The mark of the hand": { url: "/catalogue/neel-hand-finishing.webp", alt: "An artisan trimming a carpet by hand with shears" },
};
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "The Craft",
  description: "Materials, construction techniques, texture and workmanship — how a fine carpet is made.",
  alternates: { canonical: "/the-craft" },
};

const SECTIONS = [
  {
    title: "Materials",
    text: "Wool is the traditional foundation of a fine carpet — resilient, warm and receptive to colour. Silk adds sheen and allows fine detail; cotton gives strength to foundations and flatweaves; plant fibres such as jute bring an earthy, natural texture. Each product page lists the materials used in that carpet.",
  },
  {
    title: "Hand-knotting",
    text: "Each knot is tied individually around the warp and cut to form the pile. Locked into the foundation, the knots make a carpet that can last for generations. Knot density determines how finely a design can be drawn.",
  },
  {
    title: "Hand-tufting",
    text: "Yarn is punched through a backing with a hand-held tool and secured with a backing layer. Tufting suits bold, graphic designs and offers a more accessible route to a handmade carpet.",
  },
  {
    title: "Flatweaving",
    text: "Without pile, flatweaves such as dhurries and kilims are woven by passing weft threads tightly through the warp. Light and often reversible, they are practical and quietly beautiful.",
  },
  {
    title: "Texture & finish",
    text: "Pile height, washing, and carving — cutting the pile to different heights — change how a carpet feels and how light moves across its surface.",
  },
  {
    title: "The mark of the hand",
    text: "Handwork produces small variations in tone (abrash), line and dimension. These are not flaws but the signature of a piece made by people rather than machines.",
  },
];

export default async function CraftPage() {
  const craft = await getContent("craft");
  return (
    <>
      <section className="container-site py-24 lg:py-32">
        <SectionHeading as="h1" eyebrow="The Craft" title={craft.headline} intro={craft.body} />
      </section>
      <section className="container-site space-y-24 pb-28">
        {SECTIONS.map((s, i) => (
          <Reveal key={s.title}>
            <div className={`grid items-center gap-12 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              {PHOTOS[s.title] ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-bone">
                  <Image src={PHOTOS[s.title].url} alt={PHOTOS[s.title].alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                </div>
              ) : (
                <Motif className="aspect-[4/3] w-full" tone={i % 3 === 0 ? "dark" : i % 3 === 1 ? "walnut" : "light"} seed={i + 11} label={`${s.title} — photography forthcoming`} />
              )}
              <div className="lg:px-8">
                <p className="numeral">0{i + 1}</p>
                <h2 className="mt-4 font-serif text-4xl">{s.title}</h2>
                <p className="mt-6 text-[1.0625rem] leading-relaxed text-muted">{s.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </section>
      <section className="container-site grid items-center gap-10 pb-28 lg:grid-cols-[1fr_1.15fr] lg:gap-20" aria-labelledby="craft-film">
        <div>
          <p className="label text-walnut">In the workshop</p>
          <h2 id="craft-film" className="mt-3 font-serif text-4xl">Some creations take time to become timeless</h2>
          <p className="mt-6 max-w-md leading-relaxed text-muted">
            The design is drawn onto cloth, tufted by hand, sealed and backed, then trimmed and finished. Here is the Agni carpet on its way from frame to floor.
          </p>
          <div className="mt-8">
            <ButtonLink href="/products/agni-hand-tufted-wool-carpet" variant="ghost">
              View the Agni carpet →
            </ButtonLink>
          </div>
        </div>
        <video
          className="mx-auto block h-auto max-h-[80vh] w-auto max-w-full bg-obsidian"
          src="/media/making-of-agni.mp4"
          poster="/media/making-of-agni-poster.jpg"
          controls
          muted
          loop
          playsInline
          preload="none"
          aria-label="Film: the Agni carpet being hand-tufted and finished"
        />
      </section>
      <section className="on-dark bg-obsidian py-20 text-center text-ivory">
        <p className="font-serif text-3xl">Learn more in the Journal</p>
        <div className="mt-8">
          <ButtonLink href="/journal" variant="outline-light">
            Read the Journal
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
