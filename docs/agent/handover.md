# Handover — 2026-12-02 (session 15)

Read this first in a new session. Decision history: [decision-log.md](decision-log.md). Active work: [tasks.md](tasks.md). Owner profile/house rules: [context.md](context.md).

## Where we are
Code session in `site/`. Landed three things that had been pending across prior sessions: the
Home page media grid (equal-area skyline packing), the penguin bio animation in the About section,
and the desktop sidebar matching the Store Figma Nav — then fixed a sizing bug in the video and
replaced the placeholder product catalog with the real illustrations from Figma.

## Done this session
- **Grid.** `lib/skylinePack.ts` (ported from `masonry-demo.html`) + `components/SkylineGrid.tsx`
  + `components/CollectionGrid.tsx` (client wrapper, needed since functions can't cross the
  server→client prop boundary), replacing the placeholder `Grid cols={2}` in both Collection
  sections. Each collection packs independently.
- **Penguin video.** Copied cataplasma.net's bio video/poster into `site/public/media/bio/` and
  `site/content/media/bio/` with a `videos.ts`/`videos.json` manifest, and used
  `cataplasma-ui-kit`'s existing `ProjectVideo` in the About section. Initially rendered way too
  big — `ProjectVideo` hardcodes `size-full` and passing override size classes via its own
  `className` prop loses the Tailwind cascade (source order, not HTML order); fixed by wrapping it
  in a separate fixed-size `div` instead, matching cataplasma.net's own `Slot` wrapper pattern.
- **Sidebar.** Rebuilt `SiteNav.tsx` (desktop only) to match the Store Figma Nav frame exactly:
  Profile + standalone "About me" link, then Collections/Legal link lists (headings hidden in
  Figma, so plain `<ul>`s, not `NavGroup`) pinned top/bottom via `justify-between`. Dropped the old
  "Shop" NavGroup and its Cart link entirely, matching Figma. `SiteMobileNav` untouched (no Figma
  mockup for its menu yet).
- **Real catalog.** Pulled the actual illustration images + titles from the Store Figma file's two
  Collection `Grid`s (8 `ProductCard` instances — confirmed real Blender renders via embedded file
  metadata, not mockup filler) into `content/media/products/`, replacing the 4 invented
  lorem-ipsum products with all 8 real ones. `ProductCard` and the product detail page now render
  real images via `next/image`/`object-cover`.
- Full detail in decision log: "Real Figma illustrations added to the catalog; penguin video
  sizing bug fixed", "Home page media grid implemented in code; penguin bio animation added to
  About", "Desktop sidebar rebuilt to match Store Figma Nav".
- Verified via `tsc --noEmit`, `eslint`, and manual Playwright screenshots (own script, not the
  `tests/` suite — see below) at 1440px and 390px against a locally-run dev server.

## Not done / explicitly flagged
- Desktop now has **no cart entry point** anywhere above 1280px (sidebar has neither "Shop" nor
  Cart; mobile's `SiteMobileNav` still does) — matches Figma exactly, but owner's call whether
  that's acceptable for v1.
- Sidebar/Collections links are plain route/anchor links, not Figma's SCROLL_TO prototype
  reactions — ties into the long-standing open cross-page scroll-to question.
- Catalog pricing/variants are still flat placeholder numbers (€25/€35/€48 A4/A3/A2 across all 8
  products) — no real SKUs/pricing exist yet. One title, "Let's densha!", is duplicated across two
  different illustrations (carried over as-is from Figma, not resolved).
- `Product.aspectRatio` is estimated from each Figma card's box size, not measured from the real
  downloaded image (images crop with `object-cover`, so this is a deliberate approximation, not a
  bug) — see `docs/website/home-media-grid.md`'s open items.
- `tests/visual.spec.ts` and `tests/a11y.spec.ts` snapshots are now stale against this session's UI
  changes — not regenerated. `tests/layout.spec.ts` had its one hardcoded product slug updated.
  Playwright's own webserver (port 3100 via `pnpm dev -- --port 3100`) failed to start in this
  environment with an unrelated-looking arg-parsing error; verification this session used a
  separate manual script against a dev server already running on port 3000 instead.
- `docs/notes/pieces.md` (untracked) — still unexplained/unresolved from a prior session; left
  alone again.

## Next task
No single committed next step. Candidates: resolve the cart-entry-point gap on desktop; decide
the `/shop?type=` dead-redirect question; write real pricing/variants once positioning lands; or
regenerate the stale Playwright visual/a11y snapshots.

## Resume line
"Read docs/agent/handover.md and docs/agent/tasks.md. The Home grid, penguin About video, desktop
sidebar, and real product catalog all landed this session (see decision log, 2026-12-02). Next:
check tasks.md for the open items — cart-entry-point gap on desktop and the stale Playwright
snapshots are good places to start if the owner doesn't have a preference."
