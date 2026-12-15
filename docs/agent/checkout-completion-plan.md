# Plan — closing out the remaining checkout/launch gaps

Not for human reading (see `context.md`). Working plan for the session(s) covering `docs/plan.md`
steps 4 (partial), 6, and 8. The core pipeline (Stripe Checkout → webhook → Prodigi order → Neon
row → fulfillment callback) is already built and verified end-to-end in sandbox/test mode — nothing
below is a missing feature, it's hardening and content/ops cleanup before flipping to live mode.

**Stale cross-check done before writing this:** `docs/plan.md` step 6 lists 5 lorem-ipsum products
("broth-is-the-soul-of-ramen, whats-new, bunny-on-the-phone, bmtm-whats-new, bmtm-hi-2") and step 1
says 15 products × 3 sizes (45 variants). Current `site/content/products.ts` has only 4 products
(`broth-is-the-soul-of-ramen`, `skatepark`, `lets-densha`, `sugarcrush`), single collection
(`baka-kaiju`), 3 sizes each — matches the memory note "collapse print catalog to 3 fixed sizes."
The catalog was trimmed at some point after that plan.md text was written; `whats-new`/
`bunny-on-the-phone`/`bmtm-*` don't exist in code. Treat plan.md's step-1/step-6 product counts as
stale; this plan uses the real 4-product catalog.

## Order of work

1. **`order_items` Neon table** (`docs/plan.md` step 4 follow-on). **Done 2026-12-14.**
   - Added `orderItems` to `site/lib/db/schema.ts` (order id FK, product slug, variant id, Prodigi
     SKU, quantity, unit price, unique on `(orderId, variantId)` for retry-safety), pushed via
     `pnpm db:push`.
   - `site/app/api/webhooks/stripe/route.ts` now writes one row per `orderedVariants` entry after
     the `orders` insert, resolving the order's real id (handles the `onConflictDoNothing` case on
     retry) and looking up `unitPrice` server-side from `getProduct()` rather than trusting Stripe
     metadata.
   - Verified with a synthetic Stripe webhook (`generateTestHeaderString`) against the real
     sandbox Prodigi API and Neon: correct rows written, then replayed the identical
     webhook — confirmed no duplicate `orders`/`order_items` rows (idempotent). Test data deleted
     afterward.
   - **Found and fixed two real bugs in `lib/prodigi.ts` along the way** (not caused by this
     change, but blocked verifying it — the v5 Prodigi integration never actually completed an
     order successfully end-to-end since the 2026-12-12 v5 migration):
     1. Order creation responds `202 Accepted` with `allowedActions: []` — the order isn't
        actually ready yet. Calling `:submit` immediately after create intermittently 404s
        ("Order was not found"), not a permission error. Fixed by polling `GET /orders/{id}`
        until it reports ready before submitting.
     2. A replayed create call (same `Idempotency-Key`, i.e. any retried webhook) always echoes
        back the *original* `202` snapshot — `status: "draft"`, `allowedActions: []` — even once
        the real order has long since been submitted. Trusting that response's status would poll
        forever waiting for a submit permission that will never reappear, or double-submit an
        already-submitted order. Fixed by always re-fetching the order's actual current state via
        `GET` and only submitting if it's genuinely still `"draft"`.

