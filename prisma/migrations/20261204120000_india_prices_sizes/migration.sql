-- Data migration (runs once): India launch. Adds the 5 × 8, 6 × 9 and 9 × 12 ft sizes and INR prices
-- (GST inclusive) to the three carpets, and a free-delivery rate for India. Never overwrites existing rows,
-- so prices or stock edited in /admin are kept. Generated from prisma/catalogue.ts.

-- Agni 5 × 8 ft
INSERT INTO "ProductVariant" ("id", "productId", "sku", "label", "lengthCm", "widthCm", "stock", "isActive", "sortOrder", "createdAt", "updatedAt")
SELECT 'var_aav_agni_58', p."id", 'AAV-AGNI-58', '5 × 8 ft', 244, 152, 10, true, 0, NOW(), NOW()
FROM "Product" p
WHERE p."slug" = 'agni-hand-tufted-wool-carpet'
  AND NOT EXISTS (SELECT 1 FROM "ProductVariant" x WHERE x."productId" = p."id" AND x."label" = '5 × 8 ft')
ON CONFLICT ("sku") DO NOTHING;
UPDATE "ProductVariant" SET "sortOrder" = 0 WHERE "sku" = 'AAV-AGNI-58';
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_agni_58_usd', x."id", 'USD'::"Currency", 125000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'agni-hand-tufted-wool-carpet' AND x."label" = '5 × 8 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_agni_58_gbp', x."id", 'GBP'::"Currency", 95000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'agni-hand-tufted-wool-carpet' AND x."label" = '5 × 8 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_agni_58_eur', x."id", 'EUR'::"Currency", 109000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'agni-hand-tufted-wool-carpet' AND x."label" = '5 × 8 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_agni_58_inr', x."id", 'INR'::"Currency", 3990000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'agni-hand-tufted-wool-carpet' AND x."label" = '5 × 8 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;

-- Agni 6 × 9 ft
INSERT INTO "ProductVariant" ("id", "productId", "sku", "label", "lengthCm", "widthCm", "stock", "isActive", "sortOrder", "createdAt", "updatedAt")
SELECT 'var_aav_agni_69', p."id", 'AAV-AGNI-69', '6 × 9 ft', 274, 183, 10, true, 1, NOW(), NOW()
FROM "Product" p
WHERE p."slug" = 'agni-hand-tufted-wool-carpet'
  AND NOT EXISTS (SELECT 1 FROM "ProductVariant" x WHERE x."productId" = p."id" AND x."label" = '6 × 9 ft')
ON CONFLICT ("sku") DO NOTHING;
UPDATE "ProductVariant" SET "sortOrder" = 1 WHERE "sku" = 'AAV-AGNI-69';
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_agni_69_usd', x."id", 'USD'::"Currency", 159000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'agni-hand-tufted-wool-carpet' AND x."label" = '6 × 9 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_agni_69_gbp', x."id", 'GBP'::"Currency", 123000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'agni-hand-tufted-wool-carpet' AND x."label" = '6 × 9 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_agni_69_eur', x."id", 'EUR'::"Currency", 139000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'agni-hand-tufted-wool-carpet' AND x."label" = '6 × 9 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_agni_69_inr', x."id", 'INR'::"Currency", 5290000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'agni-hand-tufted-wool-carpet' AND x."label" = '6 × 9 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;

-- Agni 8 × 10 ft
INSERT INTO "ProductVariant" ("id", "productId", "sku", "label", "lengthCm", "widthCm", "stock", "isActive", "sortOrder", "createdAt", "updatedAt")
SELECT 'var_aav_agni_810', p."id", 'AAV-AGNI-810', '8 × 10 ft', 305, 244, 10, true, 2, NOW(), NOW()
FROM "Product" p
WHERE p."slug" = 'agni-hand-tufted-wool-carpet'
  AND NOT EXISTS (SELECT 1 FROM "ProductVariant" x WHERE x."productId" = p."id" AND x."label" = '8 × 10 ft')
ON CONFLICT ("sku") DO NOTHING;
UPDATE "ProductVariant" SET "sortOrder" = 2 WHERE "sku" = 'AAV-AGNI-810';
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_agni_810_usd', x."id", 'USD'::"Currency", 225000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'agni-hand-tufted-wool-carpet' AND x."label" = '8 × 10 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_agni_810_gbp', x."id", 'GBP'::"Currency", 175000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'agni-hand-tufted-wool-carpet' AND x."label" = '8 × 10 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_agni_810_eur', x."id", 'EUR'::"Currency", 199000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'agni-hand-tufted-wool-carpet' AND x."label" = '8 × 10 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_agni_810_inr', x."id", 'INR'::"Currency", 7490000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'agni-hand-tufted-wool-carpet' AND x."label" = '8 × 10 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;

