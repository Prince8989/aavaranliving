import type { Currency, PaymentProvider } from "@/lib/generated/prisma/enums";

// Razorpay settles every currency by default: UPI, Google Pay, PhonePe, cards, netbanking and EMI in INR,
// and international cards in USD/GBP/EUR (requires "International payments" enabled on the Razorpay account).
// Stripe remains available through PAYMENT_ROUTING once a Stripe account exists.
const DEFAULT_ROUTING: Record<Currency, PaymentProvider> = {
  USD: "RAZORPAY",
  GBP: "RAZORPAY",
  EUR: "RAZORPAY",
  INR: "RAZORPAY",
};

/**
 * Which provider settles which currency. Override with e.g. PAYMENT_ROUTING="USD:STRIPE,GBP:STRIPE,EUR:STRIPE".
 * Displaying a currency does not imply a provider can settle it — routing must match your merchant accounts.
 */
export function providerForCurrency(currency: Currency): PaymentProvider {
  const raw = process.env.PAYMENT_ROUTING;
  if (raw) {
    for (const pair of raw.split(",")) {
      const [c, p] = pair.split(":").map((s) => s.trim().toUpperCase());
      if (c === currency && (p === "STRIPE" || p === "RAZORPAY")) return p;
    }
  }
  return DEFAULT_ROUTING[currency];
}

export function isLiveKey(key: string | undefined | null) {
  return !!key && /^(sk_live_|rk_live_|rzp_live_)/.test(key);
}

export class PaymentsConfigError extends Error {}

/** Live keys are refused unless PAYMENTS_LIVE_MODE=true is set deliberately. */
export function assertKeyAllowed(key: string | undefined | null) {
  if (isLiveKey(key) && process.env.PAYMENTS_LIVE_MODE !== "true") {
    throw new PaymentsConfigError("Live payment keys are configured but PAYMENTS_LIVE_MODE is not enabled.");
  }
}

export function isProviderConfigured(provider: PaymentProvider): boolean {
  if (provider === "STRIPE") return !!process.env.STRIPE_SECRET_KEY && !!process.env.STRIPE_WEBHOOK_SECRET;
  return !!process.env.RAZORPAY_KEY_ID && !!process.env.RAZORPAY_KEY_SECRET && !!process.env.RAZORPAY_WEBHOOK_SECRET;
}
