# Tasks

Not for human reading. Current, active work only — finished/deferred items are removed (with a note on where their detail went), not left ticked. See `decision-log.md` for why things happened, `../docs/plan.md` for the overall project roadmap.

## Active — site/ (Part B)
Owner hasn't picked which of these to do next (as of 2026-12-02 handover):
- [ ] Decide where the Portuguese legal-notice content goes now that `SiteFooter` (its only home) has been removed: RAL/ADR dispute-resolution disclosure, Livro de Reclamações Eletrónico line, copyright. See `../docs/legal/portugal-specific.md` and `../docs/legal/consumer-protection.md` for what's required; `/legal-notice` page is the likely new home but currently has none of this. See decision log entry "Remove the site footer entirely."
- [ ] Switch internal nav links from plain `<a>` to `next/link` (currently full page reload on every sidebar click — inherited from `cataplasma-ui-kit`'s `NavLink`, built for cataplasma.net's anchor-only nav).
- [ ] Fix mobile product grid (still 3 columns at 390px width; pre-existing, unrelated to the nav rebuild).
- [ ] Extend Playwright visual/a11y coverage beyond `/` to the rest of the v1 sitemap pages — partially done this session: `tests/layout.spec.ts` now sweeps the sidebar/main-column layout (no overlap, no horizontal scroll) across `/`, `/shop`, `/shop/coastal-cliffs`, `/about`, `/cart` at 1024–1920px. `visual.spec.ts` and `a11y.spec.ts` still only cover `/`.

## Active — project-level (see `../docs/plan.md` for full sequencing)
- [ ] Positioning/audience decision — blocks real pricing, ad tests, marketing doc.
- [ ] Branding decision (Studio Cataplasma vs. separate name) — tracked in `../docs/project-brief.md#open-strategic-questions`.

## Watching, not actively worked
- `a11y.spec.ts` fails on `/`: nav links (`text-link`, coral `#c9404f`) on the dark header background (`#181b20`) measure 3.55:1 contrast, short of WCAG AA's 4.5:1 minimum. Found this session while investigating an unrelated layout report; not fixed, owner's call. (Supersedes the previous footer-text contrast note below — that element no longer exists, see decision log.)
- Stale dev server on port 3100 may be serving pre-edit markup — check `netstat -ano | grep ':3100'` if `pnpm dev`/`pnpm test` behave oddly.
