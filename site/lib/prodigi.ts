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
//
// The create call itself responds 202 Accepted with `allowedActions: []` — the order isn't
// actually queryable/submittable yet at that point (confirmed 2026-12-14: calling `:submit`
// immediately after create intermittently 404s "Order was not found", not just a permission
// error; a GET a moment later shows the same order with `allowedActions: ["submit", ...]`).
// Also confirmed 2026-12-14: a *replayed* create call (same Idempotency-Key, e.g. a retried
// webhook) always echoes back the original 202 snapshot — `status: "draft"`,
// `allowedActions: []` — even once the real order has long since been submitted and moved past
// draft. So the create response's own status/allowedActions can't be trusted either way; always
// re-fetch the order's actual current state via GET before deciding whether to submit.
async function fetchOrderUntilReady(orderId: string): Promise<ProdigiOrder & { allowedActions?: string[] }> {
  const maxAttempts = 10;
  const delayMs = 500;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      const order = (await prodigiFetch(`/orders/${orderId}`)) as ProdigiOrder & { allowedActions?: string[] };
      if (order.status !== "draft" || order.allowedActions?.includes("submit")) {
        return order;
      }
    } catch {
      // Not found yet (create still propagating) — fall through to retry.
    }
    await new Promise((resolve) => setTimeout(resolve, delayMs));
  }
  throw new Error(`Prodigi order ${orderId} never became ready after ${maxAttempts} attempts`);
}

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

  const current = await fetchOrderUntilReady(draft.id);

  // A replayed webhook (same idempotencyKey) lands here with the order already past "draft" —
  // it's already been submitted by the original call, so don't submit it again.
  if (current.status !== "draft") {
    return current;
  }

  return prodigiFetch(`/orders/${draft.id}:submit`, { method: "POST" });
}

// Prodigi's per-order callbackUrl has no documented signature/shared-secret verification even on
// v5 (it still delivers "the v4 callback format" — see docs/website/website.md). The safe
// mitigation used here: never trust the callback payload's own status data, only use it to learn
// *which* order to look up, then re-fetch the authoritative status from this endpoint.
export async function getProdigiOrder(orderId: string): Promise<ProdigiOrder> {
  return prodigiFetch(`/orders/${orderId}`);
}
