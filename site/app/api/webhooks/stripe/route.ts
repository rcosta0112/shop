import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getProduct } from "@/content/products";
import { db } from "@/lib/db";
import { orders } from "@/lib/db/schema";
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

  // NOTE: product images are web-display resolution (e.g. 1600x900px), not print-ready
  // (an A2 poster wants ~3500x2480px+ at 150 DPI). Using them as a placeholder per the owner's
  // call (2026-12-08) — swap in real print-resolution assets before any live order is placed.
  const items = orderedVariants.map((v) => {
    const product = getProduct(v.productSlug);
    if (!product) throw new Error(`Unknown product in order metadata: ${v.productSlug}`);
    return {
      sku: v.prodigiSku,
      copies: v.quantity,
      sizing: "fillPrintArea" as const,
      assets: [{ printArea: "default", url: `${origin}${product.image.src}` }],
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

  await db
    .insert(orders)
    .values({
      id: crypto.randomUUID(),
      stripeSessionId: session.id,
      prodigiOrderId: prodigiResult.order.id,
      status: prodigiResult.order.status.stage,
    })
    .onConflictDoNothing({ target: orders.stripeSessionId });

  return NextResponse.json({ received: true });
}
