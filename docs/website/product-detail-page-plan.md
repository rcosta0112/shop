# Plan — product detail page (`/shop/[slug]`) redesign

Status: decided in conversation 2026-12-13, implementation underway same session. Grew out of a
usability audit of the checkout flow (see `../plan.md` for the launch-blocking checklist this
doesn't block). Owner decided to keep the product detail page rather than remove it (see "Open
question" below, now closed), on the condition that it actually earns its keep as the single
place that carries full product information.

**Catalog-size correction (2026-12-13):** the reasoning below originally assumed a 2-product
catalog. Corrected: the minimum target is **12 products across 3 collections**, and the catalog
is expected to keep growing — only `baka-kaiju` (2 products) exists in code today. Item 2's
"revisit once the catalog grows" condition is therefore already closer to being met than the
original text implied; left as a rejected-for-now call per the owner's explicit "plan is good, go"
rather than silently re-opened, but flagged here so it isn't re-derived from stale numbers later.

## Context — why this page is being revisited

Two entry points exist today and both call `addToCart` independently: the homepage collection
slider's compact buy bar (`components/drafts/CollectionSliderBuyBar.tsx` — select + price + "Add
to cart", qty always 1) and the full detail page's panel (`components/ProductPurchasePanel.tsx` —
variant picker + quantity stepper + "Add to cart", reached only by clicking a slider image).
Audit found the detail page wasn't actually doing much to justify the extra click: no shop grid
links to it, `/shop` itself just redirects to `/`, and the image it shows is a plain cropped
product photo — not a print-accurate preview of what a buyer actually receives per size.

## Decided

1. **Per-size print preview showing the real passe-partout mat.** Went through two corrections
   before landing on what's actually implemented:
   - **2026-12-13, first correction:** concluded the mat/passepartout premise from the reference
     research didn't apply here, because `docs/website/print-specs.md`'s `GLOBAL-FAP-A4/A3/A2`
     table shows the pixel size at 300dpi matching the nominal paper size exactly, no mat
     subtracted. Shipped a live CSS crop instead (`lib/variantSize.ts`, parsing the variant
     label's W×H into an `aspect-ratio`), on the theory that the only real per-size difference was
     the square 12×12 (32×32cm) variant cropping differently than the two 5×7/20×28-ratio ones.
   - **2026-12-14, second correction (this was wrong):** `print-specs.md` describes a *different,
     superseded* SKU scheme (`GLOBAL-FAP-A4/A3/A2/20X28"/A1/...`, the 2026-12-08 flat-€100 pricing
     round) — not the one actually driving `products.ts` today (`docs/ecommerce/price-table.md`'s
     IKEA-frame-matched `5X7/12X12/16X20/20X20/20X28` scheme, see `docs/agent/ikea-frame-sizing-
     calcs.md`). The owner pointed directly at a real file —
     `resources/Print Files/Baka Kaiju/Ramen/Ramen_print-master_21x30cm_landscape.jpg` — showing
     that the *current* print pipeline (`resources/print-sizing/export_sizes.py`) already bakes a
     real printed white mat margin into the exported print file for every active size except
     13×18cm (the one size with "no verified mat spec" — cropped full-bleed instead, see that
     script's `SIZES` table and its module docstring). So a live CSS crop was reproducing the
     *wrong* premise (no mat) when a real, already-rendered matted asset existed and should have
     been used instead. `print-specs.md` itself is now flagged as stale/conflicting documentation,
     not fixed this session — see "Not yet decided" below.
   - **What's actually implemented**: `export_sizes.py` gained a `--web-mat-slug` flag that
     downscales each size's real matted export to a `WEB_MAT_LONG_EDGE=1400`px web JPEG
     (`site/content/media/products/<slug>--<size>.jpg`); `scripts/generate-products.mjs` detects
     those files (via `existsSync`) and wires each one onto its matching `ProductVariant` as an
     optional `previewImage`, falling back to the product's single full-bleed image when a
     per-size export doesn't exist yet; `ProductDetail.tsx` renders `variant.previewImage` directly
     (intrinsic size, no `fill`/crop — the real exported aspect ratio is already correct) inside a
     width-capped (`PREVIEW_MAX_WIDTH = 440`px), bordered/shadowed card so it reads as a distinct
     printed object against the page instead of a live-cropped `object-cover` box. Regenerated for
     both current products (`broth-is-the-soul-of-ramen`, `skatepark`) against their real
     `*_print-master.jpg` sources. `lib/variantSize.ts` (the live-crop helper from the first
     correction) was dead code once this landed — deleted same session.
   - **Fixed 2026-12-14 (layout-shift bug):** each variant's real export has its own aspect ratio
     (square 32×32cm vs. landscape 13×18cm/50×70cm), so the initial version — `w-full`/`h-auto`,
     height following the image — made the preview card, and everything below it, jump on every
     size change. Fixed by giving the card a fixed `440×440` box (`PREVIEW_BOX_SIZE`) with `fill` +
     `object-contain`: narrower prints letterbox inside the same footprint instead of resizing it.
     Verified via Playwright — the preview box's bounding rect and the "Add to cart" button's y
     position are now identical across all three sizes.
   - **Fixed 2026-12-14 (border/shadow bug):** the fixed-box fix above put the border+shadow on
     the outer 440×440 box, which — once `object-contain` started letterboxing narrower prints —
     made the border frame empty whitespace instead of the actual image. Fixed by dropping `fill`:
     the `<Image>` now renders at its own intrinsic size (`h-auto w-auto max-h-full max-w-full`,
     centered via a flex parent), so the border/rounded corners sit directly on the real rendered
     image edges at its correct aspect ratio; shadow removed per the owner's call. Screenshot-
     verified at all three sizes.
   - **Fixed 2026-12-14 (height-fill bug):** the 440×440 fixed box let every variant letterbox
     down to fit both axes, so the landscape 50×70cm export (ratio ~1.4) rendered noticeably
     shorter than the box's own height instead of filling it. Fixed by constraining height only
     (`PREVIEW_HEIGHT = 440`, renamed from `PREVIEW_BOX_SIZE`) and letting width follow the
     image's real ratio at that height (`h-full w-auto`, `max-w-full` only as an overflow guard on
     narrow columns) — every size now fills the full preview height; the page-shift fix still
     holds since height stays fixed regardless of ratio. Verified: all three sizes report the same
     440px button height; 50×70cm's image now visibly reaches both the top and bottom of the box.
2. **Room-scale / size-comparison reference ("is this print the size of X").** Considered and
   rejected — **overkill** for the current 2-product catalog. Revisit only if the catalog grows
   enough that size intuition becomes a real friction point.
3. **Information hierarchy pass**, combining two previously-separate findings:
   - A blurb about Prodigi's print quality (today it's one caption line on the Add-to-cart panel,
     identical text duplicated in the slider buy bar) — write this up properly as part of the
     page's real content, not an afterthought caption.
   - Shipping information surfaced on the page itself, not held back until the Stripe-hosted
     checkout step (today: free shipping, EU/PT only — see `../plan.md` step 3 — but nothing on
     the product or cart page says so before redirect).
   Owner's framing: these aren't separate features, they're two inputs into the same information-
   hierarchy problem on the page — resolve together, not as two bolted-on paragraphs.
