// Sandbox for now — swap to https://api.prodigi.com/v4.0 at go-live (docs/plan.md step 7).
const PRODIGI_BASE_URL = "https://api.sandbox.prodigi.com/v4.0";

type ProdigiAddress = {
  line1: string;
  line2?: string;
  postalOrZipCode: string;
  townOrCity: string;
  stateOrCounty?: string;
  countryCode: string;
};

type ProdigiRecipient = {
  name: string;
  address: ProdigiAddress;
};

type ProdigiOrderItem = {
  sku: string;
  copies: number;
  // Required by the Orders API — how the asset image is fit to the print area.
  sizing: "fillPrintArea" | "fitPrintArea";
  assets: { printArea: string; url: string }[];
};

export async function createProdigiOrder(params: {
  idempotencyKey: string;
  callbackUrl: string;
  recipient: ProdigiRecipient;
  items: ProdigiOrderItem[];
}) {
  const res = await fetch(`${PRODIGI_BASE_URL}/orders`, {
    method: "POST",
    headers: {
      "X-API-Key": process.env.PRODIGI_API_KEY!,
      "Content-Type": "application/json",
      "Idempotency-Key": params.idempotencyKey,
    },
    body: JSON.stringify({
      shippingMethod: "Standard",
      callbackUrl: params.callbackUrl,
      recipient: params.recipient,
      items: params.items,
    }),
  });

  if (!res.ok) {
    throw new Error(`Prodigi order creation failed (${res.status}): ${await res.text()}`);
  }

  return (await res.json()) as { order: { id: string; status: { stage: string } } };
}

// Prodigi's callback has no documented signature/shared-secret verification (see
// docs/website/website.md open items — asked Prodigi support, awaiting reply). The safe
// mitigation used here: never trust the callback payload's own status data, only use it to learn
// *which* order to look up, then re-fetch the authoritative status from this endpoint.
export async function getProdigiOrder(orderId: string) {
  const res = await fetch(`${PRODIGI_BASE_URL}/orders/${orderId}`, {
    headers: { "X-API-Key": process.env.PRODIGI_API_KEY! },
  });

  if (!res.ok) {
    throw new Error(`Prodigi order lookup failed (${res.status}): ${await res.text()}`);
  }

  return (await res.json()) as { order: { id: string; status: { stage: string } } };
}
