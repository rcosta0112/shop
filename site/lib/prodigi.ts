// v5 uses a single host for both sandbox and live — environment is selected by the API key's
// `sandbox_`/`live_` prefix (set on PRODIGI_API_KEY itself), not by the URL.
const PRODIGI_BASE_URL = "https://api.prodigi.com/v5";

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
  quantity: number;
  // Required by the Orders API — how the asset image is fit to the print area.
  sizing: "fillPrintArea" | "fitPrintArea";
  assets: { printArea: string; url: string }[];
};

// v5 responses wrap the order in `data`, and `status` is a flat string (e.g. "draft",
// "submitted", "in_production", "cancelled") — not v4's nested `status.stage` object.
type ProdigiOrder = { id: string; status: string };

async function prodigiFetch(path: string, options: RequestInit = {}) {
  const res = await fetch(`${PRODIGI_BASE_URL}${path}`, {
    ...options,
    headers: {
      "X-API-Key": process.env.PRODIGI_API_KEY!,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!res.ok) {
    throw new Error(`Prodigi request failed (${res.status}) ${path}: ${await res.text()}`);
  }

  return ((await res.json()) as { data: ProdigiOrder }).data;
}

// v5 order creation always lands in "draft" status first — unlike v4's immediate submission, a
// draft must be explicitly submitted (`:submit`) before it enters production. Confirmed by a
// sandbox probe 2026-12-12: a freshly-created order has `allowedActions: ["submit", ...]` and
// only moves past "draft" once `:submit` is called.
export async function createProdigiOrder(params: {
  idempotencyKey: string;
  callbackUrl: string;
  recipient: ProdigiRecipient;
  items: ProdigiOrderItem[];
}): Promise<ProdigiOrder> {
  const draft = await prodigiFetch("/orders", {
    method: "POST",
    headers: { "Idempotency-Key": params.idempotencyKey },
    body: JSON.stringify({
      shippingMethod: "Standard",
      callbackUrl: params.callbackUrl,
      recipient: params.recipient,
      items: params.items,
    }),
  });

  return prodigiFetch(`/orders/${draft.id}:submit`, { method: "POST" });
}

// Prodigi's per-order callbackUrl has no documented signature/shared-secret verification even on
// v5 (it still delivers "the v4 callback format" — see docs/website/website.md). The safe
// mitigation used here: never trust the callback payload's own status data, only use it to learn
// *which* order to look up, then re-fetch the authoritative status from this endpoint.
export async function getProdigiOrder(orderId: string): Promise<ProdigiOrder> {
  return prodigiFetch(`/orders/${orderId}`);
}
