# Tasks

Not for human reading. Current, active work only — finished/deferred items are removed (with a note on where their detail went), not left ticked. See `decision-log.md` for why things happened, `../docs/plan.md` for the overall project roadmap.

## Active — site/ (Part B)
Owner hasn't picked which of these to do next (as of 2026-12-02 handover):
- [ ] Write real copy for `/about`, `/privacy`, `/terms`, `/shipping-returns`, `/legal-notice` — all now use the shared `TextPage` template (see decision log "Shared `TextPage` template for secondary pages") but every meta/body field is lorem ipsum placeholder, by owner's explicit instruction not to write copy.
- [ ] Decide where the Portuguese legal-notice content goes now that `SiteFooter` (its only home) has been removed: RAL/ADR dispute-resolution disclosure, Livro de Reclamações Eletrónico line, copyright. See `../docs/legal/portugal-specific.md` and `../docs/legal/consumer-protection.md` for what's required; `/legal-notice` page is the likely new home but currently has none of this. See decision log entry "Remove the site footer entirely."
- [ ] Switch internal nav links from plain `<a>` to `next/link` (currently full page reload on every sidebar click — inherited from `cataplasma-ui-kit`'s `NavLink`, built for cataplasma.net's anchor-only nav).
- [ ] Desktop sidebar (`SiteNav.tsx`) now matches the Store Figma Nav exactly (Collections/Legal link lists, no "Shop" group, no Cart link — confirmed intentional in Figma per decision log) — but this leaves desktop with no cart entry point at all above 1280px (mobile's `SiteMobileNav` still has one via `mainLinks`). Owner's call whether that's acceptable for v1 or needs a cart icon added somewhere not yet in the Figma file.
- [ ] Sidebar's "About me" link and Collections links now point at `/about` and `/#the-baka-gaijin-years`/`/#eigodojo` (plain anchors, not the Figma prototype's SCROLL_TO reactions) — ties into the existing open question above about cross-page scroll-to-Home-section behavior.
- [ ] Verify the mobile product grid 3-column bug (390px width) — the Home grid is now the skyline-packing `SkylineGrid` (not a fixed-column grid), so this needs re-checking against the new layout rather than assumed fixed.
- [ ] `/shop?type=...` redirect is now dead: Home's type-filter UI and filtering logic were removed to match Figma's hidden filter nav, so the query param has no effect. Decide whether to drop the redirect or reinstate filtering elsewhere.
- [ ] Catalog now has all 8 real Figma illustrations (4 per collection, see decision log) but pricing/variants are still placeholder (flat A4/A3/A2 €25/€35/€48 copied from the old lorem-ipsum pattern) — no real SKUs/pricing exist yet. One title ("Let's densha!") is duplicated across two different illustrations, carried over as-is from Figma.
- [ ] `Product.aspectRatio` (`content/products.ts`) is estimated from each Figma card's box dimensions, not measured from the real downloaded images — see `../website/home-media-grid.md`'s open items.
- [ ] Extend Playwright visual/a11y coverage beyond `/` to the rest of the v1 sitemap pages — partially done this session: `tests/layout.spec.ts` now sweeps the sidebar/main-column layout (no overlap, no horizontal scroll) across `/`, `/shop`, `/shop/broth-is-the-soul-of-ramen`, `/about`, `/cart` at 1024–1920px. `visual.spec.ts` and `a11y.spec.ts` still only cover `/`, and their snapshots are now stale against this session's UI changes (grid, sidebar, About video, real images) — not regenerated.

## Active — project-level (see `../docs/plan.md` for full sequencing)
- [ ] Positioning/audience decision — blocks real pricing, ad tests, marketing doc.
- [ ] Branding decision (Studio Cataplasma vs. separate name) — tracked in `../docs/project-brief.md#open-strategic-questions`.

## Active — project-level (continued)
- [ ] Decide how to stop the stale port-3100 dev server from masking code changes in local Playwright runs (`reuseExistingServer: false`, or just manual discipline) — see decision log "Stale port-3100 dev server was serving pre-rebuild markup."

## Active — design (Figma)
- [ ] Owner to confirm whether the Home page's per-collection "Description" copy (identical Japan/Pikachu paragraph duplicated across both Collection sections and the About section) is placeholder left over from duplicating the About block, or intentional reuse for now — see decision log "Collections added to Home page; sidebar scroll-to links and hygiene fixes."
- [ ] Run the same Figma-hygiene audit (naming/fills/nesting/tokens) on every subsequent page as it's built — not started: product detail (`/shop/[slug]`), cart, about, and the four legal pages.
- [ ] Extend the Nav "About"/Collections scroll-to interactions to work cross-page (navigate to Home, then scroll) once the About/product-detail/legal pages exist as their own Figma frames — not buildable yet since those frames don't exist. See decision log "Collections added to Home page; sidebar scroll-to links and hygiene fixes."
- [ ] Mobile/Tablet "Menu open" (side-drawer nav) mockup for the store — deliberately deferred when the old portfolio one was deleted in an earlier session.
- [ ] Give the Store file's Components page the full Library-style treatment (per-family gray sections, not just the one added for ProductCard) if the owner wants it to fully match the Library file's documentation format.

## Watching, not actively worked
- `a11y.spec.ts` fails on `/`: nav links (`text-link`, coral `#c9404f`) on the dark header background (`#181b20`) measure 3.55:1 contrast, short of WCAG AA's 4.5:1 minimum. Found this session while investigating an unrelated layout report; not fixed, owner's call. (Supersedes the previous footer-text contrast note below — that element no longer exists, see decision log.)
- `layout.spec.ts` checks for sidebar/main overlap and horizontal scroll, but not for a missing/zero padding gap between them — the bug fixed this session (`<main>` had no horizontal padding at all) wouldn't have been caught by it. Not extended yet; owner's call whether it's worth a dedicated assertion.
