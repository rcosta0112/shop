# Agent context — Print Shop project

Not for human reading. Working memory/context for the assistant across sessions. Human-facing output goes in `/docs`.

## Project
Feasibility study for an online shop selling the owner's illustrations as posters (multiple sizes) and merch (t-shirts, mugs).

## Owner profile
- Designer + software developer. Do not explain design/dev concepts unless asked.
- No background in e-commerce or social media marketing — explain these plainly, assume zero prior knowledge.
- Art is already finished; only print-format prep remains (owner's own work, not ours to plan unless asked).
- Sells **original illustrations**, not generic/stock designs — this is already the product differentiator against competitors (Displate, Desenio, Juniqe, etc. largely sell generic or third-party-uploaded designs). Do not frame "lack of differentiation vs. competitors" as an open problem; the open question is audience/positioning for the existing art, not whether the art itself differentiates.
- Budget constraint: $0 to near-$0 at launch. Favor slow/organic approaches over paid ones. Flag any option that requires spend.

## House rules (apply to all docs in /docs)
- No editorializing or opinions from the agent.
- Every factual statement must be sourced (cite it).
- Anything not sourced must be explicitly tagged "(not sourced)".
- One doc per topic, each topic in its own `/docs/<topic>/` folder, kept short. Current topics: marketing, e-commerce, business (registration & taxes), legal. Branding (Studio Cataplasma vs. separate brand) will get its own folder when we reach it.
- Research/working notes that aren't meant for human reading live in `/agent`, not in `/docs`.

## Status log
- 2026-11-30: Set up folder structure (`/docs` human-readable, `/agent` working memory). Created brief + empty marketing.md and ecommerce.md skeletons. No research performed yet.
- 2026-11-30: Restructured `/docs` into one folder per topic (`marketing/`, `ecommerce/`, `business/`). Added `business/business.md` with first-pass sourced research on Portugal company registration options (recibos verdes / ENI / Sociedade Unipessoal Lda), VAT exemption threshold (art. 53, €15,000/yr), first-year Social Security exemption, and 2026 IRC rates. Several figures flagged as needing primary-source verification (see Open items in that doc) — mostly accountant/vendor blog figures not yet confirmed against gov.pt/seg-social.pt/Portal das Finanças directly.
- 2026-11-30: Owner flagged that a Claude Docs artifact had been created for sales-scope/market research — unwanted; all docs must be local markdown files in this project folder (saved as a standing rule in persistent memory, not just here). Migrated that research into `ecommerce/sales-scope-and-fulfillment.md` and linked it from `ecommerce/ecommerce.md` and `project-brief.md`.

- 2026-11-30: Moved the "Plan — remaining work and order" content into its own `docs/plan.md` (6 remaining work items: niche decision → branding → marketing doc → close out e-commerce open items → verify business open items → financial viability model). `project-brief.md` now just links to it.
- 2026-11-30: Owner corrected framing: they sell original illustrations, not generic posters — that's already the differentiator, not an open gap. Fixed `plan.md` step 1 and `ecommerce/sales-scope-and-fulfillment.md` (competitive landscape note + open item) to reflect this; the real open question is audience/positioning, not "does the art differentiate."
- 2026-12-01: Created `docs/legal/` (new topic) covering tax/invoicing/OSS, EU+PT consumer protection, GDPR/privacy, PSD2/PCI payments, Portugal-specific obligations (Livro de Reclamações, RAL, DAC7), and EU market-wide rules (GPSR, textile/food-contact labelling, packaging EPR, European Accessibility Act) — index at `legal/legal.md`, six sub-docs. Linked from `project-brief.md` and `agent/context.md` house rules. Research used 6 parallel subagents with WebSearch + web-fetch against EUR-Lex/AT/CNPD/AMT/EC/CCPC sources; EUR-Lex's own pages returned empty responses to automated fetch throughout, so EU-level citations mostly rest on official EU Commission/agency pages or a UK legislation.gov.uk mirror of pre-Brexit EU text — flagged inline per article, needs a final spot-check against eur-lex.europa.eu. Biggest open items for the founder: (1) whether stock-illustration posters/merch qualify for the Art. 16(c) "made to consumer specifications" withdrawal exception — genuinely unresolved, needs a lawyer; (2) packaging EPR likely requires separate producer registration per EU destination country, not one PT registration — needs an EPR specialist before scaling; (3) AT-certified-invoicing-software turnover threshold — conflicting secondary figures, not confirmed on an official page; (4) whether this business or its POD partner is the GPSR "manufacturer."

- 2026-12-01: Owner decided the website's framework: SvelteKit, TypeScript, Tailwind CSS (Neon/Vercel already decided). Created `docs/website/development-plan.md`: multi-pass build plan (scaffold → ported component library → placeholder pages on the v1 sitemap → automated test suite → manual cross-browser QA protocol → push to Figma → sync loop with hand-edited Figma as source of truth), checked against `C:\Users\31658\Work\cataplasma.net` (same design system, but Next.js/React — doc/design-system.md, doc/qa-protocol.md, doc/qa-manual.md) and `C:\Users\31658\Desktop\Eigodojo\eigodojo` (different product, but matches this stack — doc/tech/testing.md, doc/work/tasks/qa.md). Flagged issue: SvelteKit is a framework mismatch against cataplasma.net, the project that owns the Studio Cataplasma component library — components get ported into Svelte by hand, not reused as files. Corrected website.md's Next.js wording (build-plan step 1, a reasoning aside) to match the new decision.
- 2026-12-01: Owner confirmed cataplasma.net is Next.js/React/TypeScript/Tailwind (checked its package.json directly), then asked to match that stack for Print Shop instead of SvelteKit. Reverted the framework decision to Next.js/React/TypeScript/Tailwind v4 in both `website.md` and `development-plan.md`; the earlier "framework mismatch" issue is now resolved, and the plan's component/token passes changed from "port to Svelte by hand" to "reuse cataplasma.net's `components/ui/` and `styles/tokens.css` directly" — mechanism for that reuse (shared package vs. one-time copy) is still an open decision, now Pass 0 of development-plan.md.

- 2026-12-01: Owner split the Pass-0 "reuse mechanism" decision into two parts and asked to keep `development-plan.md` short going forward, moving decision history here instead: **Part A** — extract cataplasma.net's design system (`styles/tokens.css`, `components/ui/`) into a standalone library in its own new repo (not yet named/scaffolded; publishing mechanism — private npm, git dependency, or workspace link — still open). **Part B** — implement/consume that library in this Print Shop project. Refactoring cataplasma.net itself to use the extracted library is explicitly out of scope for this project; deferred to cataplasma.net's next portfolio update. Rewrote `development-plan.md` to this shorter two-part structure (old verbose Pass 0–7 numbered-issues version is superseded; this log entry is the record of why/when it changed).

## Source-tracking convention
When adding findings to a /docs file, keep raw source URLs/citations here if a running list is useful, so docs can stay short while sourcing stays verifiable.

## Doc-maintenance convention
`docs/website/development-plan.md` (and other /docs plans generally) should stay short and reflect current state only — no running history, no "resolved issues" sections, no verbose reasoning asides. All decision history, superseded options, and the "why/when something changed" narrative goes here in `agent/context.md`'s status log instead.
