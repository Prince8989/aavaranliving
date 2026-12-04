import type { Metadata } from "next";
import { CartPageClient } from "./CartPageClient";
import { currentUser } from "@/lib/authz";
import { CURRENCIES } from "@/lib/markets";
import { providerForCurrency } from "@/lib/payments/config";

export const metadata: Metadata = { title: "Your Bag", robots: { index: false, follow: false } };

export default async function CartPage() {
  const user = await currentUser();
  const providers = Object.fromEntries(CURRENCIES.map((c) => [c, providerForCurrency(c)])) as Record<(typeof CURRENCIES)[number], "STRIPE" | "RAZORPAY">;
  return (
    <div className="container-site py-16 lg:py-24">
      <h1 className="mb-12 font-serif text-5xl">Your Bag</h1>
      <CartPageClient userEmail={user?.email ?? null} providers={providers} />
    </div>
  );
}
