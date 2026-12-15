# Tasks

Not for human reading. Current, active work only — finished/deferred items are removed (with a note on where their detail went), not left ticked. See `decision-log.md` for why things happened, `../docs/plan.md` for the overall project roadmap.

## Active — site/ (checkout completion, 2026-12-14)
See `checkout-completion-plan.md` for the full ordered punch list and `../plan.md` for the overall
launch checklist it's closing out.
- [x] `order_items` Neon table — done, see decision log 2026-12-14. Along the way, found and fixed
  two real Prodigi v5 order-submission bugs (async create race; idempotent-replay double-submit/
  hang) that meant no order had ever actually completed successfully since the 2026-12-12 v5
  migration — also in that decision log entry.
- [x] Print-ready images (`checkout-completion-plan.md` item 2) — done 2026-12-15, see decision
  log. Owner corrected the initial approach (per-size exports, not just the 4 masters); the
  upload script now auto-discovers products/sizes from `print-production-files.md` instead of a
  hardcoded list, and `generate-products.mjs` warns loudly if a variant's print asset goes
  missing.
- [ ] Real `STRIPE_WEBHOOK_SECRET` (item 3) — still a local-dev placeholder.
- [ ] Content cleanup (item 4) — 3 of 4 products still have lorem-ipsum title/blurb; legal pages
  still need the owner's real business details (can't be guessed).
- [ ] CRD "order with obligation to pay" button wording (item 5) — flagged for a legal read, not
  something to resolve unilaterally.
- [ ] Prodigi webhook signature verification (item 6) — blocked on Prodigi support replying.
- [ ] Go live (item 7) — only after the above.