2. **Print-ready images** (`docs/plan.md` step 6, the real launch blocker). **Done 2026-12-15.**
   Uploaded all 12 per-size print exports (4 products × 3 sizes, mat baked in — not just the 4
   full-bleed masters, corrected after an initial misread) to a new Vercel Blob store
   (`bakakaiju-print-assets`). `site/content/print-assets.json` maps each to its Blob URL;
   `scripts/generate-products.mjs` emits it as `printAssetUrl` per variant in `products.ts`;
   `app/api/webhooks/stripe/route.ts` now sends that instead of the web catalog image. Verified
   against the real sandbox (`sugarcrush` 50×70cm order → Prodigi confirmed fetching the correct
   full-res Blob URL, order reached `in_production`). See decision-log for detail. Original scope
   note below kept for reference:

   All 4 current products already have full-res print masters per
   `docs/agent/print-production-files.md`:
   - `broth-is-the-soul-of-ramen`: `resources/Print Files/Baka Kaiju/Ramen/Ramen_print-master.jpg` (18000×12000)
   - `skatepark`: `.../Skatepark/Skatepark_print-master.jpg` (7320×5080)
   - `lets-densha`: `.../Let's Densha!/Let's Densha!_print-master.jpg` (7320×4200)
   - `sugarcrush`: `.../Sugarcrush/Sugarcrush_print-master.jpg` (7016×3036)

   The gap is purely that `app/api/webhooks/stripe/route.ts:52` sends
   `${origin}${product.image.src}` (the web catalog image, next/image-optimized, web resolution) to
   Prodigi as the print asset — it needs a URL Prodigi can fetch that points at full/print
   resolution instead.
   - Decide and confirm with owner: upload the 4 print masters (or `export_sizes.py`'s per-size
     exports, if sizing them per-variant is preferred over sending the master and letting
     `fillPrintArea` scale it) to a publicly-fetchable host. Vercel Blob is already in this
     project's toolchain footprint (Marketplace storage is listed as available in `docs/plan.md`'s
     "Already done" infra) — simplest path: upload once, store the resulting URLs.
   - Add a `printAsset` (or similar) field per product/variant in `site/content/products.ts`
     pointing at the hosted full-res URL; fall back to today's `product.image.src` only if that
     field is ever missing (shouldn't happen once all 4 are uploaded).
   - Update `app/api/webhooks/stripe/route.ts:45-54` to use the new field instead of
     `product.image.src`, and delete the now-resolved placeholder comment at lines 42-44.
   - Verify: real sandbox Prodigi order (same pattern as the original step-4 verification),
     confirm the asset Prodigi fetched is full-res — Prodigi's order-status/preview response or a
     manual fetch of the submitted URL should show it, not re-rely on visual guesswork.

3. **Real `STRIPE_WEBHOOK_SECRET`** (`docs/plan.md` step 4 note). Currently a placeholder string in
   `site/.env.local`. Needs either:
   - `stripe listen --forward-to localhost:3000/api/webhooks/stripe` for continued local dev, or
   - a dashboard-registered endpoint's real `whsec_...` for anything beyond localhost (required
     before step 6/go-live regardless).
   Low effort, but blocks trusting any *real* Stripe-delivered webhook (vs. the synthetic
   test-signature verification already done) — do before go-live, can be done any time before that.

4. **Content cleanup** (`docs/plan.md` step 6, now-corrected scope — 4 products, not 5/15):
   - `skatepark`, `lets-densha`, `sugarcrush` still have placeholder `title: "Lorem ipsum dolor sit
     amet"` and `blurb: "lorem ipsum"` in `site/content/products.ts`. `broth-is-the-soul-of-ramen`
     has a real title already, only its `blurb` is still lorem ipsum.
   - Legal pages' `[pending]` fields (trading name, NIF, registered address, contact email,
     commercial registry number, ADR entity — `app/privacy`, `app/terms`, `app/shipping-returns`,
     `app/legal-notice`) need the owner's real business details. Can't be done without the owner;
     flag and collect from them directly rather than guessing.
   - Per the content-doc-format memory: plain bullet lists, no tables/backticks/filler when writing
     any of this copy up for the owner to review.

5. ~~CRD "order with obligation to pay" button wording~~ — **decided 2026-12-15, owner's call**:
   rely on Stripe's hosted Checkout page (its own "Pay" button plus the existing
   `custom_text.submit` message, "By paying, you agree to an order with an obligation to pay.")
   to satisfy CRD Art. 8(2), rather than our own "Proceed to checkout"/"Confirm & pay" buttons —
   those are intermediate steps before the actual payment-obligation step, not the final one Art.
   8(2) targets. Accepted as-is; not pursuing a legal read on this specific point further.

6. ~~Prodigi webhook signature verification~~ — **decided 2026-12-15, owner's call**: not pursuing
   further. Re-checked for a Prodigi support reply and fresh public sources (none found; Prodigi's
   own docs site is client-rendered and unfetchable, and the only header/algorithm claim anywhere
   is a single unconfirmed blog post with no Prodigi citation). The existing re-fetch-authoritative-
   status mitigation (`app/api/webhooks/prodigi/route.ts` — never trusts the callback payload's
   status, only its order ID, always re-fetches from Prodigi's API before writing) already closes
   the real security gap: a forged callback can trigger at most an extra authenticated read, never
   a fake status write. Not worth further time against that mitigation already in place.

7. **Go live** (`docs/plan.md` step 8). Only after 1–4 are done and the owner has supplied the
   legal-page business details and signed off on the CRD wording call:
   - Swap `PRODIGI_API_KEY` sandbox → live (already present, commented out, in `.env.local`).
   - Swap Stripe test mode → live mode (new live webhook secret too — see item 3).
   - One real smoke-test order end-to-end before announcing.

## Notes
- Items 1–4 have no ordering dependency on each other except "do 1 before 7" etc. — can be
  reordered/parallelized if the owner wants to prioritize differently (e.g. content cleanup first
  if they want to review copy while print-asset hosting is being sorted out).
- Item 2 is the only one with a real external decision to make (where to host full-res assets) —
  surface that choice before just picking Vercel Blob unilaterally, in case the owner has a
  preference (e.g. keeping it inside the existing Prodigi/Blender pipeline's output location).
