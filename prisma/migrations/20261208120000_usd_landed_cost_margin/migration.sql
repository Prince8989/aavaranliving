-- Data migration: USD prices set to landed cost + 50% margin (docs/PRICING.md).
-- Only prices still at the previous catalogue value change; prices edited in /admin are kept.
UPDATE "VariantPrice" vp SET "amount" = 189000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'agni-hand-tufted-wool-carpet' AND v."label" = '5 × 8 ft' AND vp."currency" = 'USD' AND vp."amount" = 149000;
UPDATE "VariantPrice" vp SET "amount" = 249000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'agni-hand-tufted-wool-carpet' AND v."label" = '6 × 9 ft' AND vp."currency" = 'USD' AND vp."amount" = 189000;
UPDATE "VariantPrice" vp SET "amount" = 349000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'agni-hand-tufted-wool-carpet' AND v."label" = '8 × 10 ft' AND vp."currency" = 'USD' AND vp."amount" = 269000;
UPDATE "VariantPrice" vp SET "amount" = 449000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'agni-hand-tufted-wool-carpet' AND v."label" = '9 × 12 ft' AND vp."currency" = 'USD' AND vp."amount" = 349000;
UPDATE "VariantPrice" vp SET "amount" = 189000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'neel-hand-tufted-wool-carpet' AND v."label" = '5 × 8 ft' AND vp."currency" = 'USD' AND vp."amount" = 149000;
UPDATE "VariantPrice" vp SET "amount" = 249000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'neel-hand-tufted-wool-carpet' AND v."label" = '6 × 9 ft' AND vp."currency" = 'USD' AND vp."amount" = 189000;
UPDATE "VariantPrice" vp SET "amount" = 349000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'neel-hand-tufted-wool-carpet' AND v."label" = '8 × 10 ft' AND vp."currency" = 'USD' AND vp."amount" = 269000;
UPDATE "VariantPrice" vp SET "amount" = 449000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'neel-hand-tufted-wool-carpet' AND v."label" = '9 × 12 ft' AND vp."currency" = 'USD' AND vp."amount" = 349000;
UPDATE "VariantPrice" vp SET "amount" = 179000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'alankar-hand-tufted-wool-carpet' AND v."label" = '5 × 8 ft' AND vp."currency" = 'USD' AND vp."amount" = 139000;
UPDATE "VariantPrice" vp SET "amount" = 239000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'alankar-hand-tufted-wool-carpet' AND v."label" = '6 × 9 ft' AND vp."currency" = 'USD' AND vp."amount" = 179000;
UPDATE "VariantPrice" vp SET "amount" = 329000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'alankar-hand-tufted-wool-carpet' AND v."label" = '8 × 10 ft' AND vp."currency" = 'USD' AND vp."amount" = 255000;
UPDATE "VariantPrice" vp SET "amount" = 429000
FROM "ProductVariant" v JOIN "Product" p ON p."id" = v."productId"
WHERE vp."variantId" = v."id" AND p."slug" = 'alankar-hand-tufted-wool-carpet' AND v."label" = '9 × 12 ft' AND vp."currency" = 'USD' AND vp."amount" = 339000;
