# Tasks

Not for human reading. Current, active work only — finished/deferred items are removed (with a note on where their detail went), not left ticked. See `decision-log.md` for why things happened, `../docs/plan.md` for the overall project roadmap.

## Active — site/ (Part B)
Owner hasn't picked which of these to do next (as of 2026-12-02 handover):
- [ ] Switch internal nav links from plain `<a>` to `next/link` (currently full page reload on every sidebar click — inherited from `cataplasma-ui-kit`'s `NavLink`, built for cataplasma.net's anchor-only nav).
- [ ] Fix mobile product grid (still 3 columns at 390px width; pre-existing, unrelated to the nav rebuild).
- [ ] Extend Playwright visual/a11y coverage beyond `/` to the rest of the v1 sitemap pages.

## Active — project-level (see `../docs/plan.md` for full sequencing)
- [ ] Positioning/audience decision — blocks real pricing, ad tests, marketing doc.
- [ ] Branding decision (Studio Cataplasma vs. separate name) — tracked in `../docs/project-brief.md#open-strategic-questions`.

## Watching, not actively worked
- Contrast bug (footer text under axe's 4.5:1 contrast minimum) stopped reproducing after the nav rebuild, cause unidentified — recheck skeptically before assuming fixed.
- Stale dev server on port 3100 may be serving pre-edit markup — check `netstat -ano | grep ':3100'` if `pnpm dev`/`pnpm test` behave oddly.
