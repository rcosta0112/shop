// Server-only: mirrors the hard gate in app/api/checkout/route.ts so the UI can disable
// buy/checkout buttons instead of letting people hit them and get a 503.
export function isStoreOpen() {
  return process.env.STORE_OPEN === "true";
}
