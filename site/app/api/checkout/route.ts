import { NextResponse } from "next/server";

// Stub — creates a Stripe Checkout session once Stripe is wired up (docs/website/website.md
// build plan step 4). Not implemented yet.
export async function POST() {
  return NextResponse.json({ error: "Not implemented" }, { status: 501 });
}
