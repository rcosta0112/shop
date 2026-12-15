// Server-only: mirrors the hard gate in app/api/checkout/route.ts so the UI can disable
// buy/checkout buttons instead of letting people hit them and get a 503.
// The gate only applies in production — dev and preview always see the store as open.
export function isStoreOpen() {
  if (process.env.VERCEL_ENV ? process.env.VERCEL_ENV !== "production" : process.env.NODE_ENV !== "production") {
    return true;
  }
  return process.env.STORE_OPEN === "true";
}
