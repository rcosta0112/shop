# Tasks

Not for human reading. Current, active work only — finished/deferred items are removed (with a note on where their detail went), not left ticked. See `decision-log.md` for why things happened, `../docs/plan.md` for the overall project roadmap.

## Active — site/ (Part B)
Owner hasn't picked which of these to do next (as of 2026-12-02 handover):
- [ ] Write real copy for `/about`, `/privacy`, `/terms`, `/shipping-returns`, `/legal-notice` — all now use the shared `TextPage` template (see decision log "Shared `TextPage` template for secondary pages") but every meta/body field is lorem ipsum placeholder, by owner's explicit instruction not to write copy.
- [ ] Decide where the Portuguese legal-notice content goes now that `SiteFooter` (its only home) has been removed: RAL/ADR dispute-resolution disclosure, Livro de Reclamações Eletrónico line, copyright. See `../docs/legal/portugal-specific.md` and `../docs/legal/consumer-protection.md` for what's required; `/legal-notice` page is the likely new home but currently has none of this. See decision log entry "Remove the site footer entirely."
- [ ] Switch internal nav links from plain `<a>` to `next/link` (currently full page reload on every sidebar click — inherited from `cataplasma-ui-kit`'s `NavLink`, built for cataplasma.net's anchor-only nav).
- [ ] Verify the mobile product grid 3-column bug (390px width) — looks incidentally fixed by the new flat `Grid cols={2}` on Home (see decision log "Home page rebuilt in code to match Figma Collections layout"), but wasn't the target of that change and is only checked via a visual screenshot so far.
- [ ] `/shop?type=...` redirect is now dead: Home's type-filter UI and filtering logic were removed to match Figma's hidden filter nav, so the query param has no effect. Decide whether to drop the redirect or reinstate filtering elsewhere.
- [ ] Catalog only has 2 products per Collection (4 total, split 2/2) — thin for the 2-column grid. Add more placeholder products if a fuller grid is wanted before real artwork lands.
- [ ] Extend Playwright visual/a11y coverage beyond `/` to the rest of the v1 sitemap pages — partially done this session: `tests/layout.spec.ts` now sweeps the sidebar/main-column layout (no overlap, no horizontal scroll) across `/`, `/shop`, `/shop/coastal-cliffs`, `/about`, `/cart` at 1024–1920px. `visual.spec.ts` and `a11y.spec.ts` still only cover `/`.

## Active — project-level (see `../docs/plan.md` for full sequencing)
- [ ] Positioning/audience decision — blocks real pricing, ad tests, marketing doc.
- [ ] Branding decision (Studio Cataplasma vs. separate name) — tracked in `../docs/project-brief.md#open-strategic-questions`.

## Active — project-level (continued)
- [ ] Decide how to stop the stale port-3100 dev server from masking code changes in local Playwright runs (`reuseExistingServer: false`, or just manual discipline) — see decision log "Stale port-3100 dev server was serving pre-rebuild markup."

## Active — site/ (blocked)
- [ ] Implement the Home page media grid (equal-area skyline packing) in `site/` — design decided
  and prototyped (`masonry-demo.html`, repo root; writeup in `../website/home-media-grid.md`). The
  Collections layout now exists in code using a plain `Grid cols={2}` placeholder (see decision
  log "Home page rebuilt in code to match Figma Collections layout"); swap in the skyline-packing
  layout once that work is ready to land.

## Active — design (Figma)
- [ ] Owner to confirm whether the Home page's per-collection "Description" copy (identical Japan/Pikachu paragraph duplicated across both Collection sections and the About section) is placeholder left over from duplicating the About block, or intentional reuse for now — see decision log "Collections added to Home page; sidebar scroll-to links and hygiene fixes."
- [ ] Run the same Figma-hygiene audit (naming/fills/nesting/tokens) on every subsequent page as it's built — not started: product detail (`/shop/[slug]`), cart, about, and the four legal pages.
- [ ] Extend the Nav "About"/Collections scroll-to interactions to work cross-page (navigate to Home, then scroll) once the About/product-detail/legal pages exist as their own Figma frames — not buildable yet since those frames don't exist. See decision log "Collections added to Home page; sidebar scroll-to links and hygiene fixes."
- [ ] Mobile/Tablet "Menu open" (side-drawer nav) mockup for the store — deliberately deferred when the old portfolio one was deleted in an earlier session.
- [ ] Give the Store file's Components page the full Library-style treatment (per-family gray sections, not just the one added for ProductCard) if the owner wants it to fully match the Library file's documentation format.

## Watching, not actively worked
- `a11y.spec.ts` fails on `/`: nav links (`text-link`, coral `#c9404f`) on the dark header background (`#181b20`) measure 3.55:1 contrast, short of WCAG AA's 4.5:1 minimum. Found this session while investigating an unrelated layout report; not fixed, owner's call. (Supersedes the previous footer-text contrast note below — that element no longer exists, see decision log.)
- `layout.spec.ts` checks for sidebar/main overlap and horizontal scroll, but not for a missing/zero padding gap between them — the bug fixed this session (`<main>` had no horizontal padding at all) wouldn't have been caught by it. Not extended yet; owner's call whether it's worth a dedicated assertion.
