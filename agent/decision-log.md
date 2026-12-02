# Decision log

Not for human reading — see `docs/` topic pages for current state. One entry per real decision: what changed, why, what it replaced. Newest first. Routine fixes aren't logged here.

---

### 2026-12-02 — Prettier + pre-commit hook + `/handover` skill added to close the remaining scaffolding gaps
**Decision:** Add Prettier (`pnpm format`/`format:check`) and a Husky pre-commit hook (plain shell script running `prettier --check` on staged files, refuse-only, no auto-rewrite — lint-staged was tried first but needs Git ≥2.32, this machine has 2.31) to `site/`; add a project-level `/handover` skill (`.claude/skills/handover/`, named to match the other projects' convention — tried as `/wrap-up` first, renamed on request) implementing the scaffolding doc's session-end checklist.
**Why:** Owner asked to apply `project-scaffolding.md` in full; last session's handover had explicitly deferred these three items (Vitest and CI were deferred too, but those are reasoned deviations/open decisions already documented in `docs/tech/stack.md`, not gaps to silently close).
**Instead of:** Leaving them as open items in `docs/tech/stack.md`'s testing section.
**Status:** Done, committed on owner's request — `site/` at `6a18c95`, outer repo at `897e081`. Not done: a repo-wide `pnpm format --write` — it would reformat 19 pre-existing files in one unreviewed diff, which is a scope expansion beyond "add the tooling," so it's flagged in `docs/tech/stack.md` rather than run.

### 2026-12-02 — Adapt cataplasma-ui-kit's `Nav`/`MobileNav` for the shop's real routes
**Decision:** Replace the shop's standalone `SiteHeader`/`SiteFooter` with cataplasma.net's fixed-sidebar `Nav`/`MobileNav` (ported into `cataplasma-ui-kit` by Part A but never adopted by Part B), adapted from anchor-scroll links to real routes ("Shop" and "Legal" groups), keeping the Profile avatar/name slot.
**Why:** Owner asked the shop match cataplasma.net's actual template, including its fixed sidebar nav — Part B had quietly diverged from it.
**Instead of:** The separate top-bar `SiteHeader`/`SiteFooter` originally built because the kit's `Nav`/`MobileNav` looked single-page-portfolio-specific (anchor links, bio block, "Work"/"Contact" groups).
**Status:** Done, committed (`169b9ef`). Open follow-on: nav links are plain `<a>` tags (full page reload) inherited from the kit's `NavLink` — not yet switched to `next/link`.

### 2026-12-01 — Design-system reuse split into two parts
**Decision:** Part A — extract cataplasma.net's tokens/components into a standalone `cataplasma-ui-kit` repo (publishing via git dependency pinned to a tag/commit, no registry). Part B — consume that library in this project.
**Why:** Owner wanted the reuse mechanism decided explicitly rather than left implicit, and wanted `development-plan.md` kept short with decision history moved here instead.
**Instead of:** No prior explicit mechanism — "reuse cataplasma.net's components" was the plan without saying how.
**Status:** Part A done (Nav/MobileNav, tokens ported). Part A's own component gallery app (model: eigodojo's `apps/gallery`) not yet built. Part B in progress in `site/`.

### 2026-12-01 — Framework: Next.js/React/TypeScript/Tailwind (reverted from SvelteKit)
**Decision:** Match cataplasma.net's stack exactly: Next.js, React, TypeScript, Tailwind CSS v4.
**Why:** Owner confirmed cataplasma.net is Next.js (checked its `package.json` directly) and wants to literally reuse its `components/ui/` and `styles/tokens.css`, which only works same-framework.
**Instead of:** SvelteKit, decided earlier the same day on the owner's general preference, then reverted once the component-reuse mismatch was flagged.
**Status:** Final — recorded in `docs/website/website.md` and `docs/tech/stack.md`.

### 2026-12-01 — Datastore: Neon
**Decision:** Use Neon (Postgres) via the Vercel Marketplace integration for order records.
**Why:** Owner already has 2 free Supabase projects and Supabase's free tier caps at 2 projects/account and pauses after a week idle; Neon has no project cap, scales to zero, and bills through the Vercel invoice if ever upgraded. Confirmed compatible with Vercel's free Hobby plan.
**Instead of:** Supabase (used on the owner's other projects) — ruled out here purely by the account-level project cap, not a quality judgment.
**Status:** Final — see `docs/website/website.md` findings and `docs/tech/stack.md`. Open: exact current Neon free-tier numbers not confirmed on Neon's live pricing page.

### 2026-12-01 — Storefront: custom-built, not a marketplace or hosted platform
**Decision:** Build a custom Next.js site rather than using Etsy, Shopify, or WooCommerce.
**Why:** Owner's call — owner is a developer, so build execution isn't the constraint; a custom site integrates directly against Prodigi's print API rather than needing a pre-built storefront connector.
**Instead of:** Etsy (marketplace) / Shopify / WooCommerce (hosted platforms), previously under consideration in `docs/ecommerce/ecommerce.md`.
**Status:** Final — see `docs/website/website.md`.

### 2026-11-30 — Fulfillment partner: Prodigi
**Decision:** Use Prodigi for print-on-demand fulfillment.
**Why:** See reasoning in `docs/ecommerce/sales-scope-and-fulfillment.md#decision`.
**Instead of:** Other POD options considered there (Gelato, Printful).
**Status:** Final — sandbox API integration still open (see `docs/tech/stack.md` open items).
