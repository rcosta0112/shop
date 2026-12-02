import { NextResponse } from "next/server";

// Stub — receives Prodigi's CloudEvent callbacks and updates the Neon order record's
// fulfillment status (docs/website/website.md build plan step 6). Not implemented yet: no
// signature verification, exact callback event-name strings still unconfirmed (see
// docs/website/website.md open items).
export async function POST() {
  return NextResponse.json({ error: "Not implemented" }, { status: 501 });
}
