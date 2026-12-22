"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { db } from "@/lib/db";
import { parseCustomDesign, describeDesign } from "@/lib/custom-design";
import { estimatedDelivery, formatDeliveryDate } from "@/lib/lead-time";
import { displayStatus, orderStep } from "@/lib/orders";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp } from "@/lib/security";

export type TrackState = {
  error?: string;
  order?: {
    number: string;
    status: string;
    step: number;
    estimate: string | null;
    items: { name: string; detail: string }[];
    shipments: { carrier: string; trackingNumber: string; trackingUrl: string | null }[];
  };
};

const schema = z.object({
  number: z.string().trim().toUpperCase().regex(/^AAV-\d{6,}$/),
  email: z.string().trim().toLowerCase().email().max(254),
});

/** Order progress for guests. Needs both the order number and its email, and reveals no address or payment details. */
export async function trackOrder(_: TrackState, form: FormData): Promise<TrackState> {
  if (!(await rateLimit(`track:${clientIp(await headers())}`, 15, 15 * 60))) return { error: "Too many attempts. Please try again in a few minutes." };
  const notFound = { error: "We couldn't find an order with that number and email. Please check both against your confirmation email." };
  const parsed = schema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return notFound;
  const o = await db.order.findFirst({
    where: { number: parsed.data.number, email: { equals: parsed.data.email, mode: "insensitive" } },
    include: { items: true, shipments: { orderBy: { shippedAt: "desc" } } },
  });
  if (!o) return notFound;
  const step = orderStep(o.paymentStatus, o.fulfillmentStatus);
  return {
    order: {
      number: o.number,
      status: displayStatus(o.paymentStatus, o.fulfillmentStatus),
      step,
      estimate: o.paidAt && step > 0 && step < 4 ? formatDeliveryDate(estimatedDelivery(o.paidAt)) : null,
      items: o.items.map((i) => {
        const d = parseCustomDesign(i.customDesign);
        return { name: i.productName, detail: `${i.variantLabel} × ${i.quantity}${d ? ` · ${describeDesign(d)}` : ""}` };
      }),
      shipments: o.shipments.map((s) => ({ carrier: s.carrier, trackingNumber: s.trackingNumber, trackingUrl: s.trackingUrl })),
    },
  };
}
