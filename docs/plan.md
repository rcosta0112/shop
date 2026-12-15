# Plan — remaining work and order

Status: Fulfillment partner (Prodigi), payment processor (Stripe), storefront approach (custom-built
site), and branding (Baka Kaiju) are all decided. Positioning/audience, marketing, and a financial
viability model are explicitly **not** in scope for launch — the current goal is narrower: get the
store itself ready to take real orders.

**Decided 2026-12-11: launch on Prodigi API v5, not v4.** The integration below (steps 1/3/4/5) was
originally built and verified against v4 (the only version whose docs were readable at the time —
v5's reference page was a JS-only shell that wouldn't fetch). The owner has since obtained the real
v5 OpenAPI spec and decided to build on v5 from the start rather than launch on v4 and migrate later.
See `../website/website.md`'s "Prodigi API v5" findings for the sourced details, and the new step 6
below for the migration checklist.

## Launch requirement
A new visitor can land on the site, browse the catalog, pick a piece (and size), complete a real
purchase, and reach all required legal information if they look for it.

## Steps to launch

1. **Prodigi sandbox integration.** ~~Get a sandbox `X-API-Key`.~~ Done — key is in `site/.env.local`
   (`PRODIGI_API_KEY`, gitignored; live key commented out alongside it for later). ~~Map each product
   variant to a real Prodigi SKU.~~ Done — confirmed real SKUs `GLOBAL-FAP-A4`/`A3`/`A2` (200gsm
   matte art paper, exact A4/29.7×21cm / A3/42×29.7cm / A2/59.4×42cm match) via the sandbox
   `GET /v4.0/products/{sku}` and `POST /v4.0/quotes` endpoints; print cost is €5/€7/€10 excl.
   shipping/tax, confirmed destination-independent (shipping/tax vary by country, item cost doesn't).
   Retail price set to a flat **€100 across all sizes** (owner's call, 2026-12-08) — real margin on
   every variant now, no live quote call needed per page view. `content/products.ts` updated: every
   variant has `price: 100` and a real `prodigiSku`. Still open: no live shipping-cost resolution yet
   — that's folded into step 3/4 (Stripe Checkout + the order pipeline), not needed for product-page
   pricing since item cost doesn't vary by destination.
2. **Neon `orders` table.** ~~Provision via `vercel install neon` (free tier). Schema: Stripe session
   ID, Prodigi order ID, status, timestamps.~~ Done 2026-12-08 — linked `site/` to the existing
   `bakakaiju` Vercel project, ran `vercel integration add neon`, added `@neondatabase/serverless` +
   `drizzle-orm`/`drizzle-kit`. Schema in `site/lib/db/schema.ts` (`orders`: id, stripeSessionId,
   prodigiOrderId, status, createdAt, updatedAt), client in `site/lib/db/index.ts`, pushed via
   `pnpm db:push` (`drizzle-kit push`, config in `site/drizzle.config.ts`).
3. **Stripe Checkout.** ~~Replace the stub in `app/api/checkout/route.ts` with a real Checkout
   Session built from the cart — EU/Portugal shipping restriction, VAT-inclusive pricing, "order
   with obligation to pay" button wording.~~ Done 2026-12-08 — `site/lib/stripe.ts` (Stripe client,
   EU+PT country list), `site/app/api/checkout/route.ts` (recomputes line-item prices server-side
   from `content/products.ts`, never trusts client-submitted prices), `CartView.tsx`'s "Proceed to
   checkout" now calls it and redirects to the real Stripe-hosted page. **Shipping: free, absorbed
   into the flat €100 price** (owner's call — real Prodigi shipping runs ~€7-11/EU country, easily
   covered by margin; avoids building dynamic per-country shipping into Checkout). Owner notes the
   €100 price is a placeholder to revisit later — confirmed nothing set up this session locks in a
   price (Stripe uses `price_data` inline, no persistent Price objects; Neon schema stores no
   price; Prodigi SKUs are separate from pricing), so the number is freely adjustable in
   `content/products.ts` later. CRD "order with obligation to pay" button wording: Stripe's hosted
   "Pay" button label can't be renamed via the API — added `custom_text.submit` as the closest
   mitigation; still flagged open below pending a legal read. Verified end-to-end with a real
   Stripe test-mode Checkout session (Playwright) — correctly shows the product/variant line item,
   free shipping, and total. **Caught and fixed a near-miss**: the key the owner first added was
   live-mode, not test-mode (`cs_live_...` session was created during verification, no payment
   completed) — swapped for the real `sk_test_...` key before any further testing.
4. **Order pipeline (Stripe webhook).** ~~Replace the stub in `app/api/webhooks/stripe/route.ts`:
   verify Stripe's signature, handle `checkout.session.completed`, create the Prodigi order
   (`POST /Orders`, sandbox first) using the Quotes price + Stripe-collected address, write the
   Neon record.~~ Done 2026-12-08 — verifies the signature, reads cart contents back from the
   Checkout session's `metadata.items` (set at session-creation time in step 3), calls
   `lib/prodigi.ts`'s `createProdigiOrder` (sandbox), then writes the Neon row
   (`onConflictDoNothing` on `stripeSessionId`, Prodigi's own `Idempotency-Key` header set to the
   Stripe session ID — both make webhook retries safe). Verified end-to-end locally (Playwright +
   Stripe's `generateTestHeaderString` test-signature helper): real sandbox Prodigi order created,
   real Neon row written, test data cleaned up after. Two real bugs caught and fixed during this
   verification, not just theoretical: (1) Prodigi's Orders API requires an `items[].sizing` field
   (`"fillPrintArea"`) not mentioned anywhere in the v4 docs — found by probing the sandbox
   directly; (2) `recipient.address` must be a nested object (`{name, address: {line1, ...}}`), not
   flat fields on `recipient` — a flat payload fails with a bare 500 and no error body, which would
   have been very hard to debug from a deployed webhook with no visibility into the raw request.
   **`STRIPE_WEBHOOK_SECRET` in `.env.local` is currently a local-dev-only placeholder string**, not
   a real Stripe-issued secret — replace with the real `whsec_...` from either the Stripe CLI
   (`stripe listen --forward-to localhost:3000/api/webhooks/stripe`) or a dashboard-registered
   endpoint before relying on real Stripe-delivered webhooks (test or live).
   - ~~**New, added to plan 2026-12-11** (owner's call — no cost, worth doing): the Neon `orders`
     table only stores the order itself (Stripe session ID, Prodigi order ID, status) — not what
     was in it.~~ **Done 2026-12-14** — added `order_items` (order id FK, product slug, variant
     id, Prodigi SKU, quantity, unit price; unique on `(orderId, variantId)`) to
     `site/lib/db/schema.ts`, written in the same webhook handler alongside the `orders` insert,
     unit price resolved server-side from `content/products.ts` rather than trusted from Stripe
     metadata. Verified end-to-end (synthetic webhook + real sandbox Prodigi order, then replayed
     the identical webhook — no duplicate rows). **Found and fixed two real bugs in
     `lib/prodigi.ts` while verifying this** — unrelated to `order_items` itself, but meant the
     v5 integration had never actually completed an order successfully since the 2026-12-12
     migration below: (1) order creation responds `202 Accepted` before the order is actually
     queryable — calling `:submit` immediately after intermittently 404s; fixed by polling
     `GET /orders/{id}` until ready before submitting. (2) A replayed webhook's idempotent create
     call always echoes the *original* `202` snapshot (`status: "draft"`) even once the real
     order has long since been submitted — trusting it would double-submit or hang polling
     forever; fixed by always re-fetching the order's real current state via `GET` first.
5. **Fulfillment callback (Prodigi webhook).** ~~Replace the stub in
   `app/api/webhooks/prodigi/route.ts`: verify the callback's signature/shape, update the Neon
   order record as Prodigi's status CloudEvents arrive.~~ Done 2026-12-08 — built with the safe
   mitigation decided for the still-unresolved "can Prodigi callbacks be verified at all" question
   (owner reached out to Prodigi support this session, no reply yet): the handler never trusts the
   callback payload's own status data, only reads the order ID out of it (`event.subject`, falling
   back to `data.order.id`/`data.id` — the v4 docs are inconsistent about which shape is sent), then
   calls `lib/prodigi.ts`'s new `getProdigiOrder` to re-fetch the authoritative status before
   writing to Neon. A forged callback can at most trigger an extra authenticated read, never a fake
   status write. Verified end-to-end against a real sandbox order (created one, wrote a matching
   Neon row, POSTed a synthetic callback, confirmed the row's `status`/`updatedAt` reflected the
   real re-fetched Prodigi status, not anything from the callback body). Revisit once Prodigi
   support replies — if they do offer a real signing mechanism, add it on top of this, don't remove
   the re-fetch (defense in depth, and the exact callback event-name strings are still only
   partially documented).
6. **Content cleanup.**
   - Remaining lorem-ipsum product blurbs (`broth-is-the-soul-of-ramen`, `whats-new`,
     `bunny-on-the-phone`, `bmtm-whats-new`, `bmtm-hi-2` in `content/products.ts`) need real copy.
   - Legal pages' `[pending]` fields (trading name, NIF, registered address, contact email,
     commercial registry number, ADR entity — in `app/privacy`, `app/terms`,
     `app/shipping-returns`, `app/legal-notice`) need the owner's real business details filled in.
   - ~~**New (found 2026-12-08, step 4): product images are web-display resolution, not
     print-ready.**~~ **Done 2026-12-15** — the webhook now sends each variant's real print-ready
     export (`printAssetUrl`, hosted on a new Vercel Blob store) instead of the web catalog image.
     See decision log for detail, including a same-day follow-up that made the upload step
     auto-discover new products/sizes instead of requiring a hand-edited file list.
7. **Migrate Prodigi integration from v4 to v5** (decided 2026-12-11 — launch on v5, see Status note
   above). **Done 2026-12-12** — see `../agent/prodigi-v5-migration-plan.md` for the full findings
   (several behavior changes weren't in the original spec-only checklist, confirmed live against
   the v5 sandbox) and `../website/website.md`'s "Prodigi API v5" section for the sourced spec
   details. Summary: base URL, `sandbox_`/`live_` key prefix, `copies` → `quantity`, the new
   create-then-`:submit` two-step order flow, and the `{ data: { status } }` flat-status response
   shape are all updated in `lib/prodigi.ts` and its two callers; `tsc --noEmit` clean. **Not done**:
   switching the Prodigi callback handler to verified HMAC signatures — the `/webhooks` subscription
   API itself is confirmed working, but the actual delivery's signature header/algorithm couldn't
   be confirmed from an official source (Prodigi's docs block automated fetching; only a third-party,
   unconfirmed description was found). Deferred as lower-priority, not a launch blocker — the
   existing re-fetch-authoritative-status mitigation already closes the real security gap. Revisit
   with Prodigi support or a real deployed sandbox delivery before wiring in signature checks.
8. **Go live.** Swap Prodigi sandbox key → live, Stripe test mode → live mode. One real smoke-test
   order end-to-end before announcing.

## Already done (verified against code, not to be re-flagged as open)
- Cart (client-side, `lib/cart.ts`) and floating `CartButton` on every page — desktop sidebar has no
  cart link by design (confirmed intentional, matches Figma), not a gap.
- Legal pages (`/privacy`, `/terms`, `/shipping-returns`, `/legal-notice`) have real drafted legal
  copy (GDPR/CRD/Portugal-specific disclosures) via the shared `TextPage` template — only the
  business-identity fields are placeholders (see step 6).
- Cookie consent banner (`components/CookieConsentBanner.tsx`), site-wide, strictly-necessary only
  (no analytics cookies, so nothing to consent-gate).

## Out of scope for this plan
Positioning/audience decision, marketing doc, and the financial viability model — not blocking the
technical launch; revisit separately once the store can take real orders.

## Post-MVP roadmap
Not blocking launch — revisit after the store is live and taking real orders.
- Per-print-format preview scenes: show each print on a wall next to furniture, to give a sense of
  scale. Owner's idea, added 2026-12-15.