-- Agni 9 × 12 ft
INSERT INTO "ProductVariant" ("id", "productId", "sku", "label", "lengthCm", "widthCm", "stock", "isActive", "sortOrder", "createdAt", "updatedAt")
SELECT 'var_aav_agni_912', p."id", 'AAV-AGNI-912', '9 × 12 ft', 366, 274, 10, true, 3, NOW(), NOW()
FROM "Product" p
WHERE p."slug" = 'agni-hand-tufted-wool-carpet'
  AND NOT EXISTS (SELECT 1 FROM "ProductVariant" x WHERE x."productId" = p."id" AND x."label" = '9 × 12 ft')
ON CONFLICT ("sku") DO NOTHING;
UPDATE "ProductVariant" SET "sortOrder" = 3 WHERE "sku" = 'AAV-AGNI-912';
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_agni_912_usd', x."id", 'USD'::"Currency", 295000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'agni-hand-tufted-wool-carpet' AND x."label" = '9 × 12 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_agni_912_gbp', x."id", 'GBP'::"Currency", 229000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'agni-hand-tufted-wool-carpet' AND x."label" = '9 × 12 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_agni_912_eur', x."id", 'EUR'::"Currency", 259000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'agni-hand-tufted-wool-carpet' AND x."label" = '9 × 12 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_agni_912_inr', x."id", 'INR'::"Currency", 9990000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'agni-hand-tufted-wool-carpet' AND x."label" = '9 × 12 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;

-- Alankar 5 × 8 ft
INSERT INTO "ProductVariant" ("id", "productId", "sku", "label", "lengthCm", "widthCm", "stock", "isActive", "sortOrder", "createdAt", "updatedAt")
SELECT 'var_aav_alankar_58', p."id", 'AAV-ALANKAR-58', '5 × 8 ft', 244, 152, 10, true, 0, NOW(), NOW()
FROM "Product" p
WHERE p."slug" = 'alankar-hand-tufted-wool-carpet'
  AND NOT EXISTS (SELECT 1 FROM "ProductVariant" x WHERE x."productId" = p."id" AND x."label" = '5 × 8 ft')
ON CONFLICT ("sku") DO NOTHING;
UPDATE "ProductVariant" SET "sortOrder" = 0 WHERE "sku" = 'AAV-ALANKAR-58';
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_alankar_58_usd', x."id", 'USD'::"Currency", 119000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'alankar-hand-tufted-wool-carpet' AND x."label" = '5 × 8 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_alankar_58_gbp', x."id", 'GBP'::"Currency", 89000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'alankar-hand-tufted-wool-carpet' AND x."label" = '5 × 8 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_alankar_58_eur', x."id", 'EUR'::"Currency", 104000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'alankar-hand-tufted-wool-carpet' AND x."label" = '5 × 8 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_alankar_58_inr', x."id", 'INR'::"Currency", 3690000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'alankar-hand-tufted-wool-carpet' AND x."label" = '5 × 8 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;

-- Alankar 6 × 9 ft
INSERT INTO "ProductVariant" ("id", "productId", "sku", "label", "lengthCm", "widthCm", "stock", "isActive", "sortOrder", "createdAt", "updatedAt")
SELECT 'var_aav_alankar_69', p."id", 'AAV-ALANKAR-69', '6 × 9 ft', 274, 183, 10, true, 1, NOW(), NOW()
FROM "Product" p
WHERE p."slug" = 'alankar-hand-tufted-wool-carpet'
  AND NOT EXISTS (SELECT 1 FROM "ProductVariant" x WHERE x."productId" = p."id" AND x."label" = '6 × 9 ft')
ON CONFLICT ("sku") DO NOTHING;
UPDATE "ProductVariant" SET "sortOrder" = 1 WHERE "sku" = 'AAV-ALANKAR-69';
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_alankar_69_usd', x."id", 'USD'::"Currency", 152000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'alankar-hand-tufted-wool-carpet' AND x."label" = '6 × 9 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_alankar_69_gbp', x."id", 'GBP'::"Currency", 117000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'alankar-hand-tufted-wool-carpet' AND x."label" = '6 × 9 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_alankar_69_eur', x."id", 'EUR'::"Currency", 133000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'alankar-hand-tufted-wool-carpet' AND x."label" = '6 × 9 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_alankar_69_inr', x."id", 'INR'::"Currency", 4890000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'alankar-hand-tufted-wool-carpet' AND x."label" = '6 × 9 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;

