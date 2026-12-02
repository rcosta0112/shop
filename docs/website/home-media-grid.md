# Home page media grid

Status: decided, not yet implemented — waiting on the in-progress Figma session's Home page
update to land first (see [tasks.md](../agent/tasks.md)).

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
- [ ] Not yet implemented in `site/` — blocked on the other in-progress session's Home page
  Figma update landing first (see `tasks.md`).
- [ ] Tune `SNAP_MIN_RATIO` (currently 0.7) and the default target-area percentage (currently
  5%) against real illustration images rather than the placeholder ratio set used in the
  prototype.
- [ ] Decide how this interacts with the two named "Collection" sections added to Home (see
  decision log, 2026-12-02) — each collection's own grid presumably gets its own independent
  skyline pack, not one shared across both.
