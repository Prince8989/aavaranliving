import crypto from "node:crypto";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { addToCart, CartError, loadCart } from "@/lib/cart";
import { searchProducts } from "@/lib/catalog";
import { CUSTOM_PRODUCT_SLUG } from "@/lib/custom-design";
import { createCustomVariant, getDesignerProduct } from "@/lib/custom-variant";
import { db } from "@/lib/db";
import { adminNewOrderEmail, orderConfirmationEmail } from "@/lib/email/templates";
import { createPendingOrder } from "@/lib/orders";
import { confirmRazorpayPayment, createRazorpayOrder, verifyPaymentSignature } from "@/lib/payments/razorpay";
import { saveProduct } from "@/lib/admin/products";
import { feetToCm as ft } from "@/lib/units";
import { makeShipping, resetDb } from "../helpers/db";

const design = { design: "currents" as const, colours: ["midnight", "ocean", "sky", "ivory"], notes: "Softer <b>arcs</b>" };

beforeEach(async () => {
  await resetDb();
  await makeShipping();
  await db.product.create({
    data: {
      slug: CUSTOM_PRODUCT_SLUG, sku: "AAV-OWN", name: "Your Own Design", description: "Made to your design.", status: "DRAFT",
      variants: {
        create: [
          { sku: "OWN-58", label: "5 × 8 ft", widthCm: ft(5), lengthCm: ft(8), stock: 10, prices: { create: [{ currency: "USD", amount: 189000 }] } },
          { sku: "OWN-69", label: "6 × 9 ft", widthCm: ft(6), lengthCm: ft(9), stock: 10, sortOrder: 1, prices: { create: [{ currency: "USD", amount: 249000 }] } },
        ],
      },
    },
  });
});

describe("design your own", () => {
  it("goes from design to a paid order with the specification attached", async () => {
    const v = await createCustomVariant(design, { widthCm: ft(6), lengthCm: ft(9) });
    const cartId = await addToCart(null, v.id, 1);
    const cart = await loadCart(cartId, "USD", "US");
    expect(cart.checkoutReady).toBe(true);
    expect(cart.lines[0]).toMatchObject({ unitAmount: 249000, variantLabel: "6 × 9 ft", custom: design });

    const order = await createPendingOrder({ cartId, currency: "USD", shipCountry: "US", provider: "RAZORPAY", email: "c@test.local" });
    expect(order.items[0].customDesign).toEqual(design);
    const create = vi.fn().mockResolvedValue({ id: "order_X", amount: order.total, currency: "USD" });
    await createRazorpayOrder(order, { orders: { create } });
    expect(create.mock.calls[0][0]).toMatchObject({ amount: 249000 + 15000, currency: "USD" });

    const sig = crypto.createHmac("sha256", "s").update("order_X|pay_1").digest("hex");
    expect(verifyPaymentSignature("order_X", "pay_1", sig, "s")).toBe(true);
    const r = await confirmRazorpayPayment({ razorpayOrderId: "order_X", paymentId: "pay_1", amount: order.total, currency: "USD", eventId: "e1", eventType: "payment.captured" });
    expect(r.status).toBe("processed");

    const paid = await db.order.findUniqueOrThrow({ where: { id: order.id }, include: { items: true } });
    expect(paid.paymentStatus).toBe("PAID");
    const mail = orderConfirmationEmail(paid);
    expect(mail.html).toContain("Large arcs Ocean");
    expect(mail.html).not.toContain("<b>arcs</b>"); // customer text is escaped
    expect(adminNewOrderEmail("a@test.local", paid).html).toContain("Large arcs Ocean");
  });

  it("offers only currencies the price list covers", async () => {
    const v = await createCustomVariant(design, { widthCm: ft(5), lengthCm: ft(8) });
    const id = await addToCart(null, v.id, 1);
    expect((await loadCart(id, "GBP", "GB")).lines[0].problem).toMatch(/Not offered/);
  });

  it("keeps the designer and shoppers' designs out of the catalogue, and its plain sizes unsellable", async () => {
    await createCustomVariant(design, { widthCm: ft(5), lengthCm: ft(8) });
    expect((await searchProducts({}, "USD")).total).toBe(0);
    const base = await db.productVariant.findUniqueOrThrow({ where: { sku: "OWN-58" } });
    await expect(addToCart(null, base.id, 1)).rejects.toBeInstanceOf(CartError);
  });

  it("switches off when the designer product is archived, including designs already in bags", async () => {
    const v = await createCustomVariant(design, { widthCm: ft(5), lengthCm: ft(8) });
    const id = await addToCart(null, v.id, 1);
    await db.product.update({ where: { slug: CUSTOM_PRODUCT_SLUG }, data: { status: "ARCHIVED" } });
    expect(await getDesignerProduct()).toBeNull();
    expect((await loadCart(id, "USD", "US")).checkoutReady).toBe(false);
    await expect(createCustomVariant(design, { widthCm: ft(5), lengthCm: ft(8) })).rejects.toBeInstanceOf(CartError);
  });

  it("does not delete shoppers' designs when prices are edited in admin", async () => {
    const admin = await db.user.create({ data: { email: "a@test.local", role: "ADMIN" } });
    const v = await createCustomVariant(design, { widthCm: ft(5), lengthCm: ft(8) });
    const p = (await getDesignerProduct())!;
    await saveProduct(
      {
        id: p.id, name: p.name, slug: p.slug, sku: p.sku, description: p.description, status: "DRAFT", featured: false, isSample: false, collectionIds: [], images: [],
        variants: p.variants.map((x) => ({ id: x.id, sku: x.sku, label: x.label, lengthCm: x.lengthCm, widthCm: x.widthCm, stock: x.stock, isActive: true, prices: { USD: "2000" } })),
      } as Parameters<typeof saveProduct>[0],
      admin.id
    );
    expect(await db.productVariant.findUnique({ where: { id: v.id } })).not.toBeNull();
    expect((await createCustomVariant(design, { widthCm: ft(5), lengthCm: ft(8) })).id).toBeTruthy();
  });
});
