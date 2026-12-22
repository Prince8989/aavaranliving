import type { Metadata } from "next";
import { CarpetDesigner } from "@/components/design/CarpetDesigner";
import { OrderSteps } from "@/components/design/OrderSteps";
import { ButtonLink } from "@/components/ui/Button";
import { designOf, type DesignId } from "@/lib/custom-design";
import { getDesignerProduct } from "@/lib/custom-variant";
import { estimatedDelivery, formatDeliveryDate, LEAD_TIME_DAYS } from "@/lib/lead-time";
import { getCurrency } from "@/lib/preferences";
import { uploadsAvailable } from "@/lib/storage";

export const metadata: Metadata = {
  title: "Design Your Own Carpet",
  description: `Choose a design, your colours and your size, or upload your own artwork. Hand-tufted in New Zealand wool in Bhadohi, India, and delivered in around ${LEAD_TIME_DAYS} days.`,
  alternates: { canonical: "/design" },
};

export default async function DesignPage({ searchParams }: { searchParams: Promise<{ start?: string }> }) {
  const [product, currency, { start }] = await Promise.all([getDesignerProduct(), getCurrency(), searchParams]);
  const sizes = (product?.variants ?? []).flatMap((v) => {
    const amount = v.prices.find((p) => p.currency === currency)?.amount;
    return amount == null ? [] : [{ id: v.id, label: v.label, widthCm: v.widthCm, lengthCm: v.lengthCm, amount }];
  });
  const artworkEnabled = uploadsAvailable();
  const wanted = designOf(start ?? "")?.id;
  const initial: DesignId = wanted && (wanted !== "artwork" || artworkEnabled) ? wanted : "currents";

  return (
    <>
      <div className="container-site pb-24 pt-14 lg:pb-32 lg:pt-20">
        <h1 className="max-w-3xl text-display-sm">Design your own carpet</h1>
        <p className="mt-5 max-w-2xl text-[1.0625rem] leading-[1.8] text-muted">
          Pick a design{artworkEnabled ? " or send us yours" : ""}, choose the colours and set the size. We make it by hand in New Zealand wool and deliver it in around {LEAD_TIME_DAYS} days.
        </p>
        <div className="mt-12">
          {sizes.length > 0 ? (
            <CarpetDesigner sizes={sizes} currency={currency} artworkEnabled={artworkEnabled} deliveryBy={formatDeliveryDate(estimatedDelivery())} initialDesign={initial} />
          ) : (
            <div className="bg-bone p-10">
              <p className="font-serif text-2xl">Online design isn&apos;t available in {currency} at the moment.</p>
              <div className="mt-6"><ButtonLink href="/bespoke">Send a bespoke enquiry</ButtonLink></div>
            </div>
          )}
        </div>
      </div>
      <section className="border-t hairline bg-bone/60 py-20 lg:py-28" aria-labelledby="steps-heading">
        <div className="container-site">
          <h2 id="steps-heading" className="mb-12 text-display-sm">What happens after you order</h2>
          <OrderSteps />
        </div>
      </section>
    </>
  );
}
