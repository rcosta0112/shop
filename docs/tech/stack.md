# Tech stack

Status: decided for the website build; e-commerce integrations (Prodigi, payments) are in progress. See `../agent/decision-log.md` for the history behind each choice below.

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
Source of truth for now: **code** (cataplasma.net's `styles/tokens.css` / `components/ui/`), extracted into a standalone library, `cataplasma-ui-kit` (git-dependency package, no registry — see decision log 2026-12-01). This is separate from the Figma side: a standalone [Studio Cataplasma — Library](https://www.figma.com/design/aNwRHSpbTSD3p49UJMc6C8/Studio-Cataplasma---Library) Figma file now holds the shared components/text styles/variables (published as a team library), consumed by the [Studio Cataplasma — Portfolio](https://www.figma.com/design/tgoAVl6bJn6iilh2K0V1xH/Studio-Cataplasma---Portfolio) file and by a new [Studio Cataplasma — Store](https://www.figma.com/design/b6QNMDyMBQeYT4ymCfE0ly/Studio-Cataplasma---Store) file (duplicated from the portfolio; the Home/Shop page is mocked up at Desktop/Tablet/Mobile, built from the live `site/` code and the library's components — see decision log 2026-12-02). Per `development-plan.md`'s Part B step 6–7, Figma is still not the source of truth for this codebase — the plan is to push built pages into Figma first, then switch to Figma-as-source-of-truth once that sync loop is established. **Until that switch happens, code wins if code and Figma disagree.**

Refactoring cataplasma.net itself to consume `cataplasma-ui-kit` is out of scope here (deferred to cataplasma.net's next portfolio update).

Secondary, text-heavy pages (`/about`, `/privacy`, `/terms`, `/shipping-returns`, `/legal-notice`) share a `components/TextPage.tsx` template: title over a two-column layout (meta/info column + body column), mirroring `cataplasma-ui-kit`'s `ProjectCard` split. Uses the default `Container` (not `measure="measure"`), so the main column matches the shop/home pages' width.

## Testing (site/)
In place: Playwright (visual regression, a sidebar/main-column layout sweep across the 1024–1920px range in `tests/layout.spec.ts`, and `@axe-core/playwright` accessibility), ESLint, TypeScript (`tsc` via Next.js build), Prettier (`pnpm format`/`format:check`), a Husky pre-commit hook (shell script, no lint-staged — this machine's Git 2.31 predates lint-staged's 2.32 minimum) running `prettier --check` on staged files (refuses unformatted commits, never auto-rewrites).
The `desktop` Playwright project uses bundled Chromium (the fast default). Note for debugging: bundled Chromium's overlay scrollbars don't reserve layout width the way real Chrome's classic scrollbar does (~15px) — if a reported layout bug near a breakpoint won't reproduce here after a couple of tries, escalate to real Chrome (`chromium.launch({ channel: "chrome" })`, needs `npx playwright install chrome`) rather than concluding there's no bug. See [project-scaffolding.md](C:\Users\31658\Desktop\scaffolding\project-scaffolding.md) §2.4.
`webServer.reuseExistingServer: !CI` (port 3100) means a stale `pnpm dev`/`pnpm test` process left running from before a code change will be reused as-is — test runs then silently validate old markup. If a bug won't reproduce locally, check `netstat -ano | grep ':3100'` and kill any pre-existing process before trusting a green run.
Not yet set up, per the project-scaffolding default stack:
- Vitest (unit tests) — not needed yet; nothing here is logic-heavy enough to warrant it
- CI (no `.github/workflows` yet — not an oversight, just not decided; per scaffolding guidance this should be an explicit written call, not a silent gap, once the site has enough surface area to make CI worth the setup cost)

Open: `pnpm format:check` currently flags 19 pre-existing files as unformatted (whitespace/quote-style only, from before Prettier was added). The pre-commit hook only checks files staged in a commit, so this doesn't block anything — but a one-time `pnpm format` across the repo is a broad, unreviewed diff and wasn't run without asking first.

## Open items
- [ ] Confirm current Neon free-tier limits directly on Neon's pricing page.
- [ ] Verify Prodigi API details against the v5 reference (v4 confirmed; v5 page didn't fully load on fetch).
- [ ] Stripe vs. Mollie final call — owner researching separately.
- [ ] `cataplasma-ui-kit` component gallery app (Part A follow-up, model: eigodojo's `apps/gallery`) not yet built.
