# Handover — 2026-12-02 (session 5)

Read this first in a new session. Decision history: [decision-log.md](decision-log.md). Active work: [tasks.md](tasks.md). Owner profile/house rules: [context.md](context.md).

## Where we are
Owner reported the sidebar appearing to overlap/go under the main column at `site/`, near the 1280px breakpoint where the fixed sidebar appears. Extensive investigation (headless Chromium, every pixel 1270–1290, fresh-load and live-resize, against both this site and the cataplasma.net reference) found no DOM-level overlap anywhere. Switching to real installed Chrome reproduced the owner's exact measured width — the real cause was the footer and the fixed sidebar sharing the identical `bg-nav` color with no border between them, so the two elements visually blended into one shape at the point where they met, with no actual overlap in the box model. Owner asked to remove the footer outright rather than add a border. Along the way, this also surfaced and corrected a testing-methodology gap (see decision log: "Testing escalation policy").

Nothing has been committed. `site/` and the outer repo both have uncommitted changes (see below) — this is intentional, per the no-auto-commit rule; owner hasn't asked for a commit this session.

## Done this session
- Added `site/tests/layout.spec.ts`: a permanent regression sweep asserting the sidebar never overlaps `<main>` and no horizontal scrollbar appears, across 11 widths (1024–1920px, bracketing the 1280px breakpoint) × 5 pages (`/`, `/shop`, `/shop/coastal-cliffs`, `/about`, `/cart`) = 55 checks, all passing on bundled Chromium.
- Removed `site/components/SiteFooter.tsx` and its use in `site/app/layout.tsx`, per explicit owner instruction. **This also removed the site's only copy of required Portuguese legal-notice content** (RAL/ADR disclosure, Livro de Reclamações Eletrónico, copyright) — flagged as an open task, not resolved.
- Found (incidentally, via an a11y test run) a pre-existing, unrelated contrast failure: sidebar/mobile-nav links (`text-link` coral on the dark header background) measure 3.55:1, below WCAG AA's 4.5:1. Not fixed — owner's call.
- Corrected a testing-methodology gap and documented it generally: `C:\Users\31658\Desktop\scaffolding\project-scaffolding.md` §2.4 now states the escalation policy (fast/simple tool first — Playwright on bundled Chromium — escalate to real installed Chrome only once a reported bug won't reproduce after a couple of tries, replicating the exact environment; flag an escalation before reaching for a new tool, but don't re-ask permission for subsequent steps once that pattern's been flagged once). `site/docs/tech/stack.md`'s testing section updated to match. `site/playwright.config.ts` itself is unchanged (still bundled Chromium — real Chrome stays an on-demand debugging tool, not baked into the suite).
- Logged both decisions in `agent/decision-log.md`.

## Not done / explicitly flagged (not silent gaps)
- **Legal-notice content has no home right now.** Needs an owner decision: put it back on `/legal-notice`, somewhere else, or restore a (bordered, not color-matched) footer. See the new top item in `tasks.md`.
- **The nav-link contrast failure is unfixed.** Separate from everything else this session touched; owner's call whether/when to address it.
- `visual.spec.ts` and `a11y.spec.ts` still only cover the `/` route — `tasks.md`'s existing "extend coverage" item is partially addressed (layout coverage only), not closed.

## Next task
Owner's call: decide where the legal-notice content goes, or pick up anything else in `tasks.md` (nav → `next/link`, mobile grid, positioning/branding decisions).

## Resume line
"Read agent/handover.md and agent/tasks.md, then continue."
