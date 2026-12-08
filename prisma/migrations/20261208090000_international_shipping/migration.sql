-- Data migration: free insured shipping to the US, UK and EU so international checkout works.
-- Never overwrites a rate already set in /admin/shipping.
INSERT INTO "ShippingRate" ("id", "zone", "currency", "amount", "freeOverAmount", "label", "isActive", "updatedAt") VALUES
  ('ship_us_usd', 'US', 'USD', 0, NULL, 'Free insured express shipping', true, NOW()),
  ('ship_uk_gbp', 'UK', 'GBP', 0, NULL, 'Free insured express shipping', true, NOW()),
  ('ship_eu_eur', 'EU', 'EUR', 0, NULL, 'Free insured express shipping', true, NOW())
ON CONFLICT ("zone", "currency") DO NOTHING;
