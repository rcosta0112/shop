# Development Plan — Website

Status: planning, no code written yet. Covers getting a responsive placeholder site onto the
decided stack, in sync with the Studio Cataplasma design system, with a test/QA setup — not the
e-commerce build itself (that's in [website.md](website.md)).

## Stack

- **Framework:** Next.js, React, TypeScript (same as `cataplasma.net`).
- **Styling:** Tailwind CSS v4, CSS-first `@theme`.
- **Database:** Neon. **Hosting:** Vercel. (Both decided in [website.md](website.md).)
- **Form primitives:** Headless UI, styled from the design-system tokens.
- Fully responsive, all breakpoints.

## Design system

Source: `C:\Users\31658\Work\cataplasma.net` (`doc/design-system.md`, `styles/tokens.css`,
`components/ui/`). Reused, not rebuilt — see Part A below. Figma file:
[Studio Cataplasma — Portfolio](https://www.figma.com/design/tgoAVl6bJn6iilh2K0V1xH/Studio-Cataplasma---Portfolio?node-id=47-2&p=f&t=cwoocuTnM3Tb9XbF-11).

Refactoring cataplasma.net itself to consume the extracted library is **out of scope** here —
handled on its next portfolio update.

## Part A — Standalone design-system library

New, separate repo. Extracts cataplasma.net's tokens and components into a reusable package
(not yet named/scaffolded).

1. Scaffold the library repo; decide publishing mechanism (private npm registry, git dependency, or workspace link).
2. Port `styles/tokens.css` + Tailwind `@theme` into the library.
3. Port the component inventory: `Button`, `Link`, `Icon`, `Avatar`, `NavLink`/`ContactLink`, `Nav`, `RandomTagline`, `MetaBlock`, `ProjectMedia`, `ProjectVideo`, `ProjectCard`, `Lightbox`, `ScrollTop`, `Section`/`Container`/`Stack`/`Grid`.
4. Component gallery (model on eigodojo's `apps/gallery`) inside the library repo, for visual/accessibility testing of the library itself.

**Validate:** gallery deployed; each component matches cataplasma.net's current look; `axe-core` clean.

## Part B — Implement the library on this project

1. Scaffold this Next.js project; install the library from Part A.
2. Build this project's own form primitives with no cataplasma.net equivalent (variant picker, quantity stepper, cookie-consent checkbox), styled to match the library.
3. Build the v1 sitemap ([website.md](website.md#sitemap-v1): Home, `/shop`, `/shop/[illustration]`, `/cart`, `/checkout/success`, `/checkout/cancel`, `/about`, legal pages, stubbed API routes) using only library components + the new primitives.
4. Automated tests: port cataplasma.net's Playwright setup (`doc/qa-protocol.md` Tier 1) — types, lint, e2e smoke, accessibility, cross-browser, visual regression.
5. Manual QA protocol: adapt cataplasma.net's `doc/qa-protocol.md`/`qa-manual.md` (same Tier 1/2/3 structure, device matrix) into `docs/website/qa-protocol.md`/`qa-manual.md`, plus eigodojo's reproduce-first rule.
6. Push placeholder pages into the Studio Cataplasma Figma file as a first draft; document the round-trip (model on eigodojo's `check-a-screen-against-figma.md`).
7. Ongoing loop: sync code to hand-edited Figma frames (two automated passes + hand touch-up per screen, per eigodojo's limit). Figma becomes the source of truth for visuals from this point.

**Validate per step:** deployed smoke test → sitemap loads clean at all breakpoints → full check suite green in CI, baselines committed → one logged manual QA pass → owner confirms pushed Figma frames match live pages → owner confirms a synced frame matches its page.

## Out of scope

- E-commerce build (Prodigi, Stripe, order pipeline, legal copy) — [website.md](website.md)'s build plan, picks up after Part B step 3.
- Refactoring cataplasma.net to consume the Part A library — next portfolio update.
