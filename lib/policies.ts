// Default policy text, shown until a version is saved in /admin/content. Have a lawyer review before relying on it.
import { LEAD_TIME_DAYS } from "@/lib/lead-time";
import { site } from "@/lib/site";

export const POLICY_TITLES = {
  shipping: "Shipping Policy",
  returns: "Return Policy",
  privacy: "Privacy Policy",
  terms: "Terms and Conditions",
} as const;
export type PolicyKey = keyof typeof POLICY_TITLES;

const seller = `${site.legalName}, ${site.legalAddress}`;
const contact = `Write to ${site.supportEmail}.`;

export const DEFAULT_POLICIES: Record<PolicyKey, string> = {
  shipping: `Every AAVARAN carpet is made to order in Bhadohi, India, and sent to you by insured courier.

## Delivery time

Please allow around ${LEAD_TIME_DAYS} days from the day you pay to the day your carpet arrives. This covers making, finishing and shipping. Wool dries more slowly in humid or cold weather, so an order can sometimes take longer.

If we expect to miss the delivery estimate we gave you, we will email you a new date. You can accept it, or cancel for a full refund.

## Where we deliver

We deliver to the United States, the United Kingdom, the European Union and India. If your country is not listed at checkout, please ask us first.

## Shipping cost, duties and taxes

- **United States:** insured shipping and US import duties are included in the price. There is nothing more to pay on delivery.
- **United Kingdom and European Union:** insured shipping is included. VAT and import charges are not included and may be collected from you by the courier.
- **India:** insured delivery and GST are included in the price.

## Tracking

When your carpet ships, we email you the courier's name and tracking number. You can also check progress at any time on our Track Your Order page with your order number and email address.

## Your address

Please check your address and phone number carefully before paying. To correct a mistake, write to us as soon as possible and before the carpet ships.

## When it arrives

If the packaging is damaged, take photographs before opening it and tell us within 7 days. See our Return Policy for what happens next.

## Contact

${contact}`,
  returns: `Each carpet is made for one customer after they order. This page explains when you can cancel, and what we do if something is wrong.

## Cancelling an order

You can cancel within 48 hours of paying for a full refund. After that we begin preparing your carpet, so please write to us and we will tell you whether it can still be cancelled.

If we cannot deliver by the date we gave you, you can refuse the new date and receive a full refund.

## Damaged, faulty or incorrect carpets

If your carpet arrives damaged, faulty, or different from what you ordered, email us within 7 days of delivery with your order number and clear photographs. We will repair it, replace it or refund you, and we pay any return shipping.

## Change of mind

Because every carpet is made to order, we do not accept returns for a change of mind. This applies especially to carpets made to your own design, colours or size.

## What is normal in a handmade carpet

Small differences in shade, pattern and size are part of handwork and are not faults. New wool also sheds for the first few months. Colours can look slightly different on a screen.

## Refunds

We send refunds to the original payment method. Your bank may take several working days to show the money in your account.

## Your legal rights

Nothing here limits the rights you have under the consumer law of the country where you live. Customers in the UK and EU may have a right to cancel within 14 days of delivery for carpets that were not customised.

## Contact

${contact}`,
  privacy: `This policy explains what personal information we collect and how we use it. The business responsible for your information is ${seller}.

## What we collect

- **Orders:** your name, email address, phone number, delivery address and what you bought.
- **Custom designs:** the design choices, notes and any image you upload.
- **Enquiries and newsletters:** the details you type into our forms.
- **Your visit:** essential cookies that keep your bag, currency and sign-in working, and your IP address to protect the site from abuse.

We never see or store your full card details. Payments are handled by our payment provider.

## How we use it

We use your information to make and deliver your order, answer you, prevent fraud and meet tax and accounting duties. We send newsletters only if you ask for them, and you can unsubscribe at any time.

## Analytics and advertising

Analytics and advertising cookies, such as those from Google and Meta, load only if you accept them. You can change your choice with the Cookie settings link at the bottom of every page.

## Who we share it with

We share only what is needed with the companies that help us: our payment provider, couriers and customs agents, our workshop, and our website hosting and email services. Some of them are outside your country. We do not sell your personal information.

## How long we keep it

We keep order records for as long as tax and accounting law requires. We delete other information when we no longer need it.

## Your choices

You can ask to see, correct or delete your information, or object to how we use it. You can also complain to the data protection authority where you live.

## Contact

${contact}`,
  terms: `These terms apply when you use this website or buy from us. The seller is ${seller}.

## Our carpets

Every carpet is made by hand after you order it. Photographs and on-screen previews show the design as closely as they can, but shade, pattern and size can vary slightly.

## Prices and payment

Prices are shown in the currency you select. You pay the full amount once, when you order. Payment is processed securely by our payment provider.

Your order is accepted when we email you a confirmation. If we cannot accept it, for example because of a clear pricing mistake, we will tell you and refund you in full.

## Your own designs

When you design a carpet or upload artwork, please check the design, colours and size before you pay. We make what you approve at checkout.

By uploading artwork you confirm that it is yours, or that you have permission to use it. We use it only to make your order. We may decline a design that is unlawful, offensive, copies someone else's protected work or cannot be made well as a carpet. If we do, we refund you in full.

## Delivery, cancellations and returns

Our Shipping Policy and Return Policy are part of these terms.

## Our responsibility

We are responsible for loss that is a foreseeable result of our breaking these terms. We do not exclude any responsibility that the law does not allow us to exclude.

## Law

These terms are governed by the laws of India. If you buy as a consumer, you also keep the protection of the mandatory laws of the country where you live.

## Contact

${contact}`,
};
