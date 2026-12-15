# Handover — 2026-12-15

Read this first in a new session. Decision history: [decision-log.md](decision-log.md). Active
work: [tasks.md](tasks.md). Overall launch checklist: [../plan.md](../plan.md). Session punch
list: [checkout-completion-plan.md](checkout-completion-plan.md).

## Where we are

Still on the `checkout-completion-plan.md` punch list (site/ e-commerce launch track). Item 1
(`order_items` table + two Prodigi v5 bugs) was done and committed last session (`e4c8c8f`). This
session closed item 2 (print-ready images) and a same-day follow-up gap found while explaining the
new workflow to the owner.

## Done this session

- **Item 2 done: print-ready images.** Created a new Vercel Blob store
  (`bakakaiju-print-assets`, public), connected it to the project — none existed before (the
  `AWS_*` vars already in `.env.local` are unrelated). Owner corrected the initial plan: uploaded
  all 12 per-size print exports (4 products × 3 sizes, mat baked in via `export_sizes.py`), not
  just the 4 full-bleed masters. `content/print-assets.json` maps `<slug>--<size>` to each Blob
  URL; `scripts/generate-products.mjs` now emits it as `printAssetUrl` per variant in
  `content/products.ts`; `app/api/webhooks/stripe/route.ts` sends that to Prodigi instead of the
  web catalog image. Verified against the real sandbox: a `sugarcrush` 50×70cm order reached
  `in_production` and Prodigi's own order detail confirmed it fetched the correct full-res Blob
  URL.
- **Follow-up same day:** owner asked when new images get uploaded in the workflow — answer was
  "nowhere yet, it's a manual one-off with a hardcoded file list," which would have silently
  fallen back to the web-res image for a 5th product. Closed it: `upload-print-assets.mjs` now
  parses `docs/agent/print-production-files.md` to find each product's master and auto-discovers
  which sizes exist on disk (instead of a hardcoded list), and writes `print-assets.json` itself
  (`allowOverwrite: true`) instead of requiring a manual paste. `generate-products.mjs` now warns
  loudly instead of silently falling back when a variant's print asset is missing. Verified: the
  warning fires correctly when an entry is deliberately removed, and re-running the upload script
  reproduces the exact same `products.ts` output.
- Updated `docs/print-production/adding-a-product.md` (was stale — described an old
  `activeSizeLabels`/`site/content/products.ts` hand-edit flow that no longer exists) to document
  the real current flow end-to-end, including the new upload step.
- `tsc --noEmit` and `eslint` clean throughout. Test DB rows and scratch verification scripts
  cleaned up (the sandbox test Prodigi order itself was left in place — harmless, already past a
  cancellable stage).
- Committed at the owner's request (`4bd4092`) — not pushed, pushing wasn't asked for this
  session.

## Not done / explicitly deferred

- `checkout-completion-plan.md` items 3–7: real `STRIPE_WEBHOOK_SECRET`, content cleanup
  (lorem-ipsum product copy + legal-page business details — needs the owner directly, can't be
  guessed), CRD button-wording legal read, Prodigi callback signature verification (blocked on
  Prodigi support), go-live.
- `site/components/CartButton.tsx`, `site/components/TextPage.tsx`, and
  `docs/marketing/marketing.md` have unrelated uncommitted changes from other work (predate or are
  outside this session's scope) — left alone, not part of this session's commit.
- Everything else already flagged in `tasks.md` (legal copy, Figma hygiene audits, print-pipeline
  track, etc.) — untouched this session.

## Next task

Pick up `checkout-completion-plan.md` item 3 (real `STRIPE_WEBHOOK_SECRET`) or item 4 (content
cleanup) — no dependency between remaining items, owner's choice on order. Item 4's legal-page
business details need the owner directly; can't be guessed or deferred further once started.

## Resume line

"Read docs/agent/handover.md, docs/agent/tasks.md, and docs/agent/checkout-completion-plan.md.
Item 2 of the checkout-completion plan (print-ready images via a new Vercel Blob store) is done,
verified against the real sandbox, and committed (`4bd4092`, not pushed). A same-day follow-up
also made the print-asset upload step auto-discover new products/sizes instead of requiring a
hardcoded file list, and made `generate-products.mjs` warn loudly instead of silently falling back
when an asset is missing. Next up: item 3 (real `STRIPE_WEBHOOK_SECRET`) or item 4 (content
cleanup — needs my business details directly) — no dependency between them, pick whichever."
