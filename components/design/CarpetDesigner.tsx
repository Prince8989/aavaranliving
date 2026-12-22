"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { CarpetPreview } from "@/components/design/CarpetPreview";
import { Button } from "@/components/ui/Button";
import { TextArea } from "@/components/ui/Field";
import {
  colourOf, customSizeLabel, customSizeSchema, DESIGNS, PALETTE, priceForSize, type DesignId, type PricePoint,
} from "@/lib/custom-design";
import type { Currency } from "@/lib/generated/prisma/enums";
import { formatMoney } from "@/lib/money";
import { feetToCm } from "@/lib/units";

type Size = PricePoint & { id: string; label: string };
const MAX_ARTWORK_PX = 2400;

/** Shrinks large photos in the browser so uploads are quick and stay under the server limit. */
async function prepareImage(file: File): Promise<File> {
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, MAX_ARTWORK_PX / Math.max(bmp.width, bmp.height));
    if (scale === 1 && file.size < 3_000_000) return file;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.88));
    return blob ? new File([blob], "artwork.jpg", { type: "image/jpeg" }) : file;
  } catch {
    return file; // the server validates and explains the problem
  }
}

export function CarpetDesigner({
  sizes,
  currency,
  artworkEnabled,
  deliveryBy,
  initialDesign,
}: {
  sizes: Size[];
  currency: Currency;
  artworkEnabled: boolean;
  deliveryBy: string;
  initialDesign: DesignId;
}) {
  const designs = DESIGNS.filter((d) => d.id !== "artwork" || artworkEnabled);
  const [design, setDesign] = useState<DesignId>(initialDesign);
  const [colours, setColours] = useState<Record<string, string[]>>(() => Object.fromEntries(DESIGNS.map((d) => [d.id, [...d.defaults]])));
  const [zone, setZone] = useState(0);
  const [sizeId, setSizeId] = useState(sizes[Math.min(2, sizes.length - 1)].id);
  const [custom, setCustom] = useState({ wf: 7, wi: 0, lf: 10, li: 0 });
  const [notes, setNotes] = useState("");
  const [artwork, setArtwork] = useState<{ file: File; url: string } | null>(null);
  const [rights, setRights] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const { addCustom, pending, error } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const router = useRouter();

  useEffect(() => () => { if (artwork) URL.revokeObjectURL(artwork.url); }, [artwork]);

  const meta = DESIGNS.find((d) => d.id === design)!;
  const zones: readonly string[] = meta.zones;
  const chosen = colours[design];
  const isCustomSize = sizeId === "custom";
  const sizeCheck = useMemo(() => {
    const std = sizes.find((s) => s.id === sizeId);
    return customSizeSchema.safeParse(
      std ? { widthCm: std.widthCm, lengthCm: std.lengthCm } : { widthCm: feetToCm(custom.wf, custom.wi), lengthCm: feetToCm(custom.lf, custom.li) }
    );
  }, [sizes, sizeId, custom]);
  const size = sizeCheck.success ? sizeCheck.data : null;
  const price = size ? priceForSize(sizes, size.widthCm, size.lengthCm) : null;
  const sizeLabel = sizes.find((s) => s.id === sizeId)?.label ?? (size ? customSizeLabel(size.widthCm, size.lengthCm) : "Custom size");
  const preview = { design, colours: chosen, artworkUrl: design === "artwork" ? artwork?.url : undefined };

  const submit = async (buyNow: boolean) => {
    setLocalError(null);
    setSubmitted(true);
    if (!size) return;
    if (design === "artwork" && !artwork) return setLocalError("Please add an image of your design.");
    if (design === "artwork" && !rights) return setLocalError("Please confirm you have the right to use this artwork.");
    const fd = new FormData();
    fd.set("spec", JSON.stringify({ design, colours: chosen, notes }));
    fd.set("widthCm", String(size.widthCm));
    fd.set("lengthCm", String(size.lengthCm));
    if (design === "artwork" && artwork) {
      fd.set("artwork", await prepareImage(artwork.file));
      fd.set("rights", "yes");
    }
    const ok = await addCustom(fd, { openDrawer: !buyNow });
    if (ok && buyNow) router.push("/cart");
  };

  const message = localError ?? (submitted ? error : null);
  const optionCls = "relative cursor-pointer border transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-walnut";

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      {/* Preview stays in view while the choices scroll */}
      <div className="sticky top-20 z-10 -mx-5 bg-bone sm:mx-0 lg:top-28 lg:col-span-6 lg:self-start">
        <div className="flex h-[28svh] items-center justify-center p-4 lg:h-[min(72vh,44rem)] lg:p-12">
          <CarpetPreview
            design={preview}
            widthCm={size?.widthCm}
            lengthCm={size?.lengthCm}
            className="h-full max-w-full shadow-[0_24px_50px_-24px_rgba(27,22,19,0.6)]"
          />
        </div>
        <p className="flex justify-between gap-4 border-t hairline px-5 py-3 text-sm lg:px-8">
          <span>{meta.name} · {sizeLabel}</span>
          <span aria-hidden="true">{price != null ? formatMoney(price, currency) : ""}</span>
        </p>
      </div>

      <div className="space-y-12 lg:col-span-6">
        <fieldset>
          <legend className="font-serif text-3xl">Choose a design</legend>
          <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4">
            {designs.map((d) => (
              <label key={d.id} className={`${optionCls} p-2 text-center text-sm ${d.id === design ? "border-obsidian bg-white/70" : "border-ink/15 hover:border-ink/50"}`}>
                <input type="radio" name="design" value={d.id} checked={d.id === design} onChange={() => { setDesign(d.id); setZone(0); }} className="sr-only" />
                <CarpetPreview design={{ design: d.id, colours: colours[d.id], artworkUrl: d.id === "artwork" ? artwork?.url : undefined }} className="mx-auto h-24 max-w-full" />
                <span className="mt-2 block">{d.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {design === "artwork" ? (
          <div>
            <h2 className="font-serif text-3xl">Add your artwork</h2>
            <label htmlFor="artwork" className="mt-4 block text-sm text-muted">
              A photo, sketch or digital design. JPEG, PNG or WebP. It fills the carpet, so the edges may be trimmed to fit the size you choose.
            </label>
            <input
              id="artwork"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="mt-4 block w-full text-sm"
              onChange={(e) => {
                const f = e.target.files?.[0];
                setLocalError(null);
                setArtwork(f ? { file: f, url: URL.createObjectURL(f) } : null);
              }}
            />
            <label className="mt-5 flex items-start gap-3 text-sm">
              <input type="checkbox" checked={rights} onChange={(e) => setRights(e.target.checked)} className="mt-1" />
              This is my own design, or I have permission to have it made into a carpet.
            </label>
          </div>
        ) : (
          <div>
            <h2 className="font-serif text-3xl">Choose your colours</h2>
            <div role="tablist" aria-label="Parts of the design" className="mt-6 flex flex-wrap gap-2">
              {zones.map((z, i) => (
                <button
                  key={z}
                  type="button"
                  role="tab"
                  aria-selected={i === zone}
                  aria-controls="palette"
                  onClick={() => setZone(i)}
                  className={`flex items-center gap-2.5 border px-3 py-2.5 text-sm ${i === zone ? "border-obsidian bg-white/70" : "border-ink/15 hover:border-ink/50"}`}
                >
                  <span className="h-5 w-5 rounded-full border border-ink/20" style={{ background: colourOf(chosen[i]).hex }} aria-hidden="true" />
                  {z}
                </button>
              ))}
            </div>
            <div id="palette" role="tabpanel" aria-label={`Colour for ${zones[zone]}`} className="mt-5 grid grid-cols-6 gap-x-2 gap-y-4 sm:grid-cols-9">
              {PALETTE.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-label={p.name}
                  aria-pressed={chosen[zone] === p.id}
                  title={p.name}
                  onClick={() => setColours((all) => ({ ...all, [design]: all[design].map((c, i) => (i === zone ? p.id : c)) }))}
                  className={`mx-auto h-10 w-10 rounded-full border border-ink/20 ${chosen[zone] === p.id ? "ring-2 ring-obsidian ring-offset-2 ring-offset-ivory" : ""}`}
                  style={{ background: p.hex }}
                />
              ))}
            </div>
            <p className="mt-4 text-sm" aria-live="polite">
              {zones[zone]}: {colourOf(chosen[zone]).name}
            </p>
            <p className="mt-1 text-xs text-muted">Wool is dyed by hand, so the finished shade can differ slightly from your screen.</p>
          </div>
        )}

        <fieldset>
          <legend className="font-serif text-3xl">Choose your size</legend>
          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {[...sizes.map((s) => ({ id: s.id, label: s.label })), { id: "custom", label: "Custom size" }].map((s) => (
              <label key={s.id} className={`${optionCls} px-3 py-3.5 text-center text-sm ${s.id === sizeId ? "border-obsidian bg-obsidian text-ivory" : "border-ink/20 hover:border-obsidian"}`}>
                <input type="radio" name="size" value={s.id} checked={s.id === sizeId} onChange={() => setSizeId(s.id)} className="sr-only" />
                {s.label}
              </label>
            ))}
          </div>
          {isCustomSize && (
            <div className="mt-5 flex flex-wrap gap-x-8 gap-y-4">
              <FeetInches label="Width" ft={custom.wf} inch={custom.wi} max={9} onChange={(wf, wi) => setCustom({ ...custom, wf, wi })} />
              <FeetInches label="Length" ft={custom.lf} inch={custom.li} max={12} onChange={(lf, li) => setCustom({ ...custom, lf, li })} />
            </div>
          )}
          {!sizeCheck.success && (
            <p role="alert" className="mt-4 text-sm text-red-800">
              {sizeCheck.error.issues[0].message} <Link href="/bespoke" className="underline underline-offset-4">Bespoke enquiry</Link>
            </p>
          )}
        </fieldset>

        <TextArea label="Notes for the makers (optional)" name="notes" rows={3} maxLength={500} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Anything we should know about your design" />

        <div className="border-t hairline pt-8">
          <p className="flex items-baseline gap-3" data-testid="design-price" aria-live="polite">
            <span className="font-serif text-[2.4rem] leading-none">{price != null ? formatMoney(price, currency) : "Price on request"}</span>
            {price != null && <span className="label text-muted">{currency}</span>}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            One payment.{" "}
            {currency === "USD" ? "US import duties and insured shipping are included." : currency === "INR" ? "GST and insured delivery in India are included." : "Insured shipping is included. Local VAT and import charges may apply on delivery."}{" "}
            Order today for delivery around <strong className="font-medium text-ink">{deliveryBy}</strong>.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Button disabled={pending || price == null} onClick={() => submit(false)} data-testid="add-design">
              {pending ? "Adding…" : "Add to Bag"}
            </Button>
            <Button variant="outline" disabled={pending || price == null} onClick={() => submit(true)}>
              Buy Now
            </Button>
          </div>
          {message && <p role="alert" className="mt-4 text-sm text-red-800">{message}</p>}
          <p className="mt-5 text-sm text-muted">
            This carpet is made only for you, so it can&apos;t be returned for a change of mind. If it arrives damaged or not as ordered, we put it right. See our{" "}
            <Link href="/policies/returns" className="underline underline-offset-4">Return Policy</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}

function FeetInches({ label, ft, inch, max, onChange }: { label: string; ft: number; inch: number; max: number; onChange: (ft: number, inch: number) => void }) {
  const cls = "border border-ink/25 bg-white/70 px-3 py-2.5 text-sm";
  return (
    <div role="group" aria-label={label}>
      <p className="label mb-2 text-muted">{label}</p>
      <div className="flex gap-2">
        <select aria-label={`${label}, feet`} value={ft} onChange={(e) => onChange(Number(e.target.value), inch)} className={cls}>
          {Array.from({ length: max - 2 }, (_, i) => i + 3).map((n) => <option key={n} value={n}>{n} ft</option>)}
        </select>
        <select aria-label={`${label}, inches`} value={inch} onChange={(e) => onChange(ft, Number(e.target.value))} className={cls}>
          {Array.from({ length: 12 }, (_, i) => <option key={i} value={i}>{i} in</option>)}
        </select>
      </div>
    </div>
  );
}
