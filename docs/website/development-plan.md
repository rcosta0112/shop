# Development Plan — Website

Status: planning, no code written yet. Covers getting a responsive placeholder site onto the
decided stack, in sync with the Studio Cataplasma design system, with a test/QA setup — not the
e-commerce build itself (see [Out of scope](#out-of-scope) below; that's already covered in
[website.md](website.md)).

## Stack (decided 2026-12-01, owner's call — not sourced, decision not a research finding)

- **Framework:** Next.js, React, TypeScript — same stack as `cataplasma.net`, the Studio Cataplasma design-system project (changed from an earlier SvelteKit decision the same day, once that mismatch was flagged).
- **Styling:** Tailwind CSS (v4, CSS-first `@theme`, matching cataplasma.net).
- **Database:** Neon (already decided in [website.md](website.md), via the Vercel Marketplace integration).
- **Hosting:** Vercel (already decided in [website.md](website.md)).
- **Form primitives: Headless UI** (Tailwind Labs) — owner's call, 2026-12-01 (**not sourced** — decision, not a research finding). cataplasma.net has no form components to reuse (no forms on that site), and this project needs a few (variant picker, quantity stepper, cookie-consent checkbox) — Headless UI's small unstyled primitive set (Listbox, RadioGroup, Checkbox, Switch) is wrapped in new components styled from `tokens.css`, rather than adopting shadcn/ui's pre-styled defaults (which would need to be unwound first) or a full styled library (Chakra/Mantine), which would compete with the existing `Button`/`Link`/tokens system. Picked over Radix Primitives directly for its smaller surface area matching this project's actual need; over Base UI for being newly-stable (v1 in [early 2026](https://www.infoq.com/news/2026/02/baseui-v1-accessible)) and so the riskier pick for a project this size.
- Fully responsive, all breakpoints.

## Reference projects

- **`C:\Users\31658\Work\cataplasma.net`** — the studio's portfolio site, and the project that owns the Studio Cataplasma design system. Next.js, React, TypeScript, Tailwind CSS v4. Same stack as this project now, so its component library, tokens, and QA setup can be reused directly rather than re-implemented. Holds the design-system documentation (`doc/design-system.md`), the token source (`styles/tokens.css`), the component library (`components/ui/`), and a mature Playwright QA setup (`doc/qa-protocol.md`, `doc/qa-manual.md`).
- **`C:\Users\31658\Desktop\Eigodojo\eigodojo`** — a separate product, different stack (SvelteKit, Supabase), not the design-system source. Still useful as a second example of test-suite and manual-QA documentation structure (`doc/tech/testing.md`, `doc/work/tasks/qa.md`), used alongside cataplasma.net's below rather than in place of it.

## Design system

Per cataplasma.net's `doc/design-system.md`: the Figma variables are the token source of truth, mirrored into `styles/tokens.css` + a Tailwind `@theme`. Same framework now, so this project pulls those files in directly rather than porting values by hand — see Pass 1.

Component inventory to reuse (from cataplasma.net's `doc/design-system.md` component table and `components/ui/`): `Button`, `Link`, `Icon`, `Avatar`, `NavLink`/`ContactLink`, `Nav`, `RandomTagline`, `MetaBlock`, `ProjectMedia`, `ProjectVideo`, `ProjectCard`, `Lightbox`, `ScrollTop`, `Section`/`Container`/`Stack`/`Grid`. Reuse what the sitemap below actually needs first; flag to the owner before building anything new that has no cataplasma.net equivalent (e.g. a poster-size/variant picker) rather than inventing it unprompted.

Figma file: [Studio Cataplasma — Portfolio](https://www.figma.com/design/tgoAVl6bJn6iilh2K0V1xH/Studio-Cataplasma---Portfolio?node-id=47-2&p=f&t=cwoocuTnM3Tb9XbF-11).

## Issues flagged

1. **No framework mismatch now.** Resolved by switching to Next.js/React — the earlier SvelteKit decision would have required porting every component by hand; same stack means `components/ui/` and `styles/tokens.css` can be brought in largely as-is.
2. **How "reuse" happens mechanically is still open.** Options: a shared package/monorepo between cataplasma.net and this project, vs. copying the relevant files into this repo and letting them drift. Neither is decided yet — flagging so it's a deliberate choice, not a default (tracked as an open item in Pass 1).
3. **No conflict found on:** Neon, Vercel hosting, TypeScript, Tailwind v4, full responsiveness, or the design-system source of truth (Figma variables).

## Passes

Each pass is meant to be checked on its own before starting the next.

### Pass 0 — Confirm the reuse mechanism (no code)

- Decide how cataplasma.net's components/tokens get into this project: shared package (e.g. a small internal npm package or monorepo workspace) vs. a one-time copy into this repo. Affects every later pass, so it's resolved first.
- Confirm scope split: this plan covers scaffold, design-system reuse, placeholder pages, and test/QA infrastructure. The e-commerce build (Prodigi, Stripe, order pipeline, legal copy) stays in website.md's existing build plan and picks up once Pass 3 here is done — not duplicated in this doc.

**Validate:** owner picks a reuse mechanism before any code is written.

### Pass 1 — Scaffold and design tokens

- Next.js project, TypeScript, Tailwind v4 CSS-first config — same setup as cataplasma.net's `package.json`/`postcss.config.mjs`/`tsconfig.json`.
- Bring in `styles/tokens.css` from cataplasma.net via the Pass 0 mechanism, rather than re-deriving token values.
- Deploy an empty skeleton to Vercel; confirm Neon is provisioned via the Vercel Marketplace integration (per website.md's existing decision).

**Validate:** the deployed empty page renders with the correct brand font and colours; typecheck and lint are green; a Neon connection is smoke-tested from a serverless function.

### Pass 2 — Component library (reused, not rebuilt)

- Bring in the component inventory above from cataplasma.net's `components/ui/` via the Pass 0 mechanism.
- Build the new form primitives this project needs that cataplasma.net has no equivalent for (variant picker, quantity stepper, cookie-consent checkbox) on top of Headless UI (see [Stack](#stack-decided-2026-12-01-owners-call--not-sourced-decision-not-a-research-finding) decision above), styled from `tokens.css` to match the reused components rather than Headless UI's unstyled defaults.
- Build a component gallery route (cataplasma.net doesn't have one standalone; model it on eigodojo's `apps/gallery`) as the one place every component's variants and states are visible, used for both accessibility and visual-regression testing — covers the new form primitives too, not just the reused inventory.

**Validate:** gallery deployed; each component's variants match cataplasma.net's; new form primitives pass the same `axe-core` check; `axe-core` runs clean on the gallery.

### Pass 3 — Placeholder pages on the sitemap

- Build the v1 sitemap already defined in [website.md](website.md#sitemap-v1) (Home, `/shop`, `/shop/[illustration]`, `/cart`, `/checkout/success`, `/checkout/cancel`, `/about`, the legal pages, API routes stubbed with no real logic yet) using only components from Pass 2, placeholder copy, real routing, full responsiveness at the design system's breakpoints.

**Validate:** every sitemap route loads with no console errors at each breakpoint (smoke test); visually matches cataplasma.net's style by eye.

### Pass 4 — Automated test suite

cataplasma.net's own Playwright setup is now directly reusable (same framework), so this pass is largely "bring the config over and point it at this project's routes," per its `doc/qa-protocol.md` Tier 1:

| Check | Source | What it covers |
|---|---|---|
| Types | cataplasma.net (`typecheck`: `next typegen` + `tsc --noEmit`) | Whole project |
| Format and lint | cataplasma.net (Prettier + ESLint, `prettier-plugin-tailwindcss`) | Whole repo |
| Unit tests | add if/when real logic exists (cart math, variant pricing) — cataplasma.net has none yet either | Any non-trivial logic by this point |
| End-to-end smoke | cataplasma.net `smoke` suite pattern | Every sitemap route loads, no console errors, no horizontal scroll |
| Accessibility | cataplasma.net `a11y` suite (`@axe-core/playwright`) | WCAG 2.2 AA, zero violations, on the gallery and the sitemap pages |
| Cross-browser automated | cataplasma.net `qa-protocol.md` Tier 1 projects | `desktop-chromium`, `desktop-firefox`, `desktop-webkit`, `tablet-webkit`, `mobile-chromium`, `mobile-webkit` |
| Visual regression | cataplasma.net `visual` suite (`test:visual`, `--grep @visual`) | Screenshots of the gallery and key page sections per project/viewport; reported, not blocking |

CI on push/PR (GitHub Actions), same two-branch pattern as cataplasma.net (`staging` → `main`, Tier 1 required before merge per its `README.md` release workflow) — not yet decided here whether this project needs the same branch split or can stay simpler at this size.

**Validate:** the full check command passes locally and in CI; visual baselines are committed; a deliberately broken route or component is caught by the suite, to confirm the tests actually catch something.

### Pass 5 — Manual cross-browser QA protocol

- Write `docs/website/qa-protocol.md` and `qa-manual.md`, copied and adapted from cataplasma.net's `doc/qa-protocol.md` / `doc/qa-manual.md`: same Tier 1/2/3 structure, same device matrix (iPhone, iPad old + new, Samsung, OnePlus Nord, MacBook, Windows PC, unless the owner has a different set for this project), same "do → expect" checklist format with a dated results log.
- Add eigodojo's reproduce-first rule (a reported bug is reproduced before it's fixed; if it can't be reproduced, stop and say what's needed) as the one addition cataplasma.net's own protocol doesn't already state.

**Validate:** one full manual pass is run and logged (date, devices, result) before placeholder pages are considered done.

### Pass 6 — Push placeholder pages into Figma

- Push each placeholder route/breakpoint as a frame into the Studio Cataplasma Figma file, as the first draft the owner will hand-edit.
- Document the round-trip (how the push happened, and the "check a screen against Figma" step for later), modeled on eigodojo's `doc/how-to/check-a-screen-against-figma.md` (cataplasma.net has no equivalent doc yet).

**Validate:** owner opens each pushed frame in Figma and confirms it matches the live placeholder page before hand-editing starts.

### Pass 7 — Bring code back in sync with the hand-edited Figma (ongoing loop)

- Once the owner hand-edits frames, run fidelity-check passes (two automated passes per screen, then hand touch-up — eigodojo's stated limit) to update the code to match.
- From this point, Figma is the single source of truth for visuals; `tokens.css` and components get diffed against Figma, not the other way around. If the Pass 0 mechanism is a shared package with cataplasma.net, decide then whether fixes flow back upstream to it too.

**Validate:** a sample hand-edited frame matches its live page after the sync pass, confirmed by the owner.

## Out of scope

The e-commerce build — Prodigi API integration, Stripe checkout, the order pipeline, and the legal/VAT page copy — is already planned in [website.md](website.md)'s "Build plan" (its steps 3–8). This plan only gets the stack, design-system reuse, placeholder pages, and test/QA infrastructure in place first; website.md's build plan picks up from there once Pass 3 above is done.
