/** Days from order to delivery, as promised everywhere on the site. Change it here only. */
export const LEAD_TIME_DAYS = 45;

export function estimatedDelivery(from: Date = new Date()): Date {
  return new Date(from.getTime() + LEAD_TIME_DAYS * 24 * 60 * 60 * 1000);
}

export function formatDeliveryDate(d: Date): string {
  return d.toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export const ORDER_STEPS = [
  { title: "Order placed", text: "Choose a carpet or design your own, and pay once in full. Your order number and receipt arrive by email." },
  { title: "Made by hand", text: "Your carpet is drawn, tufted and finished by our artisans in Bhadohi, India." },
  { title: "Shipped, insured", text: "We send it by insured courier and email you the tracking details." },
  { title: "At your door", text: `Delivery is around ${LEAD_TIME_DAYS} days after you order. US import duties are already included.` },
] as const;
