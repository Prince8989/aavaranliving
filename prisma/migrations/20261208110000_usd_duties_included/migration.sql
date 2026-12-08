-- Data migration: USD prices now include US import duty (~18%), so US buyers pay nothing on delivery.
-- Only prices still at the previous catalogue value change; prices edited in /admin are kept.
UPDATE "VariantPrice" vp SET "amount" = 149000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'agni-hand-tufted-wool-carpet' AND v."label" = '5 × 8 ft' AND vp."currency" = 'USD' AND vp."amount" = 125000;
UPDATE "VariantPrice" vp SET "amount" = 189000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'agni-hand-tufted-wool-carpet' AND v."label" = '6 × 9 ft' AND vp."currency" = 'USD' AND vp."amount" = 159000;
UPDATE "VariantPrice" vp SET "amount" = 269000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'agni-hand-tufted-wool-carpet' AND v."label" = '8 × 10 ft' AND vp."currency" = 'USD' AND vp."amount" = 225000;
UPDATE "VariantPrice" vp SET "amount" = 349000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'agni-hand-tufted-wool-carpet' AND v."label" = '9 × 12 ft' AND vp."currency" = 'USD' AND vp."amount" = 295000;
UPDATE "VariantPrice" vp SET "amount" = 149000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'neel-hand-tufted-wool-carpet' AND v."label" = '5 × 8 ft' AND vp."currency" = 'USD' AND vp."amount" = 125000;
UPDATE "VariantPrice" vp SET "amount" = 189000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'neel-hand-tufted-wool-carpet' AND v."label" = '6 × 9 ft' AND vp."currency" = 'USD' AND vp."amount" = 159000;
UPDATE "VariantPrice" vp SET "amount" = 269000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'neel-hand-tufted-wool-carpet' AND v."label" = '8 × 10 ft' AND vp."currency" = 'USD' AND vp."amount" = 225000;
UPDATE "VariantPrice" vp SET "amount" = 349000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'neel-hand-tufted-wool-carpet' AND v."label" = '9 × 12 ft' AND vp."currency" = 'USD' AND vp."amount" = 295000;
UPDATE "VariantPrice" vp SET "amount" = 139000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'alankar-hand-tufted-wool-carpet' AND v."label" = '5 × 8 ft' AND vp."currency" = 'USD' AND vp."amount" = 119000;
UPDATE "VariantPrice" vp SET "amount" = 179000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'alankar-hand-tufted-wool-carpet' AND v."label" = '6 × 9 ft' AND vp."currency" = 'USD' AND vp."amount" = 152000;
UPDATE "VariantPrice" vp SET "amount" = 255000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'alankar-hand-tufted-wool-carpet' AND v."label" = '8 × 10 ft' AND vp."currency" = 'USD' AND vp."amount" = 215000;
UPDATE "VariantPrice" vp SET "amount" = 339000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'alankar-hand-tufted-wool-carpet' AND v."label" = '9 × 12 ft' AND vp."currency" = 'USD' AND vp."amount" = 285000;