4. **No frame/mat as a purchasable add-on.** The per-size mat *preview* (item 1) is approved; an
   actual frame/mat product option is explicitly **not** in scope.

## Open questions resolved this session
- "Should the detail page exist at all?" — **Yes, keep it**, but only on the condition that it
  becomes the single full-information surface (ties directly into item 5 below).

## Implemented this session (2026-12-13)

5. **Full-screen zoom/pan modal on image click.** Done — `components/ImageZoomModal.tsx`:
   wheel/scroll zoom, click-and-drag pan once zoomed, double-click to toggle, Escape/backdrop to
   close. Hand-rolled rather than pulling in PhotoSwipe (the originally-recommended library) — kept
   dependency-free for a v1; revisit the swap if gesture edge cases (pinch-to-zoom on real touch
   devices wasn't tested, only mouse/wheel) turn out to need a more battle-tested implementation.
   **Fixed 2026-12-13 (flow bug):** this was first wired up only on `/shop/[slug]`'s own image.
   The homepage slider's image was still a `Link` to `/shop/[slug]` (pre-existing behavior, never
   changed), so clicking a slide navigated away instead of zooming — the two surfaces disagreed on
   what an image click does. Corrected in `components/drafts/CollectionSliderSection.tsx`: the
   slide image is now a `button` that opens `ImageZoomModal` directly (same component, reused),
   not a link; `/shop/[slug]` is reached only via the "Buy print" CTA now. The modal renders as a
   sibling of `.csd-stage`/`.csd-footer` inside `<section>`, not nested in `.csd-track` — Embla
   applies an inline `transform` to `.csd-track` to slide, and a `position: fixed` descendant of a
   `transform`ed ancestor is clipped to that ancestor's box instead of the viewport, which would
   have made the full-screen modal only cover the slider's own on-page rect.