## Active — site/ (Part B)
Owner hasn't picked which of these to do next (as of 2026-12-02 handover):
- [ ] `/privacy`, `/terms`, `/shipping-returns`, `/legal-notice` now have real drafted legal copy (GDPR/CRD/Portugal-specific disclosures), not lorem ipsum — only business-identity fields (trading name, NIF, registered address, contact email, commercial registry number) are `[pending]`, needing the owner's real details (see `../plan.md` step 6). `/about` is still fully lorem ipsum (title/meta/body) and hasn't been drafted at all.
- [ ] Decide where the Portuguese legal-notice content goes now that `SiteFooter` (its only home) has been removed: RAL/ADR dispute-resolution disclosure, Livro de Reclamações Eletrónico line, copyright. See `../docs/legal/portugal-specific.md` and `../docs/legal/consumer-protection.md` for what's required; `/legal-notice` page is the likely new home but currently has none of this. See decision log entry "Remove the site footer entirely."
- [ ] Bump `cataplasma-ui-kit` once [PR #1](https://github.com/rcosta0112/cataplasma-ui-kit/pull/1) merges (fixes `NavLink`/`Link` to use `next/link` for internal hrefs — full-page-reload bug fixed upstream 2026-12-04, not yet pulled into this repo's `package.json`).
- [ ] Sidebar no longer has an "About me" link at all (dropped 2026-12-03, matching Figma's current Bio node) — `/about` is only reachable from `SiteMobileNav`'s `mainLinks` now. Collections links ("Prints" group) point at `/#baka-kaiju`/`/#eigodojo`/`/#big-moon-tiny-moon` (plain anchors, not the Figma prototype's SCROLL_TO reactions) — ties into the existing open question above about cross-page scroll-to-Home-section behavior.
- [ ] Verify the mobile product grid 3-column bug (390px width) — the Home grid is now the skyline-packing `SkylineGrid` (not a fixed-column grid), so this needs re-checking against the new layout rather than assumed fixed.
- [ ] Store Figma file's "Tablet – 768 · Product"/"Mobile – 375 · Product" frames (added 2026-12-03) still show the old unresponsive two-column product grid (price note clipping at 768px, "A2" pill clipping at 375px) — the live code's own version of this bug was fixed same-day by commit `339122e` (responsive `sm:grid-cols-2`/`isLandscape` logic), confirmed still correct 2026-12-04 via Playwright screenshots at 375/639/640/768/1024px. The Figma mockup just wasn't revisited after that fix landed — needs resyncing, not a design decision.
- [ ] `/shop?type=...` redirect is now dead: Home's type-filter UI and filtering logic were removed to match Figma's hidden filter nav, so the query param has no effect. Decide whether to drop the redirect or reinstate filtering elsewhere.
- [ ] Catalog has 19 real Figma illustrations across 3 collections (4 baka-kaiju, 6 Eigodojo, 5 Big Moon Tiny Moon — see decision log, 2026-12-03). Pricing/SKUs are now real (flat €100, real Prodigi SKUs — see decision log, 2026-12-08), but several `blurb` fields are still lorem ipsum (see `../plan.md` step 6 for the list). Three titles are each duplicated across two different illustrations, carried over as-is from Figma: "Ami drinks coffee" (Eigodojo), "What can I get you?" and "Hi!" (both Big Moon Tiny Moon).
- [ ] `Product.aspectRatio` (`content/products.ts`) is estimated from each Figma card's box dimensions, not measured from the real downloaded images — see `../website/home-media-grid.md`'s open items.
- [ ] Extend Playwright visual/a11y coverage beyond `/` to the rest of the v1 sitemap pages — partially done this session: `tests/layout.spec.ts` now sweeps the sidebar/main-column layout (no overlap, no horizontal scroll) across `/`, `/shop`, `/shop/broth-is-the-soul-of-ramen`, `/about`, `/cart` at 1024–1920px. `visual.spec.ts` and `a11y.spec.ts` still only cover `/`, and their snapshots are now stale against this session's UI changes (grid, sidebar, About video, real images, 2026-12-03's catalog/nav resync) — not regenerated.
- [ ] `cataplasma-ui-kit`'s `Profile` component always renders a title/tagline row; `content/site.ts` now sets `title: ""`/`taglines: []` to match Figma's Bio node (which has no such row), leaving an empty, invisible `<p>` in the DOM. Needs a prop added upstream in the separate `cataplasma-ui-kit` repo (e.g. "show title row") to actually omit it, not fixable from this repo — see decision log, 2026-12-03.
- [ ] Eigodojo's "What's new?" card (Figma node `2026:1299`) has a special image crop/offset in Figma not reproduced in code — kept the catalog's uniform `object-cover` instead (see decision log, 2026-12-03). Revisit if this turns out to be deliberate art direction rather than a Figma-export artifact.
- [ ] Sidebar's "Prints" group now links all 3 collections (including Big Moon Tiny Moon) per owner's explicit request, even though Figma's own Nav still only lists 2 — a known, deliberate deviation from the Figma file, not a sync gap to fix.

## Active — site/ (Baka Kaiju rebrand, 2026-12-04)
See `../website/website.md#baka-kaiju-rebrand-2026-12-04` for the full write-up.
- [ ] Source a legitimately-licensed copy of "PIXY" (the Figma heading face) — Pixelify Sans is substituted everywhere for now, owner's call. Needs real font files (it's not on Google Fonts) once licensing is sorted.
- [ ] Decide whether `--color-accent-default` (coral, inherited from Cataplasma) is intentional for Baka Kaiju or just an unedited leftover — nothing in the new Figma file actually renders it.
- [ ] Baka Kaiju's own component library/design system — the owner's stated longer-term goal ("completely independent from Studio Cataplasma... a separate component library"). This session only layered CSS overrides on `cataplasma-ui-kit`'s tokens; treat the real independent kit as its own project, not a follow-on task.
- [ ] Extend the Baka Kaiju font/color pass to the pages the new Figma file doesn't cover yet: mobile nav/top bar (still the old photo avatar), product detail page, cart/checkout, buttons/CTAs (still inherited Cataplasma coral) — needs Figma mockups for these first.
- [ ] Typography sizes weren't ported, only families — Figma's Store body/description text is 16px/24 vs. the kit's `--text-body` token (14px/1.5). Revisit once there's a token-level (not just font-family) way to do this.
- [ ] Collection/brand name collision: the shop is now named "Baka Kaiju" and one of its three Home collections is also named "Baka Kaiju" (renamed from "The Baka Gaijin Years" 2026-12-03, before the shop rebrand was decided). Owner's call whether that's fine.
- [ ] `ProductCard`'s 12px transparent "card padding" ring (Figma's node 42:333 description) wasn't reproduced — only the white border was — to avoid adding ~24px per card beyond what `SkylineGrid`'s packing math expects. Revisit if the owner wants the exact Figma spacing.

