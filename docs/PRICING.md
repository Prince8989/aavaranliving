# US pricing — landed cost + 50% margin (8 Dec 2026)

Price = fixed costs ÷ (1 − margin − duty − payment fees − returns allowance), rounded up to $x90.
Calculator: `python3 scripts/us-pricing.py`. **All inputs are estimates — replace with real quotes.**

| Input | Assumption | Basis |
|---|---|---|
| Supplier (Bhadohi, ex-works) | ₹400/sq ft Agni & Neel (hand-carved), ₹350 Alankar | IndiaMART NZ-wool hand-tufted listings ₹290–450/sq ft |
| Packing + pickup + DDP handling | ₹1,500 + ₹1,000 + ₹1,500 per rug | estimate |
| Courier to US (express, DDP) | ₹800/kg incl. fuel; chargeable 26 / 34 / 48 / 62 kg (5×8 / 6×9 / 8×10 / 9×12, folded, volumetric) | published India→US slabs ≈ ₹650–900/kg for 10 kg+ |
| US import duty | 18% + 0.35% MPF on the sale price, paid by us (DDP) | US tariff on Indian carpets cut 50% → 18% (Feb 2026) |
| Payment | Razorpay 3% + 18% GST + ~1% FX = 4.54% | Razorpay international card pricing |
| Returns / damage | 3% of price | allowance |
| FX | ₹90 / US$ | assumption — update |
| Margin | 50% of price, **before ad spend and income tax** | target |

Export GST: zero-rated under LUT, so supplier GST is refundable and not a cost here.

| Size | Agni / Neel | Alankar | Landed cost (Agni) | Profit (Agni) |
|---|---|---|---|---|
| 5 × 8 ft | $1,890 | $1,790 | ~$943 | ~$947 |
| 6 × 9 ft | $2,490 | $2,390 | ~$1,231 | ~$1,259 |
| 8 × 10 ft | $3,490 | $3,290 | ~$1,730 | ~$1,760 |
| 9 × 12 ft | $4,490 | $4,290 | ~$2,238 | ~$2,252 |

At $1,200 the margin would be ~36% (5×8), ~25% (6×9), ~5% (8×10) and negative for 9×12.

## Custom designs and duty check (23 Dec 2026)
- `/design` prices are the Agni / Neel price plus **$150** per carpet. The fee covers about ₹3,000 (estimated) for a one-off pattern and dye lots, plus duty, fees and margin on it. Change it in `/admin/products` → "Your Own Design".
- US duty on hand-tufted wool rugs from India (HTS 5703.10.20) is 6% + 10% Section 301 = **16%**. Prices still allow 18%, which leaves a small cushion. Confirm the code and rate with your customs broker.
- The store sells in USD only, to the US, UK and EU.
