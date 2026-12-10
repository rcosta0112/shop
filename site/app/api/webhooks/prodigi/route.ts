import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { orders } from "@/lib/db/schema";
import { getProdigiOrder } from "@/lib/prodigi";

// No documented signature/shared-secret verification exists for Prodigi callbacks (see
// docs/website/website.md open items — asked Prodigi support, awaiting reply). Mitigation: this
// handler never trusts the callback payload's own status data — it only reads the order ID out of
// it, then re-fetches the authoritative status from Prodigi's API before writing anything. A
// forged callback can at most trigger an extra authenticated read, never a fake status write.
export async function POST(request: Request) {
  const event = await request.json();
  const orderId: string | undefined = event?.subject ?? event?.data?.order?.id ?? event?.data?.id;

  if (!orderId) {
    return NextResponse.json({ error: "No order ID in callback payload" }, { status: 400 });
  }

  const result = await getProdigiOrder(orderId);

  await db
    .update(orders)
    .set({ status: result.order.status.stage, updatedAt: new Date() })
    .where(eq(orders.prodigiOrderId, orderId));

  return NextResponse.json({ received: true });
}
