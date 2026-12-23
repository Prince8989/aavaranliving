# Launch checklist — business information still required

The application accepts all of this through the admin or environment variables — no code changes needed. Nothing below has been invented; where it is missing the site shows a neutral placeholder or blocks the unsafe operation.

## Catalogue — `/admin/products`
- [ ] Real carpet catalogue (names, descriptions) — then **delete or archive the 5 sample products** if they were seeded anywhere
- [ ] Licensed product photography: main image, multiple angles, texture close-ups, room settings (with alt text)
- [ ] Verified materials, construction technique, country of origin, pile height
- [ ] Exact dimensions per size (cm) and weights
- [ ] Stock levels per size
- [ ] Selling prices per currency (USD, GBP, EUR, INR) — enter only the currencies you will actually sell in
- [ ] Care instructions per product
- [ ] Collection photography and final collection copy — `/admin/collections`

## Business identity — environment variables
- [ ] Legal business name (`BUSINESS_LEGAL_NAME`) and registered address (`BUSINESS_ADDRESS`)
- [ ] Customer support email (`NEXT_PUBLIC_SUPPORT_EMAIL`) on your domain
- [ ] Social profile URLs

## Payments
- [ ] Merchant account(s) approved for your entity (Stripe India is invite-only; physical-goods exports require an IEC)
- [ ] Confirm which provider settles which currency; set `PAYMENT_ROUTING` if different from the default
- [ ] Test-mode orders and refunds verified for each provider
- [ ] Live keys + live webhook secrets, then `PAYMENTS_LIVE_MODE=true` (explicit approval)

## Shipping — `/admin/shipping`
- [ ] Carrier(s) chosen (rugs are bulky — confirm dimensional-weight pricing)
- [ ] Real rate per zone (US, UK, EU, India) and currency; optional free-shipping threshold
- [ ] Dispatch and delivery timelines for the Shipping Policy

## Tax & duties
- [ ] Accountant's advice on US sales tax, UK VAT (incl. low-value import rules), EU VAT/IOSS, Indian GST and export documentation
- [ ] Decide whether prices are tax-inclusive per market, and whether duties are prepaid (DDP) or paid by the recipient (DAP)
- [ ] If registered: configure Stripe Tax and set `STRIPE_TAX_ENABLED=true`
- [ ] Update the tax/duty disclosure text in `lib/markets.ts` (`TAX_DISCLOSURE`) to match

## Legal pages — `/admin/content` → "Legal & policy pages"
- [ ] Shipping Policy · Return & Refund Policy · Privacy Policy (GDPR/UK GDPR, India DPDP Act) · Terms and Conditions
      Have these reviewed by a lawyer. They're required by Stripe/Razorpay and Meta ads.

## Content
- [ ] Review and publish the 5 seeded journal articles (they're drafts in production) — `/admin/journal`
- [ ] Review homepage/brand copy — `/admin/content`

## Final switches
- [ ] `STORE_CHECKOUT_ENABLED=true`
- [ ] Search Console verified, sitemap submitted
- [ ] Admin access: `npm run admin:grant -- <email>` for each staff member

## India launch & Razorpay (Dec 2026)
- Razorpay now settles **every** currency by default (`lib/payments/config.ts`). Indian buyers pay in INR with UPI / Google Pay / PhonePe / Paytm, cards, netbanking and EMI.
- USD / GBP / EUR card payments need **International payments** enabled on the Razorpay dashboard (Settings → Payment methods). Until then, overseas buyers should be routed elsewhere, e.g. `PAYMENT_ROUTING="USD:STRIPE,GBP:STRIPE,EUR:STRIPE"`, or keep INR only.
- Vercel env: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`; webhook URL `https://aavaranliving.com/api/webhooks/razorpay` (events: `payment.captured`, `order.paid`). Live keys also need `PAYMENTS_LIVE_MODE=true` and `STORE_CHECKOUT_ENABLED=true`.
- Migration `20261204120000_india_prices_sizes` adds 5×8, 6×9 and 9×12 ft sizes plus GST-inclusive INR prices, and a free India shipping rate. It never overwrites rows edited in /admin.
- Confirm Bhadohi can produce all four sizes at these prices (₹36,900–₹99,900) after cost, GST and delivery.
- aavaranliving.com currently points at Shopify. To go live, point the domain to Vercel in GoDaddy (Vercel → Project → Domains shows the records).

## Design-your-own, tracking and policies (22 Dec 2026)
- `/design` prices come from the draft product "Your Own Design" in `/admin/products`. Edit its sizes and prices there. Keep it as Draft; archive it to switch the designer off.
- Artwork upload appears only when Vercel Blob is connected (`BLOB_READ_WRITE_TOKEN`).
- The delivery promise is one number, `LEAD_TIME_DAYS` in `lib/lead-time.ts`. The banner text is in `/admin/content`.
- Default policies are in `lib/policies.ts`. Review them, then edit or save them in `/admin/content`.
- Mark each paid order Processing, add tracking, then mark it Delivered. `/track` shows customers those stages.
- `BUSINESS_LEGAL_NAME`, `BUSINESS_ADDRESS` and `NEXT_PUBLIC_SUPPORT_EMAIL` override the defaults in `lib/site.ts`.
