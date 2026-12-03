# Home page media grid

Status: implemented in `site/` (`lib/skylinePack.ts` + `components/SkylineGrid.tsx`, wired into
each Collection section via `components/CollectionGrid.tsx`). Each collection gets its own
independent skyline pack, confirming the "Open items" question below. Now running 19 real
illustrations across 3 collections (4 baka-gaijin-years, 6 Eigodojo, 5 Big Moon Tiny Moon)
carried over from the Store Figma file (`content/products.ts`); `aspectRatio` per product is
still an estimate (see below), not a measurement of the source image.

## Problem
The Home page's product grid shows illustrations at a wide range of native aspect ratios
(tall portrait through wide landscape). The requirement: preserve each image's aspect ratio
(minimal cropping only), keep every image at a roughly similar visual area regardless of ratio,
and keep images large (2–3 per row on average) — while looking organic/irregular rather than a
rigid grid. Uneven gaps are acceptable.

## Decision (not sourced — design decision, reached by iterating on a working prototype)
**Equal-area skyline packing.** Rejected approaches and why, in order of iteration:

- **Fixed-column masonry** (Pinterest-style, many narrow columns): a wide landscape image
  forced into a narrow column renders far smaller (less area) than a portrait image in the same
  column — exactly the imbalance being avoided.
- **Justified rows** (Flickr-style, flex-grow by ratio filling exact row width): preserves
  reading order and area balance reasonably well, but locks images into rows — a short row
  leaves a gap below it that the next row can't use even if it has room, and the result reads as
  rigid rather than organic.
- **Granular CSS Grid with bucketed spans** (16 columns, images sized to the nearest of a few
  span tiers): loses aspect-ratio fidelity by snapping to buckets, and dense auto-placement
  packs in scan order, not by visual area.
- **2–3 column masonry, greedy shortest-column placement**: closer, but still constrains every
  image in a column to that column's fixed width, so area still scales as `width² / ratio` —
  wide images stay visibly smaller than tall ones at the same column width.

**What was settled on:** each image gets its own width, not a shared column width:
```
width  = sqrt(targetArea × ratio)
height = width / ratio
```
This holds rendered area roughly constant (`width × height = targetArea`) across every aspect
ratio. Placement uses a **skyline algorithm**: scan for the position where the box would sit
lowest, and drop it there — not locked to rows or fixed columns, so the layout is uneven both
horizontally and vertically by design.

**Shelf-snapping refinement:** the plain skyline scan can leave an avoidable gap when a box's
natural width spans into a taller neighboring column it doesn't need to reach, forcing it lower
than necessary. Before falling back to the full-width scan, the algorithm checks whether a
narrower, already-cleared "shelf" is available — and shrinks the box to fit it (down to 70% of
its ideal width) when doing so lands it meaningfully higher. This is what closes gaps like the
one circled in the working example during review.

**Responsive sizing:** `targetArea` is driven by a percentage of viewport area
(`pct × innerWidth × innerHeight`), not a fixed pixel value, and the whole layout re-packs on
window resize (debounced). Box width is always clamped to the container width minus the gap, so
no box can exceed its container at any viewport size.

**Margins:** every box reserves a `width + GAP` / `height + GAP` footprint in the skyline, but
renders inset by `GAP / 2` on all sides — so adjacent boxes end up exactly `GAP` apart
horizontally and vertically, including snapped ones (which reserve the full shelf footprint but
render at `shelf width − GAP`).

## Working prototype
`masonry-demo.html` at the repo root (plain HTML/CSS/JS, no build step — open directly in a
browser). Colored boxes stand in for real images, labeled with their aspect ratio. Controls:
target-area slider (now a % of viewport area), a Randomize button (reshuffles box order to
stress-test the packing), and live resize handling.

## Open items
- [ ] `Product.aspectRatio` (`content/products.ts`) is estimated per product from each card's
  fixed box dimensions in the Store Figma file (card height minus the `captionHeight` estimate),
  not measured from the downloaded image — images themselves crop with `object-cover`, same as
  Figma's own placeholder fill, so the box shape is a deliberate per-card choice rather than the
  source image's native ratio. Revisit if real final artwork gets its own intended crop/ratio.
- [ ] Tune `snapMinRatio` (currently 0.7) and the default target-area percentage (currently 5%,
  `SkylineGrid`'s `targetAreaPct` prop) against the real catalog now that there are 19 products
  across 3 collections instead of 2.
- [ ] `SkylineGrid`'s `captionHeight` (56px default) is a fixed estimate of the title + price
  block's rendered height (from `tokens.css`'s `text-body-strong`/`text-caption` line-heights),
  not a measurement — a long wrapped title would make a card taller than the grid reserved space
  for it, overlapping the box below. Not an issue yet with the current short placeholder titles.
