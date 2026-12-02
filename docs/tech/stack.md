# Tech stack

Status: decided for the website build; e-commerce integrations (Prodigi, payments) are in progress. See `agent/decision-log.md` for the history behind each choice below.

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js, React, TypeScript | Matches `cataplasma.net` (the Studio Cataplasma design-system project) exactly, so its `components/ui/` and `styles/tokens.css` can be reused rather than re-implemented. Briefly decided as SvelteKit on 2026-12-01, reverted same day once that mismatch was flagged. |
| Styling | Tailwind CSS v4, CSS-first `@theme` | Matches `cataplasma.net`. |
| Form primitives | Headless UI | Styled from the design-system tokens; used for primitives with no cataplasma.net equivalent (variant picker, quantity stepper, cookie-consent checkbox). |
| Hosting | Vercel | Owner's call, not sourced (decision, not a research finding). |
| Datastore | Neon (Postgres), via Vercel Marketplace integration | Free alternative to Supabase, whose free tier caps at 2 projects/account (owner already at that cap on other projects) and pauses after a week idle. Confirmed compatible with Vercel's free Hobby plan. |
| Fulfillment | Prodigi (print API) | See `../ecommerce/sales-scope-and-fulfillment.md#decision`. |
| Payments | Stripe (current lean; still being researched) | EEA consumer card rate (1.5% + €0.25) is lower than Mollie's (1.80% + €0.25) on their own pricing pages; not yet checked whether Mollie's EU-local payment methods matter for this audience. See `../website/website.md#payment-processing-sourced`. |

## Design-system reuse
Source of truth for now: **code** (cataplasma.net's `styles/tokens.css` / `components/ui/`), extracted into a standalone library, `cataplasma-ui-kit` (git-dependency package, no registry — see decision log 2026-12-01). The Studio Cataplasma Figma file exists ([link](https://www.figma.com/design/tgoAVl6bJn6iilh2K0V1xH/Studio-Cataplasma---Portfolio?node-id=47-2&p=f&t=cwoocuTnM3Tb9XbF-11)) but per `development-plan.md`'s Part B step 6–7, it is not yet the source of truth — the plan is to push built pages into Figma first, then switch to Figma-as-source-of-truth once that sync loop is established. **Until that switch happens, code wins if code and Figma disagree.**

Refactoring cataplasma.net itself to consume `cataplasma-ui-kit` is out of scope here (deferred to cataplasma.net's next portfolio update).

## Testing (site/)
In place: Playwright (visual regression, a sidebar/main-column layout sweep across the 1024–1920px range in `tests/layout.spec.ts`, and `@axe-core/playwright` accessibility), ESLint, TypeScript (`tsc` via Next.js build), Prettier (`pnpm format`/`format:check`), a Husky pre-commit hook (shell script, no lint-staged — this machine's Git 2.31 predates lint-staged's 2.32 minimum) running `prettier --check` on staged files (refuses unformatted commits, never auto-rewrites).
The `desktop` Playwright project uses bundled Chromium (the fast default). Note for debugging: bundled Chromium's overlay scrollbars don't reserve layout width the way real Chrome's classic scrollbar does (~15px) — if a reported layout bug near a breakpoint won't reproduce here after a couple of tries, escalate to real Chrome (`chromium.launch({ channel: "chrome" })`, needs `npx playwright install chrome`) rather than concluding there's no bug. See [project-scaffolding.md](C:\Users\31658\Desktop\scaffolding\project-scaffolding.md) §2.4.
Not yet set up, per the project-scaffolding default stack:
- Vitest (unit tests) — not needed yet; nothing here is logic-heavy enough to warrant it
- CI (no `.github/workflows` yet — not an oversight, just not decided; per scaffolding guidance this should be an explicit written call, not a silent gap, once the site has enough surface area to make CI worth the setup cost)

Open: `pnpm format:check` currently flags 19 pre-existing files as unformatted (whitespace/quote-style only, from before Prettier was added). The pre-commit hook only checks files staged in a commit, so this doesn't block anything — but a one-time `pnpm format` across the repo is a broad, unreviewed diff and wasn't run without asking first.

## Open items
- [ ] Confirm current Neon free-tier limits directly on Neon's pricing page.
- [ ] Verify Prodigi API details against the v5 reference (v4 confirmed; v5 page didn't fully load on fetch).
- [ ] Stripe vs. Mollie final call — owner researching separately.
- [ ] `cataplasma-ui-kit` component gallery app (Part A follow-up, model: eigodojo's `apps/gallery`) not yet built.
