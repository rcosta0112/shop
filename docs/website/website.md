# Website

Status: decided to build custom; e-commerce build in progress (see `docs/plan.md` for the current
step-by-step launch checklist — Prodigi SKU/pricing done, Stripe Checkout/order pipeline next).

## Scope
Plan for a custom-built site to showcase and sell the illustrations (posters, merch), integrated with Prodigi for print fulfillment. Owner is a developer, so build execution isn't the concern — platform/stack choice, payment integration, and Prodigi integration are.

## Decisions
- **Custom-built site**, not a marketplace (Etsy) or hosted platform (Shopify/WooCommerce) — owner's call, 2026-12-01 (**not sourced** — decision, not a research finding). Supersedes the Etsy/Shopify/WooCommerce options previously considered in [ecommerce.md](../ecommerce/ecommerce.md).
- **Fulfillment partner: Prodigi** (see [Sales Scope & Fulfillment Partner — Decision](../ecommerce/sales-scope-and-fulfillment.md#decision)). Prodigi has a print API, so a custom site needs to integrate against that API directly rather than a pre-built storefront connector.
- **Hosting: Vercel** — owner's call, 2026-12-01 (**not sourced** — decision, not a research finding).
- **Framework: Next.js, React, TypeScript, Tailwind CSS** — owner's call, 2026-12-01 (**not sourced** — decision, not a research finding), matching `cataplasma.net`, the Studio Cataplasma design-system project — its component library and tokens can be reused rather than re-implemented. (Briefly decided as SvelteKit earlier the same day; changed once the mismatch with cataplasma.net's stack was flagged.) See [development-plan.md](development-plan.md) for the detailed build sequencing.
- **Datastore: Neon**, via the Vercel Marketplace integration — owner's call, 2026-12-01, picked as a free alternative after hitting the 2-project limit on Supabase's free tier. Confirmed compatible with Vercel's free Hobby plan. See findings below.

## Questions to answer
- Prodigi API integration: order submission, pricing/sync, webhooks for fulfillment status.
- Payment processing: Stripe (or similar) integration for a custom site.
- Hosting: where/how to host at near-zero budget.
- Site scope for launch: catalog browsing, product pages (size/variant selection), cart, checkout — minimum viable vs. nice-to-have.
- How branding/domain name decision (see [project brief — open strategic questions](../project-brief.md#open-strategic-questions)) feeds into site build (depends on that decision landing first).

## Findings

### Prodigi API (sourced)
Checked against Prodigi's v4 reference ([prodigi.com/print-api/docs/v4](https://www.prodigi.com/print-api/docs/v4/)); v5 is now the recommended version for new integrations ([prodigi.com/print-api/docs](https://www.prodigi.com/print-api/docs/)) but its endpoint-level reference page returns only a navigation shell with no content on fetch — **not verified against v5 directly, still on v4**.
- **Auth:** single header, `X-API-Key`. Sandbox and Live use separate keys/credentials (confirmed 2026-12-08 — a Live key returns 401 against the Sandbox host and vice versa). Owner's sandbox key is in `site/.env.local` (`PRODIGI_API_KEY`, gitignored); the live key is present there too, commented out, for the go-live step.
- **Environments:** separate **Sandbox** (`api.sandbox.prodigi.com/v4.0/`, no fulfillment/no charge) and **Live** (`api.prodigi.com/v4.0/`). Build and test against sandbox first.
- **Orders:** `POST /v4.0/Orders` creates an order. A separate **Quotes API** (`POST /v4.0/quotes`) exists for getting pricing/shipping breakdowns before committing to an order.
- **Poster SKUs (confirmed 2026-12-08, sandbox):** no poster/SKU catalog is published anywhere on prodigi.com or in the docs — found by probing `GET /v4.0/products/{sku}` against guessed candidates off the one documented example (`GLOBAL-FAP-10x10`). Real, verified SKUs: `GLOBAL-FAP-A4`, `GLOBAL-FAP-A3`, `GLOBAL-FAP-A2` (200gsm Enhanced Matte Art Paper, exact A4/A3/A2 dimensions). Print cost via the Quotes API: €5.00/€7.00/€10.00 respectively, **confirmed destination-independent** (tested PT vs. DE — item cost identical, only shipping and tax differ by country). This means product-page retail pricing doesn't need a live Quotes call per page view; only checkout-time shipping does.
- **Fulfillment status:** Prodigi calls these "Callbacks," not webhooks — you set a `callbackUrl` on the order and Prodigi POSTs CloudEvents to it as status changes (e.g. order enters production, shipment created, order complete/cancelled). This needs a public HTTPS endpoint to receive them — a serverless function route is sufficient. **No signature header or shared secret is documented for verifying callback authenticity on v4** (confirmed via the docs, not just unfetched) — ask Prodigi support before relying on an unverified callback in production; until then, treat callbacks as untrusted and only act on them if the referenced order ID/merchant reference is already known.
- **Order creation request shape (confirmed 2026-12-08, sandbox — found by probing, not documented clearly in the v4 reference):**
  - `items[].sizing` is **required** (e.g. `"fillPrintArea"`) — omitting it fails validation
    (`items[0].sizing: Required`). Not called out as required anywhere obvious in the v4 docs.
  - `recipient.address` must be a **nested object** — `{ name, address: { line1, postalOrZipCode,
    townOrCity, countryCode, ... } }`, not flat fields directly on `recipient`. Getting this wrong
    doesn't return a helpful validation error — it's a bare `500` with an **empty response body**,
    which is very hard to debug from a deployed webhook with no visibility into the raw request/
    response. If a Prodigi order call ever fails with an empty 500, check this first.
  - Order creation itself doesn't synchronously validate that the asset `url` is reachable — it
    returns `200 Created` immediately and downloads the asset asynchronously, so a bad/unreachable
    image URL won't surface until later (the callback, once that's verifiable — see above).
- **Open:** confirm the above still holds on v5 (the fetch only got a shell page); get exact callback event-name strings before building the handler (seen so far: `com.prodigi.order.status.stage.changed#InProgress`, `com.prodigi.order.shipments.shipment#Complete` — no documented Complete/Cancelled order-level event on v4).

### Payment processing (sourced)
EEA standard consumer card rates, compared directly from each provider's own pricing page (fetched 2026-12-01):
| Provider | EEA consumer card rate | Non-EEA / international | Currency conversion surcharge |
| --- | --- | --- | --- |
| [Stripe](https://stripe.com/en-DE/pricing) | 1.5% + €0.25 | 2.5–3.15% + €0.25 (UK/international cards) | +2% if conversion required |
| [Mollie](https://www.mollie.com/pricing) | 1.80% + €0.25 (consumer cards); 2.90% + €0.25 (commercial cards) | 3.25% + €0.25 | not listed separately |

For a Portugal-based merchant selling mostly to EU consumers, Stripe's listed EEA rate (1.5% + €0.25) is lower than Mollie's (1.80% + €0.25) on card payments. Neither page gives a Portugal-specific override — both appear to apply the EEA-wide rate regardless of merchant country. **Decided 2026-12-08: Stripe** — owner's call, ending the "still researching" status this section used to carry; the EEA rate comparison above was the deciding factor, no further Mollie-specific-payment-method research was done.
Both have well-documented hosted-checkout options (Stripe Checkout / Payment Element, Mollie Checkout API) suitable for a custom site without building a PCI-scope payment form from scratch.

### Open-source storefront platforms (sourced)
Compared Medusa, Saleor, and Vendure (2026 comparisons):
| Platform | License | Stack | Positioning |
| --- | --- | --- | --- |
| [Medusa](https://ecommerceguide.com/platforms/medusa/) | MIT | Node.js + PostgreSQL | JS/TS-native, modular, official Next.js storefront starter |
| Saleor | BSD-3 | Python + PostgreSQL + Redis + Celery | GraphQL-first, multi-channel, heavier stack |
| Vendure | MIT core (open-core model) | Node.js (NestJS) + PostgreSQL | TypeScript purist, commercial layer funds the project |

Reasoning (**not sourced — judgment call**): none of these may be worth adopting here. They're built for product catalogs with many SKUs, multi-channel sales, and inventory — this shop has a small, fixed catalog (posters in a few sizes + a few merch types) with no inventory to manage (Prodigi holds that). Adopting a full commerce platform adds a database, admin UI, and (for Saleor) a worker process to operate, for capabilities (multi-warehouse, complex promotions, multi-channel) this project doesn't need yet. A thinner stack — a Next.js site with a product catalog as code/CMS content, Stripe Checkout for payment, and direct calls to Prodigi's Quotes/Orders API — is likely less to build and operate at zero budget. Revisit if the catalog grows large enough that managing products as code becomes painful.

### Hosting & datastore (sourced)
Owner already has 2 free Supabase projects and wanted a free alternative for this project's order-record datastore, with Vercel as the already-decided host.
- **Supabase free tier** pauses projects after a week of inactivity, and historically caps free projects per account (owner has hit that cap). ([Neon's comparison](https://neon.com/guides/neon-vs-supabase-free-plan) — vendor-authored, treat the specific numbers with caution)
- **Neon** (Postgres) is available directly as a [Vercel Marketplace integration](https://vercel.com/marketplace/neon), with billing routed through the Vercel invoice if a paid tier is ever needed. Neon's free plan supports multiple projects/databases per account (not capped at 2 the way Supabase is), scales to zero instead of pausing, and reported free-tier limits are roughly ~192 compute hours/month, up to 10 databases, 512 MB–1 GB storage depending on source. ([Vercel docs](https://vercel.com/docs/marketplace-storage), [Neon transition guide](https://neon.tech/docs/guides/vercel-postgres-transition-guide))
- Note: Vercel's own "Vercel Postgres" product is retired — it was migrated to Neon in Dec 2024, and new projects now provision Postgres through the Marketplace (Neon, Prisma Postgres, Supabase, or AWS Aurora Postgres are the listed options). Neon is the direct Supabase-free-tier-limit workaround among these, and keeps the "provision from inside Vercel" convenience the owner presumably wants.
- **Open:** exact current free-tier numbers weren't confirmed on Neon's live pricing page (search results gave conflicting figures across dates) — check before relying on a specific compute-hours/storage number.
- **Vercel Hobby (free) plan compatibility:** confirmed — Vercel's docs state "Marketplace Storage Integrations are available on all plans," and the CLI install example shows a `--billing-plan free` option for Neon specifically. ([vercel.com/docs/marketplace-storage](https://vercel.com/docs/marketplace-storage)) Neon's own docs don't mention Vercel plan tiers; Neon's "Free Plan" is Neon's own tier, separate from Vercel's Hobby/Pro distinction, but nothing found says Hobby is excluded.

## Launch scope (v1)
Reasoning below is sequencing/scoping judgment, not researched fact (**not sourced — business/engineering judgment**). Goal: smallest build that can take a real payment, place a real Prodigi order, and track it through fulfillment, for a small fixed catalog (illustrations × poster sizes + a few merch types) with zero ongoing cost beyond usage-based fees.

**Ships in v1:**
- **Catalog as code/content**, not a CMS or admin UI — small, owner-managed catalog (a handful of illustrations × variants) doesn't justify building/operating an admin panel yet. Product data (images, available sizes/variants, Prodigi SKU mapping) lives in the repo (JSON/MDX), deployed via normal git pushes.
- **Product pages**: image, variant picker (poster size / t-shirt size+color / mug). Retail price is a **flat €100 across all sizes** (owner's call, 2026-12-08), not a live Quotes API call per page view — Prodigi's print cost is confirmed destination-independent (see Findings above), so a static retail price is accurate; only checkout-time shipping needs a live quote.
- **Cart**: client-side only (localStorage) — no server-side cart or accounts needed for a small catalog.
- **Checkout**: Stripe Checkout (hosted page) — defers PCI scope and UI work to Stripe; collects shipping address directly. **Shipping is free**, absorbed into the flat €100 retail price (owner's call, 2026-12-08) — real Prodigi shipping runs ~€7-11/EU country, comfortably covered by margin; avoids building dynamic per-country shipping pricing into Checkout for v1. The €100 price itself is a placeholder to be revisited later, not a Stripe- or Prodigi-side constraint.
- **Order pipeline**: Stripe webhook (`checkout.session.completed`) → serverless function on Vercel creates the Prodigi order via `POST /Orders`, using the Quotes API price and the Stripe-collected shipping address → write an order record to Neon (Stripe session ID, Prodigi order ID, status).
- **Fulfillment tracking**: Prodigi callback endpoint (the `callbackUrl` set on order creation) updates that order record's status as Prodigi's CloudEvents arrive (in production, shipped, cancelled, etc.).
- **Guest checkout only** — no customer accounts; Stripe's own receipt email covers order confirmation, so no custom email system needed at v1.
- **Shipping scope matches the already-decided phase 1 market** (see [Sales Scope & Fulfillment Partner — Viable markets](../ecommerce/sales-scope-and-fulfillment.md#viable-markets--phased)): restrict checkout to Portugal + EU addresses at launch, not globally.
- **Required legal/trust pages and disclosures** — per [legal.md](../legal/legal.md), more extensive than generic boilerplate:
  - **Legal notice** ("Quem Somos"): trading name, NIF, registered address, contact email, commercial registry number.
  - **T&Cs** covering the CRD Art. 6(1) pre-contractual disclosure set.
  - **Returns/withdrawal policy**: 14-day withdrawal period, model withdrawal form, refund timeline, who bears return shipping. The Art. 16(c) "made to consumer specifications" exception (whether standard-size posters/merch can skip the 14-day right) is **unresolved — needs legal sign-off** before this page's wording is finalized ([legal.md §Top open items](../legal/legal.md#top-open-items-needing-legalaccounting-advice-or-a-founder-decision) item 1).
  - **Privacy policy** covering GDPR Art. 13 disclosures, including the retention-vs-erasure tension for invoice data.
  - **Cookie consent banner**, strictly-necessary vs. consent-gated categories separated; analytics/marketing scripts (if any) must be gated behind consent, not loaded by default.
  - **RAL/ADR dispute-resolution-entity disclosure** — not an EU ODR platform link, which is discontinued.
  - **Livro de Reclamações Eletrónico** official icon/link (Portugal-specific, per DGC spec).
- **Checkout/pricing requirements baked into the UI, not just pages**: VAT-inclusive pricing shown everywhere with the full total (goods + VAT + shipping) before payment; checkout button must use explicit "order with obligation to pay" wording (the CRD "button rule"); order-confirmation email must include the full pre-contractual info set plus the model withdrawal form, not just a bare receipt — Stripe's default receipt email alone is **not sufficient** for this, revising the earlier assumption that it would cover order confirmation.
- Payment integration stays hosted/redirect (Stripe Checkout) or Elements-style, never a custom raw-card form — keeps PCI scope at the simplest tier (SAQ A), confirmed as a requirement in [legal.md](../legal/legal.md) too, not just a convenience choice.
- Both Stripe and Prodigi webhook/callback endpoints need signature verification before acting on them (security baseline, not a nice-to-have).

**Explicitly deferred (v2+):**
- Customer accounts / order history / order lookup by email.
- Admin UI for managing products or pricing (vs. editing code/content).
- Discount codes, promotions, reviews, wishlists.
- Multi-currency / localized pricing beyond EUR.
- UK/US shipping and the VAT/customs handling that phase needs (tracked already in [sales-scope-and-fulfillment.md](../ecommerce/sales-scope-and-fulfillment.md)).
- Newsletter/email capture — cheap to add, but not load-bearing for taking a first order; candidate for an early v1.x add rather than true v2. If/when added, needs an explicit unticked opt-in checkbox with logged consent (timestamp, method, wording shown) per [gdpr-and-privacy.md §7](../legal/gdpr-and-privacy.md).

## Build plan
Reasoning (**not sourced — sequencing judgment**), based on the stack decided above (Vercel + Neon) and the [v1 scope](#launch-scope-v1). Payment processor is **Stripe** (decided 2026-12-08). Current progress tracked in `docs/plan.md`, not duplicated here.

1. **Scaffold.** Next.js app on Vercel (Hobby plan), repo-based catalog data (JSON/MDX) for the illustrations × variants. See [development-plan.md](development-plan.md) for the detailed scaffold/design-system/test-infra passes ahead of this build plan. Done.
2. **Provision Neon.** Install via Vercel Marketplace (`vercel install neon`), free billing plan; create the `orders` table (Stripe session ID, Prodigi order ID, status, timestamps). Not done.
3. **Prodigi sandbox integration.** ~~Get a sandbox `X-API-Key`; wire the Quotes API into product pages for live pricing~~ Done 2026-12-08 — see Findings above. Confirming request/response shapes against the v5 reference directly is still open (v4 confirmed and in active use).
4. **Cart + checkout.** Client-side cart (localStorage) → Stripe Checkout session creation, restricted to Portugal + EU shipping addresses.
5. **Order pipeline.** Stripe webhook (`checkout.session.completed`, signature-verified) → create Prodigi order via sandbox `POST /Orders` → write the Neon record.
6. **Fulfillment callback.** Public endpoint for Prodigi's `callbackUrl` (signature/shape TBD — open item below) → update the Neon order record on status changes.
7. **Legal pages and disclosures.** Legal notice, T&Cs, returns/withdrawal policy, privacy policy, cookie consent banner, RAL/ADR disclosure, Livro de Reclamações link — see the expanded list in [v1 scope](#launch-scope-v1), sourced from [legal.md](../legal/legal.md). Needed before taking real payments, not just polish — and the returns-policy wording can't be finalized until the Art. 16(c) question (open item below) gets a legal read.
8. **Go live.** Swap Prodigi sandbox → live key, Stripe test mode → live mode, smoke-test one real order end-to-end before announcing.

## Sitemap (v1)
Reasoning (**not sourced — scoping judgment**), derived directly from the [v1 launch scope](#launch-scope-v1) above — no accounts, no admin UI, no blog/content pages beyond what's needed to sell and satisfy legal requirements.

```
/                     Home — illustrations grouped into Collection sections (per Figma), each with its own description + an About section; no type filter currently
/shop                 Redirects to `/` (legacy `?type=` filter param currently has no effect — filter UI removed from Home, see decision log)
/shop/[illustration]  Product page — image, variant picker (size/color), live Prodigi price, add to cart
/cart                 Cart — client-side (localStorage), quantities, proceed to checkout
/checkout/success     Post-Stripe-redirect confirmation page (order number, what happens next)
/checkout/cancel       Post-Stripe-redirect cancel page (back to cart)
/about                 Artist/illustration-style blurb — optional but cheap, supports positioning
/legal-notice          "Quem Somos" — trading name, NIF, address, contact, registry number
/terms                 T&Cs — CRD Art. 6(1) pre-contractual disclosures
/shipping-returns      Returns/withdrawal policy — 14-day period, model withdrawal form (wording pending Art. 16(c) legal read)
/privacy               Privacy policy — GDPR Art. 13 disclosures
/api/checkout          Serverless: create Stripe Checkout session
/api/webhooks/stripe   Serverless: checkout.session.completed → create Prodigi order
/api/webhooks/prodigi  Serverless: Prodigi callbackUrl → update order status in Neon
```

Not a route, but required on every page per [legal.md](../legal/legal.md): cookie consent banner, RAL/ADR dispute-resolution disclosure, and the Livro de Reclamações Eletrónico icon/link (footer-level, Portugal-specific).

Deferred (no route at v1): `/account`, `/orders`, admin/CMS routes, blog.

## Baka Kaiju rebrand (2026-12-04)
**Decision:** The shop is being rebranded as **Baka Kaiju**, independent of Studio Cataplasma — owner's call, 2026-12-04 (**not sourced** — decision, not a research finding). A new Figma file ([iUrwNx193V93fuD0vhkrT7](https://www.figma.com/design/iUrwNx193V93fuD0vhkrT7/Baka-Kaiju), being updated in a separate session) replaces the old Cataplasma Store file as the design reference for this shop. Per owner's explicit instruction: the site keeps its current template/structure and its `cataplasma-ui-kit` dependency for now ("copy what we can for now, update the design system later") — only fonts, colors, logo, the `ProductCard`, and page copy were brought over this session, not a new component library.

**What changed:**
- **Fonts:** Poppins/Poppins Italic dropped. Body/price/links/labels now render in **IBM Plex Mono**; pixel-style headings (nav group titles, collection titles, card titles) render in **Pixelify Sans** (both real Google Fonts, via `next/font/google`). Implemented as a local override layer (`app/baka-kaiju-overrides.css`) on top of the kit's tokens, not a kit change.
- **Colors:** Links/icons switched from the inherited Cataplasma coral to a new teal (`#72dce7`), via the same override file. `--color-accent-default` (coral, `#f2727f`) was left untouched — **nothing in the new Figma file actually renders it**, so it's unclear whether that's an intentional holdover accent or just an unedited leftover variable. Needs a call once the Figma file settles.
- **Logo:** New pixel wordmark (`content/media/common/baka-kaiju-logo.svg`, white-only variant) replaces the old circular photo avatar + name heading in the sidebar (`SiteNav`) — the Baka Kaiju Bio block in Figma has no avatar/name at all, just the logo + one intro paragraph, so this couldn't reuse the kit's `Profile` component (built around avatar+name+title+tagline+about-link) and was built as bespoke markup instead. Figma's "Color Applications" page shows flat/shadow and light/dark variants of this logo not wired up anywhere in code yet (only the white-on-dark version is used).
- **ProductCard:** Rebuilt to match the Figma component (Components page, node 42:333) — 12px solid white border directly around the product image, Pixelify Sans title (26px/28), IBM Plex Mono price (16px/1.5), white text. The Figma reference also has a 12px *transparent* padding ring around the bordered image ("Card padding" in its description) that was deliberately **not** reproduced — adding it would make every card ~24px taller than `SkylineGrid`'s packing math expects (`imageHeight` assumes the border is the only addition). Flagged for whoever revisits the skyline-grid sizing.
- **Home page surface:** The Baka Kaiju Figma runs the whole Store page (nav + content) on the dark canvas (`#181b20`), not a white card behind the grid like before. Owner's call: **this applies to Home only** — every other route (cart, checkout, product detail, legal pages) keeps the white surface, just with the new fonts/teal links. Implemented via a small client wrapper (`components/MainSurface.tsx`) that picks the background by route, so `layout.tsx` stays the single shared template rather than being duplicated per page.
- **Copy:** Bio intro paragraph updated to Figma's current wording ("This page has some of my illustration work..."). Site `<title>`/meta description updated from "Studio Cataplasma" to "Baka Kaiju". Collection names/nav links/Home section copy were already in sync with this Figma file from a prior session's resync (2026-12-03) — no further changes needed there.

**Flagged — needs a decision or more work than this session covered:**
- **"PIXY" (the Figma heading face) isn't available.** Not on Google Fonts; the only copy found online ([online-fonts.com](https://online-fonts.com/fonts/pixy)) claims CC BY 3.0 but the font's own embedded copyright notice says "PIXY © 2DFUNS, 2021. All Rights Reserved" — conflicting terms, not safe to bundle. **Pixelify Sans substitutes everywhere for now, owner's call (2026-12-04)** — revisit once PIXY is sourced/licensed legitimately, which will need real font files, not a Google Fonts import.
- **The whole site's styling is still a dependency on `cataplasma-ui-kit`**, a separate git-sourced package (`github.com/rcosta0112/cataplasma-ui-kit`) built for Studio Cataplasma. "Completely independent from Studio Cataplasma" and "a separate component library and design system" (owner's stated goal) isn't true yet at the code level — this session only layered CSS overrides on top of the shared kit's tokens, as instructed. The kit's typography tokens also have no per-style font-family slot (one `--font-sans` for everything), which is why heading vs. body fonts had to be patched in via explicit class selectors rather than cleanly through tokens. Building Baka Kaiju's own component library (the owner's stated longer-term plan) is a materially larger undertaking than this session's token/copy pass — treat it as its own project, not an incremental follow-up.
- **Collection/brand name collision:** the overall shop is now named "Baka Kaiju", and one of the three product collections on the Home page is *also* named "Baka Kaiju" (renamed from "The Baka Gaijin Years" in a prior session, 2026-12-03, before this rebrand was decided). Pre-existing, not introduced this session, but worth the owner's attention now that the names coincide at two different levels of the site.
- **Not covered by the current Figma file at all** (no mockup exists yet to work from): mobile nav/top bar (still shows the old photo avatar + name, not the logo), product detail page (`/shop/[slug]`), cart/checkout pages, and buttons/CTAs (e.g. "Browse the shop") — all still on the inherited Cataplasma coral and (where applicable) the old white-surface treatment. Left untouched rather than guessed at.
- **Typography sizes weren't touched**, only families — the Figma Store page's body/description text is 16px/24, while the kit's `--text-body` token is still 14px/1.5. Fixing this properly means adding a size override too, or extending the kit's token, either of which is more design-system work than this session's scope (fonts/colors/logo/card only).
- Favicon/app icon not updated — no favicon currently exists in this project at all (pre-existing gap, not new).

## Open items
- [ ] Verify Prodigi API details against the v5 reference directly (the v4 docs above are confirmed and in active use via the sandbox; v5 is recommended for new builds but wasn't fetchable in full).
- [ ] Get exact Prodigi callback event-name strings for the order-status handler (partial list found, see Findings above — no documented Complete/Cancelled order-level event on v4).
- [ ] Confirm whether Prodigi callbacks can be verified at all (no signature/shared secret documented on v4, see Findings above) — asked Prodigi support (2026-12-08), awaiting reply. **Mitigated in the meantime** (`app/api/webhooks/prodigi/route.ts`, done 2026-12-08): the handler never trusts the callback payload's status data, only its order ID, and re-fetches the authoritative status from Prodigi's API before writing to Neon. Revisit if Prodigi offers a real signing mechanism — add it on top, don't remove the re-fetch.
- [ ] Confirm current Neon free-tier limits on Neon's live pricing page before relying on a specific number.
- [ ] **Product images are web-display resolution, not print-ready** (found 2026-12-08: e.g.
  `broth-is-the-soul-of-ramen.png` is 1600×900px; an A2 print wants ~3500×2480px+ at 150 DPI). The
  order pipeline currently sends these to Prodigi as a deliberate placeholder (owner's call,
  `docs/plan.md` step 6) — must be swapped for real print-resolution source files before any live
  order ships, or posters will print visibly soft/pixelated.
- [ ] Stripe's hosted "Pay" button label can't be renamed to the CRD "order with obligation to pay"
  wording via the API — `custom_text.submit` message added as a mitigation (see `docs/plan.md` step
  3), but this still needs a legal read on whether it's sufficient.
- [ ] The Stripe account's business name shows as "Studio Cataplasma" (not "Baka Kaiju") on the
  Checkout page — fix in the Stripe dashboard account settings before go-live if this account is
  Baka-Kaiju-specific, or confirm it's shared/parent-account infrastructure if intentional.
- [ ] **Blocked on legal/accounting sign-off before launch** (tracked in [legal.md](../legal/legal.md), not re-litigated here):
  - Art. 16(c) returns exception — determines the `/shipping-returns` page's actual wording.
  - AT-certified invoicing software choice/threshold — determines what generates the order-confirmation email's invoice content.
  - Payment provider is now decided (Stripe) — still determines PCI SAQ tier and which DPA to put on file.
- [ ] Confirm whether Stripe's own receipt email can be extended/customized to include the full CRD pre-contractual info set + model withdrawal form, or whether a separate order-confirmation email needs to be built — current build plan assumed Stripe's receipt was sufficient; [legal.md](../legal/legal.md) says it likely isn't.
