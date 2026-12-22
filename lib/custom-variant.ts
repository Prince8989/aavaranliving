import crypto from "node:crypto";
import { CartError } from "@/lib/cart";
import { db, Prisma } from "@/lib/db";
import {
  CUSTOM_PRODUCT_SLUG, customDesignSchema, customSizeLabel, customSizeSchema, priceForSize, type CustomDesign,
} from "@/lib/custom-design";
import { CURRENCIES } from "@/lib/markets";

/** The designer's standard sizes and prices (editable in /admin/products). Null when the designer is switched off. */
export async function getDesignerProduct() {
  const p = await db.product.findUnique({
    where: { slug: CUSTOM_PRODUCT_SLUG },
    include: {
      variants: { where: { isActive: true, customDesign: { equals: Prisma.DbNull } }, orderBy: { sortOrder: "asc" }, include: { prices: true } },
    },
  });
  return p && p.status !== "ARCHIVED" && p.variants.length > 0 ? p : null;
}

const MADE_TO_ORDER_ALLOWANCE = 10;

/**
 * Turns a shopper's design into a one-off variant with its own server-calculated prices, so the bag,
 * checkout, payment and refunds treat it exactly like any other carpet.
 */
export async function createCustomVariant(design: CustomDesign, size: { widthCm: number; lengthCm: number }) {
  const d = customDesignSchema.safeParse(design);
  if (!d.success) throw new CartError(d.error.issues[0].message);
  const s = customSizeSchema.safeParse(size);
  if (!s.success) throw new CartError(s.error.issues[0].message);
  const product = await getDesignerProduct();
  if (!product) throw new CartError("Custom designs aren't available to order online right now. Please contact us.");

  const { widthCm, lengthCm } = s.data;
  const prices = CURRENCIES.flatMap((currency) => {
    const points = product.variants.flatMap((v) => {
      const amount = v.prices.find((p) => p.currency === currency)?.amount;
      return amount == null ? [] : [{ widthCm: v.widthCm, lengthCm: v.lengthCm, amount }];
    });
    const amount = priceForSize(points, widthCm, lengthCm);
    return amount == null ? [] : [{ currency, amount }];
  });
  const standard = product.variants.find((v) => v.widthCm === widthCm && v.lengthCm === lengthCm);

  return db.productVariant.create({
    data: {
      productId: product.id,
      sku: `AAV-OWN-${crypto.randomBytes(5).toString("hex").toUpperCase()}`,
      label: standard?.label ?? customSizeLabel(widthCm, lengthCm),
      widthCm,
      lengthCm,
      stock: MADE_TO_ORDER_ALLOWANCE,
      sortOrder: 1000,
      customDesign: d.data as Prisma.InputJsonValue,
      prices: { create: prices },
    },
  });
}