## Active — site/ (product detail page redesign, 2026-12-13)
See `../website/product-detail-page-plan.md` for the full write-up and sources.
- [x] Per-size **real passe-partout mat preview** on `/shop/[slug]` — corrected twice, see
  `../website/product-detail-page-plan.md` item 1 for the full history. First shipped as a live
  CSS crop (`lib/variantSize.ts`) on the theory Prodigi FAP prints are full-bleed/no-mat
  (`print-specs.md`). That premise was wrong for the SKU scheme actually in use
  (`price-table.md`'s IKEA-frame-matched sizes): the owner pointed at a real file
  (`resources/Print Files/Baka Kaiju/Ramen/Ramen_print-master_21x30cm_landscape.jpg`) showing the
  print pipeline already bakes a real printed white mat into each size's export except 13×18cm.
  Now implemented for real: `resources/print-sizing/export_sizes.py` gained `--web-mat-slug`
  (downscales each size's actual matted export to a 1400px-long-edge web JPEG,
  `site/content/media/products/<slug>--<size>.jpg`); `scripts/generate-products.mjs` wires the
  matching file onto each `ProductVariant.previewImage` when it exists; `ProductDetail.tsx` renders
  that real image directly (intrinsic size, width-capped at 440px, bordered/shadowed card) instead
  of a crop. Regenerated for both products against their real `*_print-master.jpg` sources.
  `lib/variantSize.ts` deleted (dead code once the real images replaced the live crop).
- [x] Information-hierarchy pass: Prodigi print-quality blurb + "Free shipping within the EU and
  Portugal" now live on `/shop/[slug]` itself (`ProductDetail.tsx`), not just at Stripe checkout.
- [x] Full-screen zoom/pan modal, correctly wired to the image click on **both** surfaces —
  `components/ImageZoomModal.tsx` (hand-rolled wheel-zoom/drag-pan/double-click-toggle, not
  PhotoSwipe; no new dependency for a v1). Initially only wired on `/shop/[slug]`'s own image; the
  homepage slider's image was still a `Link` to `/shop/[slug]`, so clicking a slide navigated away
  instead of zooming — fixed in `components/drafts/CollectionSliderSection.tsx` (slide image is
  now a button opening the same modal; the modal renders outside Embla's `transform`ed `.csd-track`
  so `position: fixed` isn't clipped to the slider's own box). `/shop/[slug]` is reached only via
  "Buy print" now.
- [x] Collapsed `CollectionSliderBuyBar.tsx`'s inline add-to-cart into a single "Buy print" link
  to `/shop/[slug]` (price removed from the link per owner follow-up, now just "Buy print") — the
  old variant-select+qty-1-add-to-cart UI and its `addToCart` call are gone;
  `ProductPurchasePanel.tsx` deleted (superseded by `ProductDetail.tsx`, the single remaining
  add-to-cart entry point). Screenshot-verified throughout (crop/mat per size, zoom modal on both
  surfaces, homepage CTA) against the dev server; `tsc --noEmit` clean after every change.
- [ ] Room-scale/size-comparison reference — considered, rejected as overkill for now.
- [ ] Frame/mat as a *purchasable* add-on — still explicitly out of scope (the mat shown is a
  preview of what's already printed into the sheet, not a separate product option).
- [ ] Not yet done: real copy for the quality/shipping blurb beyond this session's draft wording;
  `csd-buy-select`/`csd-buy-add-icon`/`csd-paper-info` CSS rules in `collection-slider.css` are now
  unused dead weight from the old buy bar — not removed; `docs/website/print-specs.md` documents a
  superseded SKU scheme (`GLOBAL-FAP-A4/A3/A2/...`) that misled this session's first mat-premise
  correction — needs an update or an explicit "superseded" note, not done this session;
  `--web-mat-slug` was run for all 6 `SIZES` entries (not just the 3 active SKUs per product), so
  spare `21x30cm`/`40x50cm`/`50x50cm` web previews exist unused on disk — harmless, kept for when
  `16X20`/`20X20` SKUs are added to a product.

## Active — site/ (responsive images, 2026-12-12)
- [ ] `export_sizes.py --web-slug`'s web export is capped at a 2400px long edge
  (`WEB_LONG_EDGE`), matched to the one existing web master. On a large/high-DPI display,
  `CollectionSliderSection`'s full-height hero slider can render a landscape image wider than
  that. Owner's call: overkill to raise now at the current 3-product catalog — revisit once
  more real illustrations are exported toward the ~12-image catalog target.

## Active — project-level (see `../docs/plan.md` for full sequencing)
- [ ] Branding decision (Studio Cataplasma vs. separate name) — **decided 2026-12-04: rebranding as Baka Kaiju**, see `../website/website.md#baka-kaiju-rebrand-2026-12-04`. `../docs/project-brief.md#open-strategic-questions` still has the old open framing of this question — worth a pass to reconcile once the rebrand settles.

(Positioning/audience and the financial-viability model were dropped from this list 2026-12-08 —
owner's call, explicitly out of scope for the current launch push; see `../plan.md`'s "Out of scope"
section. Not abandoned, just not blocking the technical build.)

## Active — project-level (continued)
- [ ] Decide how to stop the stale port-3100 dev server from masking code changes in local Playwright runs (`reuseExistingServer: false`, or just manual discipline) — see decision log "Stale port-3100 dev server was serving pre-rebuild markup."
- [ ] **Figure out whether tax needs to be charged on top of the poster retail price** (VAT on sales to EU/PT consumers — separate from the Prodigi print-cost tax Prodigi itself charges the business, which is already baked into the landed-cost quotes used for the new large-size pricing below). Needs an accounting/legal read before launch pricing is final — see `../legal/legal.md`.
- [ ] Large FAP sizes (20x28/A1/24x36/30x40/A0/40x60) were added to `site/content/products.ts` 2026-12-08 at **placeholder pricing = 2× landed EU cost** (print + Standard EU shipping + tax, from a DE sandbox quote) — owner's explicit "for now" call, not a final pricing decision. A4/A3/A2 stay at the existing flat €100. The 100x50" size was quoted (€178 landed) but rejected outright — shipping alone was €77.70 to EU, too expensive — not in the catalog.

## Active — design (Figma)
- [ ] Owner to confirm whether the About section's copy (`content/home.ts`'s `about` object — still the Japan/Pikachu paragraph) duplicating baka-kaiju's Description copy is placeholder left over from duplicating that block, or intentional reuse for now. Eigodojo and Big Moon Tiny Moon no longer share this text — each now has its own real Description copy (see decision log, 2026-12-03) — so this is narrowed to just About vs. baka-kaiju.
- [ ] Run the same Figma-hygiene audit (naming/fills/nesting/tokens) on every subsequent page as it's built — product detail (`/shop/[slug]`) added 2026-12-03 but not yet audited; cart, about, and the four legal pages still not started.
- [ ] Extend the Nav "About"/Collections scroll-to interactions to work cross-page (navigate to Home, then scroll) once the About/legal pages exist as their own Figma frames too — product detail now exists (added 2026-12-03) but isn't a scroll-to target. See decision log "Collections added to Home page; sidebar scroll-to links and hygiene fixes."
- [ ] Mobile/Tablet "Menu open" (side-drawer nav) mockup for the store — deliberately deferred when the old portfolio one was deleted in an earlier session.
- [ ] Give the Store file's Components page the full Library-style treatment (per-family gray sections, not just the one added for ProductCard) if the owner wants it to fully match the Library file's documentation format.

## Active — print pipeline (`tools/blender-pipeline/`, separate track from site/)
- [x] 2026-12-09: Target render size changed from the 40×60"/60×40" master (12,000×18,000px)
  to **A2** (4,961×7,016px @ 300dpi) — confirmed via the blend file's own
  `scene.render.resolution_x/y` (`C:\Users\31658\Work\Ramen\Ramen 1.18.11 Print test.blend`,
  reads 7016×4961, i.e. A2 landscape). `render_tiles.py` and `detect_orientation.py` updated
  to the new pixel dimensions and the sqrt(2) ISO-A aspect ratio (was 3:2). Note: A2's long
  edge (7,016px) is below the ~8192px threshold suspected for the full-res Glare crash below
  (bisected to somewhere between ~1,800px and ~9,333px) — worth re-testing the Glare/composite
  stage at the new, smaller A2 target before continuing the bisection, since it may no longer
  reproduce at this size.
- [ ] **Resume here next**: full-res (18,000×12,000px) Glare/composite crash in `run_final_composite()` — not fixed, only bisected to a resolution-dependent cause somewhere between ~1,800px and ~9,333px on the long edge (likely an internal ~8192px limit, unconfirmed). A downscale-then-upscale workaround was tried and abandoned (doesn't reproduce real Glare bloom strength, for reasons not understood). See `../agent/blender-print-pipeline-findings-2026-12-09.md` §3 for exact crash signatures and the suggested next bisection step, and the decision log entry "Full 100% AgX render/stitch completed..." (2026-12-09). **Note (see line above): this was bisected at the old 12,000×18,000 target — re-check at A2 (7,016px long edge) first.**
- [ ] Original yellow soft-proof stain on the red bird's head is still unresolved. Two tracks remain here: (1) **Blender-side root cause** — traced to the Glare/bloom compositing step specifically (not AgX alone), needs the full-res Glare crash above fixed first, then Glare node settings (threshold/clamp/saturation) investigated; see `../agent/blender-print-pipeline-findings-2026-12-09.md` §1-5. (2) **Post-process gamut-clamp script** — `resources/Print Files/color correction tests/gamut_declamp_softknee.py` (soft-knee + margin + decision-blur) is in a good, working state with no known remaining defects (fixed session 22), but is a per-render patch, not a pipeline fix. A third track, a Blender soft-proof-checking addon, was built across sessions 22-23 but has been **spun out as its own separate project** (`C:\Users\31658\Desktop\Blender Soft Proof\`, moved 2026-12-10) since it's a generic tool, not store-specific — see that project's own docs for its status. **Still blocking both remaining tracks**: ask Prodigi whether their production RIP does smarter gamut mapping than this soft-proof profile implies.
- [ ] Clean up `resources/Print Files/full-test-100pct-agx/final_composited*_v2/_v3/_v4.exr/.jpg` (abandoned-workaround experimental output) once the real fix lands — currently kept for reference, see findings doc §5. (The one-off `_*.py` scratch scripts that used to live alongside `render_tiles.py` were deleted 2026-12-14 when the real pipeline scripts moved into version control — see decision log.)

## Watching, not actively worked
- `a11y.spec.ts` fails on `/`: nav links (`text-link`, coral `#c9404f`) on the dark header background (`#181b20`) measure 3.55:1 contrast, short of WCAG AA's 4.5:1 minimum. Found this session while investigating an unrelated layout report; not fixed, owner's call. (Supersedes the previous footer-text contrast note below — that element no longer exists, see decision log.)
- `layout.spec.ts` checks for sidebar/main overlap and horizontal scroll, but not for a missing/zero padding gap between them — the bug fixed this session (`<main>` had no horizontal padding at all) wouldn't have been caught by it. Not extended yet; owner's call whether it's worth a dedicated assertion.