-- Alankar 8 × 10 ft
INSERT INTO "ProductVariant" ("id", "productId", "sku", "label", "lengthCm", "widthCm", "stock", "isActive", "sortOrder", "createdAt", "updatedAt")
SELECT 'var_aav_alankar_810', p."id", 'AAV-ALANKAR-810', '8 × 10 ft', 305, 244, 10, true, 2, NOW(), NOW()
FROM "Product" p
WHERE p."slug" = 'alankar-hand-tufted-wool-carpet'
  AND NOT EXISTS (SELECT 1 FROM "ProductVariant" x WHERE x."productId" = p."id" AND x."label" = '8 × 10 ft')
ON CONFLICT ("sku") DO NOTHING;
UPDATE "ProductVariant" SET "sortOrder" = 2 WHERE "sku" = 'AAV-ALANKAR-810';
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_alankar_810_usd', x."id", 'USD'::"Currency", 215000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'alankar-hand-tufted-wool-carpet' AND x."label" = '8 × 10 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_alankar_810_gbp', x."id", 'GBP'::"Currency", 165000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'alankar-hand-tufted-wool-carpet' AND x."label" = '8 × 10 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_alankar_810_eur', x."id", 'EUR'::"Currency", 189000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'alankar-hand-tufted-wool-carpet' AND x."label" = '8 × 10 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_alankar_810_inr', x."id", 'INR'::"Currency", 6990000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'alankar-hand-tufted-wool-carpet' AND x."label" = '8 × 10 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;

-- Alankar 9 × 12 ft
INSERT INTO "ProductVariant" ("id", "productId", "sku", "label", "lengthCm", "widthCm", "stock", "isActive", "sortOrder", "createdAt", "updatedAt")
SELECT 'var_aav_alankar_912', p."id", 'AAV-ALANKAR-912', '9 × 12 ft', 366, 274, 10, true, 3, NOW(), NOW()
FROM "Product" p
WHERE p."slug" = 'alankar-hand-tufted-wool-carpet'
  AND NOT EXISTS (SELECT 1 FROM "ProductVariant" x WHERE x."productId" = p."id" AND x."label" = '9 × 12 ft')
ON CONFLICT ("sku") DO NOTHING;
UPDATE "ProductVariant" SET "sortOrder" = 3 WHERE "sku" = 'AAV-ALANKAR-912';
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_alankar_912_usd', x."id", 'USD'::"Currency", 285000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'alankar-hand-tufted-wool-carpet' AND x."label" = '9 × 12 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_alankar_912_gbp', x."id", 'GBP'::"Currency", 219000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'alankar-hand-tufted-wool-carpet' AND x."label" = '9 × 12 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_alankar_912_eur', x."id", 'EUR'::"Currency", 249000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'alankar-hand-tufted-wool-carpet' AND x."label" = '9 × 12 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_alankar_912_inr', x."id", 'INR'::"Currency", 9290000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'alankar-hand-tufted-wool-carpet' AND x."label" = '9 × 12 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;

-- Neel 5 × 8 ft
INSERT INTO "ProductVariant" ("id", "productId", "sku", "label", "lengthCm", "widthCm", "stock", "isActive", "sortOrder", "createdAt", "updatedAt")
SELECT 'var_aav_neel_58', p."id", 'AAV-NEEL-58', '5 × 8 ft', 244, 152, 10, true, 0, NOW(), NOW()
FROM "Product" p
WHERE p."slug" = 'neel-hand-tufted-wool-carpet'
  AND NOT EXISTS (SELECT 1 FROM "ProductVariant" x WHERE x."productId" = p."id" AND x."label" = '5 × 8 ft')
ON CONFLICT ("sku") DO NOTHING;
UPDATE "ProductVariant" SET "sortOrder" = 0 WHERE "sku" = 'AAV-NEEL-58';
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_neel_58_usd', x."id", 'USD'::"Currency", 125000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'neel-hand-tufted-wool-carpet' AND x."label" = '5 × 8 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_neel_58_gbp', x."id", 'GBP'::"Currency", 95000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'neel-hand-tufted-wool-carpet' AND x."label" = '5 × 8 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_neel_58_eur', x."id", 'EUR'::"Currency", 109000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'neel-hand-tufted-wool-carpet' AND x."label" = '5 × 8 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_neel_58_inr', x."id", 'INR'::"Currency", 3990000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'neel-hand-tufted-wool-carpet' AND x."label" = '5 × 8 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;

-- Neel 6 × 9 ft
INSERT INTO "ProductVariant" ("id", "productId", "sku", "label", "lengthCm", "widthCm", "stock", "isActive", "sortOrder", "createdAt", "updatedAt")
SELECT 'var_aav_neel_69', p."id", 'AAV-NEEL-69', '6 × 9 ft', 274, 183, 10, true, 1, NOW(), NOW()
FROM "Product" p
WHERE p."slug" = 'neel-hand-tufted-wool-carpet'
  AND NOT EXISTS (SELECT 1 FROM "ProductVariant" x WHERE x."productId" = p."id" AND x."label" = '6 × 9 ft')
