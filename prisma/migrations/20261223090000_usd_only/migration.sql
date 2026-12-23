-- The store sells in US dollars only. UK and EU orders now need a USD shipping rate.
INSERT INTO "ShippingRate" ("id", "zone", "currency", "amount", "freeOverAmount", "label", "isActive", "updatedAt") VALUES
  ('ship_uk_usd', 'UK', 'USD', 0, NULL, 'Free insured express shipping', true, NOW()),
  ('ship_eu_usd', 'EU', 'USD', 0, NULL, 'Free insured express shipping', true, NOW())
ON CONFLICT ("zone", "currency") DO NOTHING;

-- Custom designs cost $150 more than the same size of Agni/Neel. Prices already edited in /admin are kept.
UPDATE "VariantPrice" vp SET "amount" = vp."amount" + 15000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'design-your-own' AND v."customDesign" IS NULL AND vp."currency" = 'USD'
  AND (v."label", vp."amount") IN (('5 × 8 ft', 189000), ('6 × 9 ft', 249000), ('8 × 10 ft', 349000), ('9 × 12 ft', 449000));

UPDATE "Product" SET "seoDescription" = REPLACE("seoDescription", 'Delivered across India, the US, UK and Europe.', 'Delivered to the US, UK and Europe.')
WHERE "seoDescription" LIKE '%Delivered across India, the US, UK and Europe.%';
