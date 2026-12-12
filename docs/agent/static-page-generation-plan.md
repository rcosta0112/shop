# Plan — generate collection/illustration pages from products.md

Not for human reading (see `context.md`). Implementation plan for the static-page-generation
workflow `docs/ecommerce/products.md` has referenced as "not built yet" — write-up kept here so
another session can execute it without re-deriving the design.

## Context

`site/content/products.ts` is hand-maintained TypeScript. `docs/ecommerce/products.md` and
`docs/ecommerce/price-table.md` (both already restructured to their target minimal format, see
decision log 2026-12-12) are meant to drive it instead. Scope matches what those docs describe
today: one collection (Baka Kaiju), one illustration (the Ramen poster), priced per Prodigi SKU.
The product *is* the Prodigi SKU — "IKEA frame" is only a reference characteristic of a SKU (the
frame it happens to fit), never a key.

No visual or structural change to the site — same homepage-sections-as-collections layout, same
`/shop/[illustration]` page, same components. Only the content source changes, and how much
content there currently is.

- Docs stay out of the runtime path entirely — a build-time script converts
  `docs/ecommerce/products.md` + `docs/ecommerce/price-table.md` into a plain generated
  `site/content/products.ts`, same shape as the file that exists today.
- `price-table.md` now has real Prodigi print costs (sandbox Quotes API, 2026-12-12) **and** real
  retail prices for all 5 current SKUs (filled in since this plan was first written — no longer
  `TBD`). The "disable price/size/add-to-cart if unpriced" behavior below is still worth building
  defensively (a future SKU/override could still land without a resolvable price), just not
  something the current data will actually exercise.

## Current doc formats (as of 2026-12-12 — re-check both files before building, they may have
changed since this plan was written)

`docs/ecommerce/price-table.md`: one table, columns Prodigi SKU / Output size / Prodigi cost /
Price / IKEA frame (reference). One line below it: "Price applies to every illustration using
that SKU, unless overridden in that illustration's own entry in products.md."

`docs/ecommerce/products.md`: `## Collections` as a plain bullet list (`- slug — Label`), then
per collection a `##` heading, per illustration a `### Title (slug)` heading with `**Type:**` /
**Blurb:** / **Card image:** path, aspect ratio N` bullets, then a `**SKUs**` bullet whose
sub-list is plain SKU names (no price/size here at all — those come from `price-table.md` by
SKU). A SKU line with no override is just the bare SKU (e.g. `- GLOBAL-FAP-5X7`); an override, if
ever needed, would need its own explicit syntax decided at build time (not yet used anywhere in
the doc — design one if/when the first real override shows up, e.g. `- GLOBAL-FAP-5X7 — €45`).

Rationale/history for both docs lives in `docs/agent/pricing-notes.md`,
`docs/agent/print-production-files.md`, and `docs/agent/products-future-scope.md` — not in the
docs themselves. Anything inside an HTML comment in `products.md` (there's none right now, but
the convention existed before the 2026-12-12 cleanup) should still be treated as out of scope if
it reappears.

## 1. Generator script: `site/scripts/generate-products.mjs`

Plain Node/ESM script, no new dependencies — the format is constrained enough for a small
hand-rolled line parser (not worth pulling in `remark`/`gray-matter`). Reads
`../docs/ecommerce/products.md` and `../docs/ecommerce/price-table.md`, writes
`site/content/products.ts`, overwriting it — with a `// GENERATED FILE — do not edit by hand`
header pointing back at the two docs and the `npm run sync:products` command.

Wire up a new `sync:products` script, run automatically as a `predev`/`prebuild` step so the
generated file can never drift from the docs.

Emit the exact same shape consumers already import from `@/content/products`: `ProductType`,
`CollectionSlug` (now just `"baka-kaiju"`), `collectionOrder`, `collectionLabels`,
`ProductVariant`, `Product`, `products`, `getProduct`, `getCollectionProducts`,
`productTypeLabels` — so no call site needs to change its imports. `Product.image` still needs a
real `next/image` static import generated per card-image path (same as today's hand-written
imports at the top of `products.ts`).

