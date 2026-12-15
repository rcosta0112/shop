import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getProduct } from "@/content/products";
import { db } from "@/lib/db";
import { orderItems, orders } from "@/lib/db/schema";
import { createProdigiOrder } from "@/lib/prodigi";
import { stripe } from "@/lib/stripe";

type OrderedVariant = {
  productSlug: string;
  variantId: string;
  prodigiSku: string;
  quantity: number;
};

export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature!, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err) {
    return NextResponse.json({ error: `Signature verification failed: ${err}` }, { status: 400 });
  }

  if (event.type !== "checkout.session.completed") {
    return NextResponse.json({ received: true });
  }

  const session = event.data.object as Stripe.Checkout.Session;
  const orderedVariants = JSON.parse(session.metadata?.items ?? "[]") as OrderedVariant[];
  const shipping = session.collected_information?.shipping_details;
  const address = shipping?.address ?? session.customer_details?.address;

  if (!shipping || !address || orderedVariants.length === 0) {
    return NextResponse.json({ error: "Missing shipping address or line items" }, { status: 400 });
  }

  const origin = new URL(request.url).origin;

  const items = orderedVariants.map((v) => {
    const product = getProduct(v.productSlug);
    if (!product) throw new Error(`Unknown product in order metadata: ${v.productSlug}`);
    const variant = product.variants.find((pv) => pv.id === v.variantId);
    // Full-res print master, hosted on Vercel Blob (content/print-assets.json). Falls back to
    // the web catalog image (not print-ready) only if that size hasn't been uploaded yet.
    const assetUrl = variant?.printAssetUrl ?? `${origin}${product.image.src}`;
    return {
      sku: v.prodigiSku,
      quantity: v.quantity,
      sizing: "fillPrintArea" as const,
      assets: [{ printArea: "default", url: assetUrl }],
    };
  });

  const prodigiResult = await createProdigiOrder({
    idempotencyKey: session.id,
    callbackUrl: `${origin}/api/webhooks/prodigi`,
    recipient: {
      name: shipping.name,
      address: {
        line1: address.line1 ?? "",
        line2: address.line2 ?? undefined,
        postalOrZipCode: address.postal_code ?? "",
        townOrCity: address.city ?? "",
        stateOrCounty: address.state ?? undefined,
        countryCode: address.country ?? "",
      },
    },
    items,
  });

  const inserted = await db
    .insert(orders)
    .values({
      id: crypto.randomUUID(),
      stripeSessionId: session.id,
      prodigiOrderId: prodigiResult.id,
      status: prodigiResult.status,
    })
    .onConflictDoNothing({ target: orders.stripeSessionId })
    .returning({ id: orders.id });

  // Webhook retries re-send the same session — if the order row already existed, reuse its id
  // rather than the fresh uuid generated above (which the conflicting insert discarded).
  const orderId =
    inserted[0]?.id ??
    (
      await db
        .select({ id: orders.id })
        .from(orders)
        .where(eq(orders.stripeSessionId, session.id))
    )[0]?.id;

  if (!orderId) {
    throw new Error(`Failed to resolve order id for session ${session.id}`);
  }

  await db
    .insert(orderItems)
    .values(
      orderedVariants.map((v) => {
        const product = getProduct(v.productSlug);
        const variant = product?.variants.find((variant) => variant.id === v.variantId);
        if (!product || !variant) {
          throw new Error(`Unknown product/variant in order metadata: ${v.productSlug}/${v.variantId}`);
        }
        return {
          id: crypto.randomUUID(),
          orderId,
          productSlug: v.productSlug,
          variantId: v.variantId,
          prodigiSku: v.prodigiSku,
          quantity: v.quantity,
          unitPrice: variant.price,
        };
      }),
    )
    .onConflictDoNothing({ target: [orderItems.orderId, orderItems.variantId] });

  return NextResponse.json({ received: true });
}