ON CONFLICT ("sku") DO NOTHING;
UPDATE "ProductVariant" SET "sortOrder" = 1 WHERE "sku" = 'AAV-NEEL-69';
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_neel_69_usd', x."id", 'USD'::"Currency", 159000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'neel-hand-tufted-wool-carpet' AND x."label" = '6 × 9 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_neel_69_gbp', x."id", 'GBP'::"Currency", 123000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'neel-hand-tufted-wool-carpet' AND x."label" = '6 × 9 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_neel_69_eur', x."id", 'EUR'::"Currency", 139000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'neel-hand-tufted-wool-carpet' AND x."label" = '6 × 9 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_neel_69_inr', x."id", 'INR'::"Currency", 5290000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'neel-hand-tufted-wool-carpet' AND x."label" = '6 × 9 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;

-- Neel 8 × 10 ft
INSERT INTO "ProductVariant" ("id", "productId", "sku", "label", "lengthCm", "widthCm", "stock", "isActive", "sortOrder", "createdAt", "updatedAt")
SELECT 'var_aav_neel_810', p."id", 'AAV-NEEL-810', '8 × 10 ft', 305, 244, 10, true, 2, NOW(), NOW()
FROM "Product" p
WHERE p."slug" = 'neel-hand-tufted-wool-carpet'
  AND NOT EXISTS (SELECT 1 FROM "ProductVariant" x WHERE x."productId" = p."id" AND x."label" = '8 × 10 ft')
ON CONFLICT ("sku") DO NOTHING;
UPDATE "ProductVariant" SET "sortOrder" = 2 WHERE "sku" = 'AAV-NEEL-810';
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_neel_810_usd', x."id", 'USD'::"Currency", 225000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'neel-hand-tufted-wool-carpet' AND x."label" = '8 × 10 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_neel_810_gbp', x."id", 'GBP'::"Currency", 175000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'neel-hand-tufted-wool-carpet' AND x."label" = '8 × 10 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_neel_810_eur', x."id", 'EUR'::"Currency", 199000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'neel-hand-tufted-wool-carpet' AND x."label" = '8 × 10 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_neel_810_inr', x."id", 'INR'::"Currency", 7490000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'neel-hand-tufted-wool-carpet' AND x."label" = '8 × 10 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;

-- Neel 9 × 12 ft
INSERT INTO "ProductVariant" ("id", "productId", "sku", "label", "lengthCm", "widthCm", "stock", "isActive", "sortOrder", "createdAt", "updatedAt")
SELECT 'var_aav_neel_912', p."id", 'AAV-NEEL-912', '9 × 12 ft', 366, 274, 10, true, 3, NOW(), NOW()
FROM "Product" p
WHERE p."slug" = 'neel-hand-tufted-wool-carpet'
  AND NOT EXISTS (SELECT 1 FROM "ProductVariant" x WHERE x."productId" = p."id" AND x."label" = '9 × 12 ft')
ON CONFLICT ("sku") DO NOTHING;
UPDATE "ProductVariant" SET "sortOrder" = 3 WHERE "sku" = 'AAV-NEEL-912';
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_neel_912_usd', x."id", 'USD'::"Currency", 295000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'neel-hand-tufted-wool-carpet' AND x."label" = '9 × 12 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_neel_912_gbp', x."id", 'GBP'::"Currency", 229000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'neel-hand-tufted-wool-carpet' AND x."label" = '9 × 12 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_neel_912_eur', x."id", 'EUR'::"Currency", 259000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'neel-hand-tufted-wool-carpet' AND x."label" = '9 × 12 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;
INSERT INTO "VariantPrice" ("id", "variantId", "currency", "amount")
SELECT 'vp_var_aav_neel_912_inr', x."id", 'INR'::"Currency", 9990000
FROM "ProductVariant" x JOIN "Product" p ON p."id" = x."productId"
WHERE p."slug" = 'neel-hand-tufted-wool-carpet' AND x."label" = '9 × 12 ft'
ON CONFLICT ("variantId", "currency") DO NOTHING;

-- Free delivery across India (rate editable in /admin/shipping).
INSERT INTO "ShippingRate" ("id", "zone", "currency", "amount", "freeOverAmount", "label", "isActive", "updatedAt")
VALUES ('ship_in_inr', 'IN', 'INR', 0, NULL, 'Free insured delivery across India', true, NOW())
ON CONFLICT ("zone", "currency") DO NOTHING;
