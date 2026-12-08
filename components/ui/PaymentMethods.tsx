import type { Currency } from "@/lib/generated/prisma/enums";

const INDIA = ["UPI", "Google Pay", "PhonePe", "Paytm", "Cards", "Netbanking", "EMI"];
const INTERNATIONAL = ["Visa", "Mastercard", "International cards"];

/** Accepted payment methods for the visitor's currency, as quiet text chips (no third-party logos). */
export function PaymentMethods({ currency, className = "" }: { currency: Currency; className?: string }) {
  const methods = currency === "INR" ? INDIA : INTERNATIONAL;
  return (
    <div className={className}>
      <p className="label text-walnut">{currency === "INR" ? "Pay securely with" : "Secure card payment"}</p>
      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Accepted payment methods">
        {methods.map((m) => (
          <li key={m} className="border border-ink/15 px-2.5 py-1 text-xs tracking-wide text-ink/80">
            {m}
          </li>
        ))}
      </ul>
    </div>
  );
}
