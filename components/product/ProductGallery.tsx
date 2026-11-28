"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Motif } from "@/components/ui/Motif";
import { imageSize } from "@/lib/media";

type Img = { url: string; alt: string; kind: "GALLERY" | "TEXTURE" | "ROOM" };

const KIND_LABEL = { GALLERY: "The carpet", TEXTURE: "Texture detail", ROOM: "In the room" } as const;

/** Desktop layout: landscapes and the lead image span both columns; portraits pair up side by side. */
function spans(images: Img[]) {
  const landscape = images.map((img) => {
    const s = imageSize(img.url);
    return s ? s.width > s.height : false;
  });
  const out: { full: boolean; landscape: boolean }[] = [];
  for (let i = 0; i < images.length; i++) {
    if (i === 0 || landscape[i]) {
      out.push({ full: true, landscape: landscape[i] });
      continue;
    }
    const nextIsPortrait = i + 1 < images.length && !landscape[i + 1];
    if (nextIsPortrait) {
      out.push({ full: false, landscape: false }, { full: false, landscape: false });
      i++;
    } else {
      out.push({ full: true, landscape: false });
    }
  }
  return out;
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">
      <path d={dir === "left" ? "M15 4 7 12l8 8" : "m9 4 8 8-8 8"} />
    </svg>
  );
}

export function ProductGallery({ images, name }: { images: Img[]; name: string }) {
  const [index, setIndex] = useState(0); // lightbox image
  const [slide, setSlide] = useState(0); // mobile carousel position
  const lightbox = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLUListElement>(null);

  const count = images.length;
  const go = useCallback((n: number) => setIndex((n + count) % count), [count]);

  useEffect(() => {
    const el = lightbox.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (!el.open) return;
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index]);

  if (count === 0) {
    return <Motif className="aspect-[4/5] w-full" seed={1} label={`${name} — photography forthcoming`} />;
  }

  const open = (i: number) => {
    setIndex(i);
    lightbox.current?.showModal();
  };
  const layout = spans(images);
  const current = images[index];

  return (
    <div className="min-w-0">
      {/* Mobile & tablet: swipeable carousel */}
      <div className="relative -mx-5 sm:-mx-8 lg:hidden">
        <ul
          ref={track}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
          aria-label={`${name} images`}
          onScroll={(e) => {
            const t = e.currentTarget;
            setSlide(Math.round(t.scrollLeft / t.clientWidth));
          }}
        >
          {images.map((img, i) => (
            <li key={img.url} className="w-full shrink-0 snap-center" aria-label={`Image ${i + 1} of ${count}`}>
              <button type="button" onClick={() => open(i)} className="relative block aspect-[4/5] w-full bg-bone" aria-label={`Open image ${i + 1} full screen: ${KIND_LABEL[img.kind]}`}>
                <Image src={img.url} alt={img.alt} fill priority={i === 0} sizes="100vw" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
        {count > 1 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-4 flex items-center justify-center gap-2" aria-hidden="true">
            {images.map((img, i) => (
              <span key={img.url} className={`h-[3px] rounded-full transition-all duration-500 ease-luxe ${i === slide ? "w-6 bg-ivory" : "w-3 bg-ivory/50"}`} />
            ))}
          </div>
        )}
        <span className="label absolute right-4 top-4 bg-ivory/85 px-2.5 py-1 text-[0.6rem] text-ink backdrop-blur" aria-hidden="true">
          {slide + 1} / {count}
        </span>
      </div>

      {/* Desktop: editorial grid, each photograph at its own proportions */}
      <ul className="hidden grid-cols-2 gap-3 lg:grid" aria-label={`${name} images`}>
        {images.map((img, i) => {
          const { full, landscape } = layout[i];
          const size = imageSize(img.url);
          return (
            <li key={img.url} className={full ? "col-span-2" : ""}>
              <button
                type="button"
                onClick={() => open(i)}
                className="group relative block w-full cursor-zoom-in overflow-hidden bg-bone"
                style={{ aspectRatio: size ? `${size.width} / ${size.height}` : landscape ? "3 / 2" : "4 / 5" }}
                aria-label={`Open image ${i + 1} full screen: ${KIND_LABEL[img.kind]}`}
              >
                <Image
                  src={img.url}
                  alt={img.alt}
                  fill
                  priority={i === 0}
                  sizes={full ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 29vw, 50vw"}
                  className="object-cover transition-transform duration-[1.4s] ease-luxe group-hover:scale-[1.025]"
                />
                <span className="label absolute bottom-4 left-4 bg-ivory/85 px-2.5 py-1 text-[0.58rem] text-ink opacity-0 backdrop-blur transition-opacity duration-500 group-hover:opacity-100">
                  {KIND_LABEL[img.kind]}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Full-screen viewer */}
      <dialog
        ref={lightbox}
        aria-label={`${name} — image ${index + 1} of ${count}`}
        className="on-dark h-[100dvh] max-h-none w-screen max-w-none bg-obsidian p-0 text-ivory backdrop:bg-obsidian"
        onClick={(e) => e.target === e.currentTarget && lightbox.current?.close()}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <p className="label text-sandstone/80">
              {name} <span className="mx-3 text-sandstone/40">·</span> {KIND_LABEL[current.kind]}
            </p>
            <div className="flex items-center gap-6">
              <p className="label tabular-nums text-sandstone/80">
                {index + 1} / {count}
              </p>
              <button type="button" onClick={() => lightbox.current?.close()} className="p-2 text-3xl leading-none" aria-label="Close">
                ×
              </button>
            </div>
          </div>
          <div className="relative min-h-0 flex-1" onClick={(e) => e.target === e.currentTarget && lightbox.current?.close()}>
            <Image
              key={current.url}
              src={current.url}
              alt={current.alt}
              fill
              sizes="100vw"
              className="animate-fade-up object-contain"
            />
            {count > 1 && (
              <>
                <button type="button" onClick={() => go(index - 1)} className="absolute left-2 top-1/2 -translate-y-1/2 p-4 text-ivory/80 hover:text-ivory sm:left-6" aria-label="Previous image">
                  <Chevron dir="left" />
                </button>
                <button type="button" onClick={() => go(index + 1)} className="absolute right-2 top-1/2 -translate-y-1/2 p-4 text-ivory/80 hover:text-ivory sm:right-6" aria-label="Next image">
                  <Chevron dir="right" />
                </button>
              </>
            )}
          </div>
          {count > 1 && (
            <ul className="no-scrollbar flex justify-center gap-2 overflow-x-auto px-5 py-4" aria-label="Choose image">
              {images.map((img, i) => (
                <li key={img.url} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show image ${i + 1}`}
                    aria-current={i === index}
                    className={`relative block h-14 w-12 overflow-hidden transition-opacity ${i === index ? "opacity-100 outline outline-1 outline-offset-2 outline-gold" : "opacity-45 hover:opacity-80"}`}
                  >
                    <Image src={img.url} alt="" fill sizes="48px" className="object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </dialog>
    </div>
  );
}