Per-variant price resolution: override (if present in `products.md` — syntax TBD, see above) →
`price-table.md` lookup by SKU → if neither resolves, **drop that variant from the generated
array** and print a build-time warning naming the product/size/SKU. `getActiveVariants` (today's
`activeSizeLabels` filter in `products.ts`) becomes a trivial passthrough (`product.variants`) —
`products.md`'s SKU list is now the only thing that decides what's "active." Keep the
function/name as-is so no call site changes (`ProductCard`, `ProductPurchasePanel`, the checkout
route, the draft slider components, `VariantPicker` call sites).

## 2. Component resilience for an unpriced illustration

Two places currently assume `variants` is non-empty and would break (not just render oddly) if an
illustration ever generates with zero priced sizes — not the case today (all 5 current SKUs are
priced), but still worth guarding since the data-driven pipeline can produce that state again
any time a SKU or override loses its price:
- `site/components/ProductCard.tsx:30` — `Math.min(...variants.map(v => v.price))` is `Infinity`
  on an empty array. Guard: if no variants, render a short fallback (e.g. "Pricing coming soon")
  instead of the price line.
- `site/components/ProductPurchasePanel.tsx:13` — `useState(variants[0].id)` throws on an empty
  array. Guard at the top of the component: if no variants, return a short fallback message
  instead of `VariantPicker`/`QuantityStepper`/the Add-to-cart button — so there's no way to add
  an unpriced/unsized item to the cart.

No other page needs a change — `app/shop/[illustration]/page.tsx` already renders
`ProductPurchasePanel` unconditionally, so the guard lives entirely in that component.

## 3. Manual fallout from the scope collapse

- `site/content/home.ts`'s `collectionCopy` is owner-authored narrative text, not sourced from
  `products.md` — once `CollectionSlug` narrows to just `"baka-kaiju"`, TypeScript will reject the
  now-excess `eigodojo`/`big-moon-tiny-moon` entries. Remove those two entries by hand (see
  `docs/agent/products-future-scope.md` for what they were, if restoring later).
- The now-unreferenced illustration images stay on disk untouched — cleanup is out of scope.

## 4. Flags (not resolved by this plan, carry forward)

- All 5 current SKUs are priced in `price-table.md` now, so the generator should produce 5 real,
  purchasable variants for Ramen on first run — the "pricing coming soon" fallback shouldn't
  actually trigger today. If it does, that means a price went missing since this plan was
  written — re-check `price-table.md` before assuming the fallback logic itself is broken.
- The 3-fixed-sizes catalog-wide decision (`docs/agent/decision-log.md`) is still open, but it
  does **not** block running this generator. `products.md`'s per-illustration SKU list is what's
  authoritative for what actually gets generated — today that's 5 SKUs for Ramen. `price-table.md`
  is only a reference lookup and is free to hold more SKUs than any illustration currently uses
  (or fewer, eventually, once 3-fixed-sizes is settled and `products.md`'s SKU lists get trimmed
  to match it). Don't treat "price-table.md has N SKUs" as "the catalog has N SKUs" — a prior
  pass through this plan made that conflation; it's wrong. Run the generator against whatever
  `products.md` says today, whenever that is.

## Verification

- `npm run sync:products`, then read the generated `site/content/products.ts` — one collection,
  one product, 5 priced variants (matching `price-table.md`'s current prices), no warnings
  printed (nothing should be dropped against today's data).
- `npm run typecheck` — confirms the generated file's types satisfy every existing consumer.
- Dev server + Playwright screenshots (mandatory for UI changes per `site/CLAUDE.md`) of `/` (one
  Baka Kaiju section, Ramen card showing a real "from €…" price) and
  `/shop/broth-is-the-soul-of-ramen` (real size picker, real prices, working Add-to-cart), plus a
  quick look at `/cart` and the nav to confirm only the Baka Kaiju link remains. Also worth
  deliberately testing the "unpriced" fallback path once (e.g. temporarily blank one price in a
  scratch copy) since the current data won't exercise it on its own.