6. **Collapsed the two add-to-cart entry points into one.** Done — `CollectionSliderBuyBar.tsx`
   no longer calls `addToCart` at all; it's now a "From €X · Buy print" link to `/shop/[slug]`.
   `ProductPurchasePanel.tsx` (the old detail-page panel) was deleted and folded into the new
   `components/ProductDetail.tsx`, which now owns the image, the zoom trigger, the variant/qty
   picker, and the info-hierarchy copy together — `ProductDetail.tsx` is the one remaining place
   `addToCart` is called from. The slider is now a pure gallery; the detail page is the only place
   a sale happens.
   - **Pros** (per Baymard/Shopify research, see conversation sources): forces every buyer through
     the one place that carries full product context (size truth, material quality, shipping) —
     directly closes the information-hierarchy gap item 3 exists to fix; removes a second
     `addToCart` code path to keep in sync; matches Shopify's own finding that nearly all shoppers
     check a product page before buying anyway, so the inline buy bar's shortcut mostly isn't
     being relied on for the research step.
   - **Cons**: one extra click/page load between "I like this" and "it's in my cart" — quick-add
     patterns measurably help mobile/low-consideration/repeat purchases (vendor-reported lifts,
     weaker evidence); loses the slider's current "buy without leaving the homepage" convenience
     for a returning customer who already knows the size they want.
   - **Net call for this store**: with prices that vary meaningfully by size and only 2 products
     live today against a 12-product/3-collection minimum target (see the catalog-size correction
     above), the research-before-buying case outweighs the convenience case — collapsing to one
     "Buy print" CTA is the right default here. Revisit once the catalog's actually at scale and
     repeat, low-consideration purchases become common — not before.

## Not yet decided / needs a follow-up session
- Exact final copy for the Prodigi quality blurb and the shipping line (item 3) — this session's
  wording is a first draft, not reviewed for tone/accuracy against the owner's voice.
- `collection-slider.css`'s now-unused `csd-buy-select`/`csd-buy-add-icon`/`csd-paper-info` rules
  (dead weight from the old inline buy bar) — not removed this session.
- Whether "Buy print" on the slider should land on a quantity-1 preselected variant, or just the
  page's own default state (currently: default state — no special handoff was built).
- `docs/website/print-specs.md` documents a different, no-longer-active SKU scheme
  (`GLOBAL-FAP-A4/A3/A2/...`) than the one `products.ts` actually generates from
  (`docs/ecommerce/price-table.md`'s `5X7/12X12/16X20/20X20/20X28`) — found while re-deriving the
  mat premise above, not fixed this session. A future reader following `print-specs.md` would draw
  the same wrong "no mat, full-bleed" conclusion this session did initially. Needs either an
  update to match the active scheme or an explicit "superseded" note.
- `--web-mat-slug` was run for all 6 `SIZES` entries per product (not just the 3 currently active
  `price-table.md` SKUs), so `21x30cm`/`40x50cm`/`50x50cm` web previews exist on disk for both
  products even though no variant references them yet — harmless (generator only wires up files
  that exist and a variant's own size slug matches), kept for when `16X20`/`20X20` SKUs are added
  to a product's catalog entry.

## Sources referenced for these decisions
- Printumo — [how passepartout affects artwork size](https://help.printumo.com/en/articles/12267968-how-does-passepartout-affect-artwork-size)
- ElephantStock — [why framed prints have a white border](https://help.elephantstock.com/en-US/why-does-my-framed-print-have-a-white-border-4148636)
- Pic-Time — [border and image sizes](https://help.pic-time.com/en/articles/7923002-what-are-the-border-and-image-sizes-for-products-in-the-shop)
- Artelo — [mat sizes for frames](https://help.artelo.io/en/articles/11507398-mat-sizes-for-artelo-frames)
- Prodigi — [Shopify app user guide (PDF)](https://Prodigi.com/download/solutions/prodigi-shopify-app-user-guide.pdf)
- Baymard Institute — [mobile/desktop quick views](https://baymard.com/blog/mobile-desktop-quick-views), [image gallery overlay pattern](https://baymard.com/product-page/benchmark/page-designs/image-gallery-overlay/)
- Shopify — [what is a PDP in ecommerce](https://www.shopify.com/blog/what-is-pdp-in-ecommerce)
- PhotoSwipe — [project site](https://unpkg.com/photoswipe@4.1.3/website/index.html)
