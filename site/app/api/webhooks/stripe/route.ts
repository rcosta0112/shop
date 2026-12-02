import { NextResponse } from "next/server";

// Stub — on checkout.session.completed, creates the Prodigi order and writes the Neon order
// record (docs/website/website.md build plan step 5). Not implemented yet: no signature
// verification, no Prodigi/Neon calls.
export async function POST() {
  return NextResponse.json({ error: "Not implemented" }, { status: 501 });
}
