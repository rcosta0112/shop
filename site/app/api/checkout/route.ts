import { NextResponse } from "next/server";
import { getActiveVariants, getProduct } from "@/content/products";
import { EU_SHIPPING_COUNTRIES, stripe } from "@/lib/stripe";
import type Stripe from "stripe";

type CheckoutItem = {
  productSlug: string;
  variantId: string;
  quantity: number;
};

// Line item prices are recomputed from content/products.ts here, never trusted from the client.
export async function POST(request: Request) {
  // Hard gate: no real checkout session may be created until the owner has explicitly
  // flipped the store open, independent of whether Stripe/Prodigi keys are live or sandbox.
  if (process.env.STORE_OPEN !== "true") {
    return NextResponse.json({ error: "The store is not open yet." }, { status: 503 });
  }

  const { items } = (await request.json()) as { items: CheckoutItem[] };

  if (!Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  const orderedVariants: { productSlug: string; variantId: string; prodigiSku: string; quantity: number }[] = [];

  for (const item of items) {
    const product = getProduct(item.productSlug);
    const variant = product && getActiveVariants(product).find((v) => v.id === item.variantId);
    if (!product || !variant || !Number.isInteger(item.quantity) || item.quantity < 1) {
      return NextResponse.json({ error: `Invalid cart item: ${item.variantId}` }, { status: 400 });
    }

    lineItems.push({
      quantity: item.quantity,
      price_data: {
        currency: "eur",
        unit_amount: Math.round(variant.price * 100),
        tax_behavior: "inclusive",
        product_data: {
          name: `${product.title} — ${variant.label}`,
        },
      },
    });

    orderedVariants.push({
      productSlug: product.slug,
      variantId: variant.id,
      prodigiSku: variant.prodigiSku,
      quantity: item.quantity,
    });
  }

  const origin = request.headers.get("origin") ?? new URL(request.url).origin;

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: lineItems,
    success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/checkout/cancel`,
    shipping_address_collection: { allowed_countries: EU_SHIPPING_COUNTRIES },
    shipping_options: [
      {
        shipping_rate_data: {
          type: "fixed_amount",
          fixed_amount: { amount: 0, currency: "eur" },
          display_name: "Free shipping",
        },
      },
    ],
    submit_type: "pay",
    // Stripe's hosted "Pay" button label can't be renamed; this is the closest compliance
    // mitigation available for the CRD "order with obligation to pay" button rule (see
    // docs/website/website.md open items) — flagged there as still needing a legal read.
    custom_text: {
      submit: { message: "By paying, you agree to an order with an obligation to pay." },
    },
    metadata: {
      items: JSON.stringify(orderedVariants),
    },
  });

  return NextResponse.json({ url: session.url });
}
