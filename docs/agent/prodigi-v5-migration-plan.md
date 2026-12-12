# Prodigi v4 → v5 migration — done 2026-12-12

Turned `docs/plan.md` step 7's checklist into code. Verified live against the v5 sandbox
(`https://api.prodigi.com/v5`, `sandbox_`-prefixed key) before and after coding — see findings
below, several of which weren't in the original spec-only checklist.

## Confirmed by live sandbox probes (new findings, not in the original plan)
- **Response envelope changed**: v5 wraps the order in `{ data: {...} }`, not v4's `{ order: {...} }`.
- **Status is a flat string**: `data.status` (e.g. `"draft"`, `"submitted"`, `"in_production"`,
  `"cancelled"`) — not v4's nested `status.stage` object. Both call sites that read this
  (`getProdigiOrder`'s callers) needed updating.
- **Orders create into "draft", not submitted** — this is the big behavior change the spec text
  didn't flag. `POST /v5/orders` returns a draft order with `allowedActions: ["submit", "update",
  "cancel"]`; it only enters production after an explicit `POST /orders/{id}:submit` call.
  `createProdigiOrder` now does create-then-submit as two calls.
- **`recipient.address` nesting is unchanged** from v4 — `{ name, address: { line1,
  postalOrZipCode, townOrCity, countryCode, ... } }`, confirmed by a real sandbox order.
- **`callbackUrl` field name/behavior unchanged** — still accepted on order creation, still
  delivers "the v4 callback format" (unsigned).
- **Webhook subscription API confirmed live**: `POST /webhooks` body field is `events` (not
  `eventTypes`), returns `{ data: { id, url, events, enabled, createdAt, secret } }`. Probe
  subscription was registered then deleted (`DELETE /webhooks/{id}`) — not left registered.
- **`GET /products/{sku}` 404s on v5** (worked on v4) — not used by this project's order flow, so
  not investigated further; flagging in case a future feature needs product lookup.

## Code changes made
- `site/lib/prodigi.ts`: single base URL `https://api.prodigi.com/v5`; `copies` → `quantity`;
  added a shared `prodigiFetch` helper that unwraps `data` and throws on non-2xx; `createProdigiOrder`
  now creates a draft then calls `:submit`; both exported functions return the flat `{ id, status }`
  shape.
- `site/app/api/webhooks/stripe/route.ts`: `copies` → `quantity`; reads `prodigiResult.id` /
  `prodigiResult.status` instead of `.order.id` / `.order.status.stage`.
- `site/app/api/webhooks/prodigi/route.ts`: reads `result.status` instead of `result.order.status.stage`.
- `site/.env.local`: `PRODIGI_API_KEY` prefixed with `sandbox_` (edited in place without printing
  the key value).

## Not done — signed webhooks (deferred, not blocking)
The v5 webhook-subscription registration API itself is confirmed working (see above), but the
actual delivery's **signature header name and algorithm couldn't be confirmed from an official
source** — Prodigi's rendered docs block automated fetching, and the only description found (a
third-party blog post, not Prodigi's own docs) describes a Stripe-style `X-Prodigi-Signature:
t=<unix>, v1=<hex>` scheme that isn't verified. Implementing signature verification against an
unconfirmed scheme risks either silently rejecting real webhooks (if wrong) or a false sense of
security (if subtly wrong). Since this project's existing mitigation — never trust the callback
payload's status, always re-fetch from the Orders API — already closes the actual security gap
(per `docs/website/website.md`'s open items), this stays a lower-priority follow-up, not a launch
blocker. Confirm the real header/algorithm with Prodigi support or a real deployed sandbox delivery
before wiring it in.

## Verification done
- Full order lifecycle exercised live against the v5 sandbox: create → draft → `:submit` →
  `in_production`, with pricing/shipping/tax in the response (`totals.total`). Test orders
  cancelled after (`:cancel`) to avoid leaving sandbox clutter.
- `tsc --noEmit` clean after all code changes.
- Grepped for stale `copies`/`.order.status.stage`/`.order.id` references — none left outside the
  unsigned-callback payload parser (`app/api/webhooks/prodigi/route.ts`), which is correct to keep
  since v5's `callbackUrl` still delivers the v4 format.

Not re-run: a full real Stripe-webhook-triggered order (would need a live Checkout session) — the
Prodigi-side logic was validated directly against the sandbox API instead, which is the part that
changed; the Stripe-to-Prodigi wiring itself (field names only) didn't change behaviorally.
