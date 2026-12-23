-- Design-your-own carpets. Additive only: the previous release ignores these nullable columns.
ALTER TABLE "ProductVariant" ADD COLUMN "customDesign" JSONB;
ALTER TABLE "OrderItem" ADD COLUMN "customDesign" JSONB;
