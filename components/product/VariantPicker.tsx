"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { Button } from "@/components/ui/Button";
import { formatMoney } from "@/lib/money";
import { track } from "@/lib/analytics";
import type { Currency } from "@/lib/generated/prisma/enums";

export type PickerVariant = {
  id: string;
  label: string;
  dimensions: string;
  weight: string | null;
  price: number | null;
  available: number;
};

export function VariantPicker({
  productId,
  productName,
  variants,
  currency,
  madeToOrder = false,
  deliveryBy,
}: {
  productId: string;
  productName: string;
  variants: PickerVariant[];
  currency: Currency;
  madeToOrder?: boolean;
  deliveryBy?: string;
}) {
  const firstAvailable = variants.find((v) => v.available > 0 && v.price != null) ?? variants[0];
  const [selectedId, setSelectedId] = useState(firstAvailable?.id);
  const { add, pending, error } = useCart();
  const router = useRouter();
  const selected = variants.find((v) => v.id === selectedId);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    track("view_item", { item_id: productId, item_name: productName, currency });
  }, [productId, productName, currency]);

  // Show the compact bar on small screens once the main buttons have scrolled out of view.
  useEffect(() => {
    const el = ctaRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => setShowBar(!entry.isIntersecting && entry.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!selected) return <p className="text-muted">This design is currently available by enquiry only.</p>;

  const purchasable = selected.price != null && selected.available > 0;
  const priceText = selected.price != null ? formatMoney(selected.price, currency) : "Price on request";

  return (
    <div>
      <p className="flex items-baseline gap-3" data-testid="product-price" aria-live="polite">
        <span className="font-serif text-[2.1rem] leading-none">{priceText}</span>
        {selected.price != null && <span className="label text-muted">{currency}</span>}
      </p>
      <p className="mt-2 text-xs text-muted">
        {currency === "INR"
          ? "Inclusive of GST · free insured delivery across India."
          : currency === "USD"
            ? "US import duties included · free insured shipping."
            : "Free insured shipping. Local VAT and import charges may apply on delivery."}
      </p>

      <fieldset className="mt-10">
        <legend className="label mb-4 text-ink">Size</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {variants.map((v) => (
            <label
              key={v.id}
              className={`relative cursor-pointer border px-3 py-3.5 text-center text-sm transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-walnut ${
                v.id === selectedId ? "border-obsidian bg-obsidian text-ivory" : "border-ink/20 hover:border-obsidian"
              } ${v.available === 0 ? "text-muted line-through decoration-1" : ""}`}
            >
              <input type="radio" name="variant" value={v.id} checked={v.id === selectedId} onChange={() => setSelectedId(v.id)} className="sr-only" />
              {v.label}
              {v.available === 0 && <span className="sr-only"> (unavailable)</span>}
            </label>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted">{selected.dimensions}</p>
      </fieldset>

      <p className="mt-8 flex items-center gap-2.5 text-sm" data-testid="availability">
        {selected.available > 0 ? (
          <>
            <span className="h-1.5 w-1.5 rounded-full bg-[#5E7B57]" aria-hidden="true" />
            <span>
              {selected.available <= 2 ? `Available — ${selected.available} in stock` : madeToOrder ? "Available to order — made for you by hand" : "Available"}
            </span>
          </>
        ) : (
          <span className="text-muted">This size is currently unavailable — enquire for production timelines.</span>
        )}
      </p>

      <div ref={ctaRef} className="mt-6 flex flex-col gap-3">
        <Button className="w-full" disabled={!purchasable || pending} onClick={() => add(selected.id, 1)} data-testid="add-to-bag">
          {pending ? "Adding…" : "Add to Bag"}
        </Button>
        <Button
          variant="outline"
          className="w-full"
          disabled={!purchasable || pending}
          onClick={async () => {
            const ok = await add(selected.id, 1, { openDrawer: false });
            if (ok) router.push("/cart");
          }}
        >
          Buy Now
        </Button>
      </div>
      {madeToOrder && deliveryBy && purchasable && (
        <p className="mt-4 text-sm text-muted">
          One payment. Order today for delivery around <strong className="font-medium text-ink">{deliveryBy}</strong>.
        </p>
      )}
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-800">
          {error}
        </p>
      )}

      {/* Compact purchase bar for small screens */}
      <div
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-ink/10 bg-ivory/95 backdrop-blur-md transition-transform duration-500 ease-luxe lg:hidden ${
          showBar ? "translate-y-0" : "translate-y-full"
        }`}
        aria-hidden={!showBar}
      >
        <div className="flex items-center gap-4 px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="min-w-0 flex-1">
            <p className="truncate font-serif text-lg leading-tight">{`${productName} · ${selected.label}`}</p>
            <p className="text-sm text-muted">{priceText}</p>
          </div>
          <Button className="shrink-0 px-6" tabIndex={showBar ? 0 : -1} disabled={!purchasable || pending} onClick={() => add(selected.id, 1)}>
            {pending ? "Adding…" : "Add to Bag"}
          </Button>
        </div>
      </div>
    </div>
  );
}
