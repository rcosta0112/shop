# Decision log

Not for human reading — see `docs/` topic pages for current state. One entry per real decision: what changed, why, what it replaced. Newest first. Routine fixes aren't logged here.

---

### 2026-12-16 — Domain decided: bakakaiju.com; SEO/share metadata added
**Decision:** Owner confirmed the production domain as `bakakaiju.com` (logged in
`docs/project-brief.md`'s branding bullet). Used it to wire up `metadataBase`, canonical URL,
`openGraph`/`twitter` tags, `keywords`, a title template (`%s | Baka Kaiju`), a generated
`app/opengraph-image.tsx`/`twitter-image.tsx` (brand mark + wordmark, 1200×630), and
`app/sitemap.ts` (static pages + all product slugs) in `site/app/layout.tsx` and
`site/app/robots.ts`. Also replaced leftover "— Print Shop" page titles (about/terms/privacy/
legal-notice/shipping-returns/cart/checkout) with the new title-template form, gave product pages
(`app/shop/[illustration]/page.tsx`) per-product descriptions and OG images from the product's own
artwork, and added `robots: {index: false, follow: false}` to cart/checkout/draft-original-home
(no SEO value, would otherwise duplicate/clutter search results).
**Why:** None of this existed before — no `metadataBase`, no OG/Twitter tags, no sitemap, and
several page titles still said "Print Shop" despite the site having shipped as "Baka Kaiju".
**Status:** Done. Verified via dev server: head tags, `/sitemap.xml`, and the rendered
opengraph-image PNG.

### 2026-12-15 — Prodigi webhook signature verification: not pursuing further
**Decision:** Closed `checkout-completion-plan.md` item 6. Re-checked for a Prodigi support reply
(asked 2026-12-08, still none) and fresh public sources — found nothing new: Prodigi's own docs
site is client-rendered and returns an empty shell to automated fetch, and the only
header/algorithm claim found anywhere (`X-Prodigi-Signature: t=<unix>, v1=<hex>`, HMAC-SHA256) is
a single blog post with no Prodigi citation and no evidence it was tested against a real delivery
— not something to build on. Confirmed v5's `/webhooks` subscription API does offer a real signed
path (a `secret` field, documented "retain for signature verification"), but it's a separate
resource from the per-order `callbackUrl` this project actually uses, which Prodigi's own docs
confirm still delivers the unsigned v4 format regardless.
**Why:** The existing mitigation (`app/api/webhooks/prodigi/route.ts` — never trusts the callback
payload's status, only its order ID, always re-fetches the authoritative status from Prodigi's
API before writing to Neon) already closes the real security gap: a forged callback can trigger
at most an extra authenticated read, never a fake status write. Owner's call: not worth further
time chasing a signing scheme against a risk that's already mitigated.
**Instead of:** Continuing to wait on Prodigi support, or switching to the signed `/webhooks`
subscription endpoint without a confirmed verification scheme (no real benefit over current state).
**Status:** Done — accepted as a backlog item, not a launch blocker. Revisit only if Prodigi
support actually replies with the real signing mechanism unprompted.

### 2026-12-15 — No held cancellation window; CRD button-rule compliance left to Stripe's hosted page
**Decision:** Two related calls on the checkout-completion punch list. (1) Orders submit to
Prodigi immediately on payment, with no held/paused window for manual cancellation — considered
and explicitly rejected holding orders (e.g. via Prodigi's dashboard-level "order pausing"
feature) because it would make the cancellation window depend on staff reliably reading and
acting on a customer's email in time, with no record if that failed; the customer has a clean
paper trail (the pre-payment warning) either way. Instead, added `CheckoutConfirmDialog`
(`site/components/CheckoutConfirmDialog.tsx`), shown before the Stripe redirect, warning that the
order goes into production immediately and can't be cancelled; `shipping-returns/page.tsx`'s copy
was rewritten to match (also gained the EU model withdrawal form it was missing, CRD Art.
6(1)(h)-(k)). (2) CRD Art. 8(2)'s "order with obligation to pay" button-labelling rule is being
satisfied by Stripe's own hosted Checkout page (its native "Pay" button plus the existing
`custom_text.submit` message) rather than our own "Proceed to checkout"/"Confirm & pay" buttons,
which are intermediate steps before the actual payment-obligation step Art. 8(2) targets.
**Why:** Owner's calls, both made directly rather than deferred. See
`docs/agent/checkout-completion-plan.md` items 3 and 5 for the prior open-question framing.
**Instead of:** For (1), a Prodigi dashboard pause window (2h/6h presets) — researched via
Prodigi's own help docs/blog, but rejected as introducing human-failure risk for no real benefit.
For (2), rewriting our own button wording to the literal statutory phrase, or pursuing a further
legal read — owner accepted the Stripe-hosted-page framing as-is instead.
**Status:** Done — (1) shipped and committed (`c10c25e`); (2) is a decision only, no code change
needed (the `custom_text.submit` mitigation already existed). Both items closed on
`checkout-completion-plan.md`.

### 2026-12-15 — Print-ready images: hosted on new Vercel Blob store, one per product/size (not one master per product)
**Decision:** Closed `checkout-completion-plan.md` item 2. Owner chose Vercel Blob over
alternatives when asked. Created a new Blob store (`bakakaiju-print-assets`, public access) and
connected it to the `bakakaiju` project (none existed before — the `AWS_*` vars already in
`.env.local` are unrelated, not a pre-existing Blob store). Owner corrected the initial approach:
rather than uploading the 4 full-bleed print masters and letting Prodigi's `fillPrintArea` scale
them per variant, each of the 3 fixed sizes already has its own real passe-partout export (mat
baked in, via `export_sizes.py`) sitting in `resources/Print Files/Baka Kaiju/**/*_print-master_
<size>.jpg` — uploaded all 12 (4 products × 3 sizes) instead of 4. Added
`site/scripts/upload-print-assets.mjs` (one-off, re-runnable) to do the upload, and
`site/content/print-assets.json` mapping `<slug>--<size>` to the resulting public Blob URL.
`site/scripts/generate-products.mjs` now reads that JSON and emits a `printAssetUrl` per variant
in the generated `content/products.ts`. `app/api/webhooks/stripe/route.ts` now sends
`variant.printAssetUrl` to Prodigi instead of `product.image.src` (the web-resolution catalog
image), falling back to the old behavior only if a variant's asset URL is ever missing.
**Why:** `product.image.src` was web-display resolution, not print-ready — flagged as a known
placeholder since 2026-12-08. Per-size exports (not just the master) were already the pipeline's
real deliverable per `print-production-files.md`/`export_sizes.py`, matching the "3 fixed sizes"
catalog decision — sending the master and relying on `fillPrintArea` to scale it would have
discarded that work and the baked-in mat border.
**Instead of:** Uploading only the 4 full-bleed masters — rejected by the owner; would not have
matched the real per-size print deliverables the pipeline already produces.
**Status:** Done. Verified against the real sandbox: synthetic webhook for a `sugarcrush` 50×70cm
order → Prodigi order reached `in_production` with the asset URL confirmed (via `GET
/orders/{id}`) as the uploaded `sugarcrush--50x70cm.jpg` Blob URL, not the web catalog image.
`tsc --noEmit` and `eslint` clean. Test DB rows deleted; scratch verification scripts removed (the
sandbox test order itself was left — already past the stage where sandbox orders can be
cancelled, no real-world cost). Not committed yet.

**Follow-up same day:** the owner asked where in the workflow new images get uploaded — answer was
"nowhere yet, it's a manual one-off"; a 5th product added later would have silently fallen back to
the web-resolution image with no signal anything was wrong. Closed that gap:
`upload-print-assets.mjs` no longer takes a hardcoded file list — it now parses
`docs/agent/print-production-files.md`'s "Full-res print master" line per product to find each
illustration's master, derives per-size filenames from it (checking every size
`export_sizes.py` can produce, not just the 3 the catalog currently uses), and writes
`content/print-assets.json` itself (`allowOverwrite: true`, so re-running after a re-export just
updates the Blob file in place) instead of requiring a manual paste from console output.
`generate-products.mjs` now warns loudly (not silently) when a variant has a web preview but no
matching `printAssetUrl`. Verified: re-running the upload script picked up the 3 unused sizes
(21x30/40x50/50x50cm) harmlessly; deleting one JSON entry and regenerating correctly printed the
warning, then restoring it reproduced the exact same `products.ts` diff as before the test.

### 2026-12-14 — `order_items` table added; two real Prodigi v5 order-submission bugs found and fixed
**Decision:** Picked up `../plan.md` step 4's deferred `order_items` follow-on (first item of the
new `docs/agent/checkout-completion-plan.md` punch list, written this session to close out the
remaining checkout/launch gaps). Added `orderItems` to `site/lib/db/schema.ts` (order id FK,
product slug, variant id, Prodigi SKU, quantity, unit price; unique on `(orderId, variantId)`),
pushed via `pnpm db:push`. `site/app/api/webhooks/stripe/route.ts` now writes one row per ordered
variant after the `orders` insert, resolving the order's real id on retry (the existing
`onConflictDoNothing` case) and looking up `unitPrice` server-side from `content/products.ts`
rather than trusting Stripe metadata. While verifying this against the real sandbox with a
synthetic webhook (Stripe's `generateTestHeaderString`), found the v5 Prodigi integration had
never actually completed an order successfully end-to-end since the 2026-12-12 v4→v5 migration:
(1) order creation responds `202 Accepted` with `allowedActions: []` — the order isn't actually
ready yet, so calling `:submit` immediately after intermittently 404s ("Order was not found"),
not a permission error; fixed by polling `GET /orders/{id}` until ready before submitting.
(2) A *replayed* create call (same `Idempotency-Key`, i.e. any retried webhook) always echoes back
the original `202` snapshot (`status: "draft"`, `allowedActions: []`) even once the real order has
long since been submitted — trusting that response would either double-submit an already-submitted
order or poll forever waiting for a submit permission that will never reappear; fixed by always
re-fetching the order's actual current state via `GET` before deciding whether to submit. Both
fixes live in `lib/prodigi.ts`'s `createProdigiOrder`.
**Why:** The owner asked to work through the checkout-completion punch list next, starting with
`order_items` as the smallest, self-contained item. The two Prodigi bugs weren't the target of
this session's work but were real launch blockers surfaced by trying to verify it properly against
the live sandbox rather than trusting the 2026-12-12 migration's own (incomplete) verification.
**Instead of:** Treating the 404/never-became-submittable errors as flaky sandbox behavior and
retrying past them without root-causing — rejected; confirmed both are deterministic (reproduced
on every fresh order and every replay respectively) via a standalone debug script against the raw
Prodigi API, not just intermittent noise.
**Status:** Done. Verified end-to-end: fresh synthetic webhook → correct `orders`/`order_items`
rows + real sandbox order reaching `in_production`; replayed identical webhook → no duplicate rows,
no errors. `tsc --noEmit` and `eslint` clean. Test data and scratch scripts cleaned up. Committed
and pushed (`e4c8c8f`) per owner's explicit request this session. Not done: the rest of
`checkout-completion-plan.md`'s punch list (print-ready images, real `STRIPE_WEBHOOK_SECRET`,
content cleanup, CRD button wording, Prodigi callback signature verification, go-live).

### 2026-12-14 — Print pipeline scripts moved into version control under `tools/`
**Decision:** Moved `export_sizes.py` (from `resources/print-sizing/`) and the real
blender-pipeline scripts (`render_tiles.py`, `detect_orientation.py`, `exr_to_png.py`,
`inspect_compositor.py`, from `resources/blender-pipeline/`) into a new tracked root folder,
`tools/print-sizing/` and `tools/blender-pipeline/`. Deleted the one-off `_*.py`
test/debug scripts and `__pycache__` that were sitting alongside them in
`resources/blender-pipeline/`. `resources/` itself stays gitignored and now holds only binary
print assets (`Print Files/`). Updated `conventions.md`, `print-pipeline.md`,
`adding-a-product.md`, `print-production-files.md`, `product-detail-page-plan.md`, and
`tasks.md` to point at the new paths.
**Why:** Owner noticed these scripts — real source code this store's pipeline depends on, not
disposable output — were sitting in `resources/`, which `.gitignore` excludes wholesale, so
they had no history and weren't backed up anywhere but the local disk.
**Instead of:** Spinning them out into a separate standalone tooling project (as was done for
the blender-softproof-addon on 2026-12-10) — rejected since these scripts write directly into
`site/content/media/products/` and reference this repo's own docs
(`ikea-frame-sizes.md`, `print-pipeline.md`), unlike the addon, which was generic and
store-agnostic.
**Status:** Done, not yet committed.

### 2026-12-12 — Web product images stay sourced from the gamut-corrected print master
**Decision:** `export_sizes.py --web-slug`'s web export downscales the same post-Gamut-Fixer
`<Illustration>_print-master.jpg` used for the print-size exports — no separate, screen-only
color treatment.
**Why:** Owner's explicit call: on-screen color should match the printed product, since that's
what buyers are purchasing — print-accurate color takes priority over any difference a
screen-targeted correction might otherwise look better for.
**Instead of:** A suggestion (raised, not adopted) that the print-targeted Gamut Fixer
correction might reduce vibrancy on screens, and that the web export should come from a
pre-correction render instead.
**Status:** Final.

### 2026-12-12 — Prodigi integration migrated from v4 to v5
**Decision:** Implemented the v4→v5 migration decided 2026-12-11 (`docs/plan.md` step 7).
`site/lib/prodigi.ts` now targets the single `https://api.prodigi.com/v5` host with a
`sandbox_`-prefixed key (`site/.env.local`, edited in place without ever printing the key value
to the session), `copies` renamed to `quantity`, and a new create-then-`:submit` two-step order
flow — confirmed live against the sandbox that `POST /orders` now returns a `"draft"` order that
only enters production after an explicit `POST /orders/{id}:submit` call, a behavior change not
visible in the spec text alone. Response parsing updated for v5's `{ data: { status } }` flat
envelope (was `{ order: { status: { stage } } }` on v4) in both `app/api/webhooks/stripe/route.ts`
and `app/api/webhooks/prodigi/route.ts`. Verified end-to-end directly against the v5 sandbox API
(create → draft → submit → in_production, with real pricing/shipping/tax in the response); test
orders cancelled afterward. `tsc --noEmit` clean. Full findings in
`docs/agent/prodigi-v5-migration-plan.md`; `docs/website/website.md`'s v5 section and open items
updated to reflect v5 is now in active use (v4 section kept as historical reference).
**Why:** Closes out the open migration step from the owner's 2026-12-11 decision to launch on v5
rather than v4.
**Instead of:** Guessing at the order-lifecycle and response-shape changes from the OpenAPI spec
alone — rejected; live sandbox probing surfaced the draft/submit step and the envelope/status
shape changes, neither of which was obvious from the spec text, matching the pattern from the
original v4 build (undocumented quirks surfaced twice there too).
**Status:** Done except signed webhooks — the `/webhooks` subscription API is confirmed working
(`POST /webhooks`, body field `events`, returns a `secret`), but the actual delivery's signature
header/algorithm couldn't be confirmed from an official source (Prodigi's docs block automated
fetching; only an unconfirmed third-party description was found describing a Stripe-style
`X-Prodigi-Signature` scheme). Left unimplemented rather than guessed, since a wrong
implementation risks silently rejecting real webhooks — deferred as lower-priority per
`docs/website/website.md`'s open items, since the existing re-fetch-authoritative-status
mitigation already closes the real security gap.

### 2026-12-10 — Blender soft-proof addon spun out as its own separate project
**Decision:** Moved the addon built in session 23 (below) — source
(`resources/blender-softproof-addon/`), its plan doc
(`docs/agent/blender-softproof-addon-plan.md`), the real Prodigi ICC profile
reference, and the key GIMP-comparison reference images used to validate
it — out of this repo into a new standalone project,
`C:\Users\31658\Desktop\Blender Soft Proof\`. That project has its own
`docs/agent/` with full current status, including same-day debugging
(color math verified correct against GIMP; a real viewport-capture bug found
and fixed, not yet retested).
**Why:** The addon is generic (any render, any ICC profile) — not specific to
this store's print pipeline, unlike the yellow-stain defect it was built to
help diagnose, which stays here (see `tasks.md`).
**Instead of:** Keeping the addon's ongoing development inside this repo
under `resources/` (gitignored, so it was never version-controlled here
anyway) — moved instead of just continuing in place, so the tool's own
history/docs aren't entangled with this store's.
**Status:** The entries below (session 23 and earlier) remain as this repo's
historical record of how the addon came to exist; its current/future state
lives in the new project only.

### 2026-12-10 (session 23) — Blender soft-proof addon built through all 7 planned steps, then live preview scrapped after discovering the final render engine is Cycles; replaced with a snapshot button
**Decision:** Executed the full build order from `docs/agent/blender-softproof-addon-plan.md` written in session 22, in `resources/blender-softproof-addon/`:
- Step 1: confirmed Blender 5.2.0 LTS (the only recently-updated install of 6 found) supports 3D `gpu.types.GPUTexture` (needs `gpu.init()` first in headless/background mode only; not needed in normal interactive use).
- Step 2: `lut_builder.py`, a standalone lcms2 two-leg soft-proof transform builder (sRGB → ICC profile → sRGB, `SOFTPROOFING` flag, no `GAMUTCHECK`), verified against black/gray/white/problem-pixel values using the real profile (`C:\Users\31658\Downloads\prodigi-enhanced-matt-art-paper-200gsm-ema.icc`) — gray axis stays neutral (spread ≤3/255), unlike the rejected ChatGPT package's blue-cast bug.
- Step 3: a GPU shader (new Blender 4.x+ `GPUShaderCreateInfo`/`gpu.shader.create_from_info` API, not the removed legacy `GPUShader(vert, frag)` constructor) sampling a baked 3D LUT texture, verified pixel-for-pixel against the CPU transform via an offscreen render (mean diff 1.09/255, max 4/255 — the expected trilinear-vs-tetrahedral gap, not a bug).
- Steps 4–5: wrapped into an installable addon (profile picker, intent/BPC settings, on-disk LUT cache keyed by profile+mtime+intent+BPC, ~50x faster on a cache hit — all headlessly tested).
- Step 6: `bake.py`/`bake_operator.py`, applying the exact CPU transform (not the GPU shader's interpolated LUT) to a rendered file and saving a corrected copy — verified byte-identical to the CPU reference.
- Step 7: two full register/unregister cycles confirmed clean (scene property, panel, and operator genuinely disappear, not just hidden).

Then tried the live viewport preview (`POST_PIXEL` draw handler) interactively for the first time — this took many rounds of real bugs found only through actual GUI testing, each needing a full Blender restart to rule out stale-reload ambiguity: raw clip-space vertex coordinates don't work inside a real `SpaceView3D` draw handler (must instead feed pixel coordinates through Blender's own active `ModelViewProjectionMatrix`, read via `gpu.matrix`, the same convention `gpu.shader.from_builtin(...)` uses internally — confirmed via a magenta debug quad only appearing after this fix); `GPUTexture(..., data=...)` only accepts a `FLOAT`-format `Buffer`, not `UBYTE`/`RGBA8`; the active framebuffer during `POST_PIXEL` is region-scoped at its own `(0,0)`, not absolute window coordinates. After all of that, reading back "the active framebuffer" during `POST_PIXEL` turned out to be fundamentally unreliable (solid black, even bypassing the LUT entirely to test identity passthrough) — replaced with the documented `GPUOffScreen.draw_view3d()` API for an independent re-render of the 3D view, which worked (close to correct, if washed out) in Material Preview shading but came up solid black specifically in Rendered shading mode.

Traced that to the real blocker: the owner's Rendered-mode viewport is **Cycles**, whose progressive path-traced sample accumulation is a completely separate rendering path from the GPU rasterization `draw_view3d()` hooks into — not a bug to fix, a structural mismatch. Confirmed (from `tasks.md`'s own print-pipeline entries) that final renders are produced via Cycles through `render_tiles.py`, offline, not through the viewport at all — meaning a working live preview would in any case only have been able to reflect EEVEE/Workbench shading, not the actual Cycles+AgX+Glare pipeline that produces the real yellow-stain defect this whole track exists to catch. Given that, continuing to chase Cycles-viewport live preview was assessed (with the owner) as not worth the engineering risk: **scrapped entirely**. Deleted `preview.py`, `gpu_overlay.py` (the GPU shader/LUT-texture machinery that existed only to serve live preview), and `lut_cache.py` (the 3D-grid LUT cache, also live-preview-only — the CPU bake path doesn't need a baked grid, it applies the exact transform directly). Trimmed `lut_builder.py` to drop the now-unused 3D-grid builder (`build_lut`, `.cube` writer), keeping only the transform-building and direct-apply functions both `bake.py` and the new snapshot operator use. Added `snapshot_operator.py`: an on-demand (not continuous) button that screenshots the current 3D viewport via `bpy.ops.screen.screenshot_area` (a real screen capture — works identically regardless of render engine, unlike the GPU-buffer-read approach) and runs it through the same CPU bake transform, displaying the result in an Image Editor if one is open. Measured transform time at realistic viewport resolutions on real hardware: 1080p 0.17s, 1440p 0.30s, 4K 0.68s — well under a second end to end.

Addon re-registered/retested headlessly after the rewrite (two full register/unregister cycles, bake operator genuinely working and genuinely gone after unregister each time). Installed into the owner's real Blender addons folder as a plain file copy (not a symlink — admin rights weren't available), kept in sync with the `resources/` source throughout.

Separately, when asked whether the bake operator is actually more useful than just checking renders in GIMP's own (more mature, same lcms2 engine) soft-proof view: clarified honestly that for *diagnosis* GIMP is equally good or better; bake's only real value is *automating* turning what the soft-proof shows into an already-corrected delivered file, which is only the right move if pre-converting locally (rather than trusting Prodigi's own RIP to do its own gamut mapping at print time) is the intended strategy — and that choice is still blocked on the long-open, still-unanswered question of what Prodigi's production RIP actually does.
**Why:** The live-preview architecture decision in session 22 was made without checking whether the chosen technique (GPU draw-handler re-render) was compatible with the viewport's actual render engine — a real gap in that session's plan, not something flagged and accepted as a risk. Interactive testing (which an agent session can't do without the owner's hands-on feedback at each step) was the only way this surfaced, hence the many restart-and-retest rounds before the root cause was found.
**Instead of:** Continuing to invest in a Cycles-compatible live preview (e.g. hooking Cycles' own render-result buffer directly) — rejected as open-ended, fragile across Blender versions, and not worth it even if achieved, since it still wouldn't help diagnose the Cycles-specific defect this track cares about on its own (a working live preview in EEVEE would show EEVEE's rendering, not Cycles'). Also instead of keeping the now-dead live-preview GPU code in the addon folder for reference — deleted rather than left unreferenced, since git history already preserves it and a shipped addon directory with dead, unregistered modules is confusing to a future reader.
**Status:** Addon is feature-complete for its (re-scoped) purpose: profile picker + intent/BPC settings, on-demand soft-proof snapshot, bake-to-print-safe. All headlessly testable pieces are tested and passing. Not yet done: the owner trying the snapshot button interactively (only the bake operator and the register/unregister lifecycle have been confirmed working end-to-end on the owner's own machine this session; the snapshot operator's screenshot-capture step specifically has not). Still open, unchanged from prior sessions: asking Prodigi whether their production RIP does its own, possibly smarter, gamut mapping — this is what actually determines whether the bake operator should be part of the real delivery workflow at all, not just a diagnostic nice-to-have.

### 2026-12-09 (session 22) — Soft-knee gamut correction fixed, then superseded by a pivot to a Blender soft-proof addon plan
**Decision:** Continuing session 21's post-process track first. Built `gamut_declamp_softknee.py` (new file, same folder as the two prior scripts) implementing session 21's queued soft-knee + margin idea: for every pixel (not just out-of-gamut ones), bisect the critical chroma scale `t` at which it would cross the gamut boundary, then apply `final_scale = clip(t - margin, 0, 1)` — pixels deep inside the gamut are untouched, pixels already clipping get pulled below the boundary by `margin`, and pixels within `knee` of the boundary get a smoothstep-interpolated partial reduction instead of a binary jump. Initial version (margin=0.03, no decision smoothing) still showed a real defect under the owner's GIMP soft-proof: not the old seam, but visible pixel-level blockiness at high zoom. Traced this (by zooming the correction/scale map itself, which showed genuine per-pixel speckle, not a clean boundary) to JPEG block-quantization noise in the source render being amplified by the gamut-boundary oracle's sensitivity right at the edge. Tried blurring the computed correction (`t`) directly first — regressed badly (final out-of-gamut fraction nearly tripled, 4.4%→12%), because blurring a quantity derived from a nonlinear boundary test biases it upward near any transition, not just smooths noise. Fixed instead by adding `--decision-blur`: blur the *chroma used only for the gamut decision*, then apply the resulting correction to the original unblurred pixel — denoises the decision without softening the output's actual detail. Compensated the resulting small precision loss by raising the default margin (0.03→0.06). Re-zoomed the corrected scale map: clean gradient, no more speckle. Current defaults: `--knee 0.15 --margin 0.06 --decision-blur 2.0 --edge-feather 3.0`.

While waiting on the owner's GIMP re-check of that fix, the owner independently built a manual fix in GIMP: a flat olive color (`RGB(115, 81, 29)`) painted over a feathered circular mask on the head, blended with Soft Light — confirmed by the owner as "a perfect fix" under soft-proof. Measured what this actually does (simulated the exact blend numerically): hue barely moves, saturation jumps substantially (0.76→0.91), value drops slightly — i.e. a broad, flat, low-frequency saturation/value push, not a gamut clamp at all. This has no per-pixel oracle anywhere in it, which is exactly why it has no blockiness: there's nothing for source-image noise to catch on.

That manual result, plus a request to look at fixing this inside Blender directly, prompted a pivot. Evaluated a ChatGPT-supplied package for Blender ICC soft-proofing (`C:\Users\31658\Downloads\Prodigi_Blender_Softproof_Package`, a custom `config.ocio` + baked `.cube` LUT) and rejected it on two independent grounds: (1) `config.ocio` is invalid YAML — confirmed with PyYAML, hard parse error at line 310, caused by the new display color space block being appended after `default_view_transform: Standard` instead of inside the `display_colorspaces:` list above it; Blender would fail to load it as supplied; (2) even ignoring that, the LUT's own data looks wrong — neutral gray (128,128,128 in) comes out strongly *blue*-shifted (53, 90, 138), which doesn't match any of 16 tested intent × BPC combinations run through the real profile via lcms2, and is the opposite direction from this profile's known warm/yellow bias. Full write-up, including the exact numbers: `docs/agent/blender-softproof-addon-plan.md`.

Agreed with the owner to build this properly as a Blender addon instead of an OCIO-config hack. Established a hard constraint first: Blender loads its OCIO config once at startup, with no Python API to swap it at runtime — so a true addon cannot add a literal entry to the native Color Management dropdown without the same config-replace-and-relaunch fragility being rejected above. Owner chose (via explicit option between the two) a GPU shader overlay architecture instead: the addon uploads an ICC-derived LUT as a 3D texture and applies it as a full-screen post-process pass on the viewport (`POST_PIXEL` draw handler), with its own toggle/panel rather than living inside Color Management — touches no global Blender state, installs/uninstalls cleanly. Full architecture (LUT builder + live preview + bake-to-print-safe operator, all sharing one LUT so preview and final output can never disagree; plus a profile picker so any ICC profile can be loaded, not just this one) written up in `docs/agent/blender-softproof-addon-plan.md`. Not started — planning only this session.
**Why:** The owner's own manual fix outperformed every automated gamut-clamp attempt this session and the one before it, and pointed at a fundamentally different (broad/smooth, non-oracle-driven) mechanism; combined with wanting print-safety checking available live inside Blender (catching problems before render time) rather than as a post-render patch, this justified pivoting effort toward the Blender-native approach instead of continuing to refine the post-process script.
**Instead of:** Continuing to iterate the post-process gamut-clamp scripts as the primary fix — not abandoned (soft-knee version is a working improvement over `gamut_declamp_minimal.py`'s blockiness, kept as a fallback), but deprioritized behind the addon plan. Also instead of using the ChatGPT-supplied OCIO package directly — rejected for the concrete YAML and color-data bugs above, not just the architectural objection. Also instead of an addon that edits Blender's OCIO config and sets `BLENDER_OCIO` itself — rejected per the owner's explicit choice, since it's the same class of hack as the ChatGPT package, just wrapped in an installer.
**Status:** Open. Next session should start at the Blender addon plan's build order step 1 (confirm Blender version and `gpu.types.GPUTexture` 3D-texture support), per `docs/agent/blender-softproof-addon-plan.md`. The soft-knee script is in a good, working state as a fallback if the addon stalls. Still not done from session 21: asking Prodigi whether their production RIP uses smarter gamut mapping than this soft-proof profile implies.

### 2026-12-09 (session 21) — ICC-profile-based post-process correction built for the yellow soft-proof stain; sharp-edge problem found, two strategies queued for next session
**Decision:** Separate session, same day, continuing the yellow-stain investigation from a different angle: rather than fixing the Blender Glare/bloom render pipeline (blocked on the full-res crash, see the entry below), tried correcting the already-rendered 1920px test image (`resources/Print Files/color correction tests/final_composited_1920.jpg`) directly in Python against the real Prodigi ICC profile, as a potential semi-automated per-render fix.

Established real ground truth first (owner pushed back twice on premature conclusions, correctly):
- Got the actual profile: `C:\Users\31658\Downloads\prodigi-enhanced-matt-art-paper-200gsm-ema.icc`.
- Learned GIMP 3.2's soft-proof is a two-leg chain with independent settings per leg: `Image → Color Management → Soft-proof Profile` / `Soft-Proofing Rendering Intent` / `Black Point Compensation` (the actual sRGB→Prodigi simulation leg) is separate from `View → ... → Display Rendering Intent` / `Black Point Compensation` (the simulated-result→monitor leg). Confirmed current settings: Soft-proof Profile = the Prodigi ICC above, Soft-Proofing Rendering Intent = Relative Colorimetric, Image-level BPC = **unchecked**; View-level Display Rendering Intent = Relative Colorimetric, View-level BPC = **checked**.
- Found GIMP's own `Convert to Color Profile` bake, and this session's own PIL/lcms2 `ImageCms.buildProofTransform` simulations, both repeatedly failed to reproduce the live soft-proof's artifact (several rounds of this, including against a generic stand-in profile and then the real one) — only a manually-chained two-transform simulation (sRGB→Prodigi, then Prodigi→sRGB, each leg's intent/BPC set independently via separate `ImageCms.buildTransform` calls rather than lcms2's single combined proofing-transform call) got close. Also found GIMP's Perceptual and Relative Colorimetric exports are byte-identical — this specific profile very likely has no real distinct Perceptual table, so switching rendering intent is unlikely to help.
- Owner reframed the actual goal mid-session: GIMP is just the tool being used to preview this, not the source of truth — the real goal is "safe to send to Prodigi," so the ICC profile's own gamut math (via lcms2's `GAMUTCHECK` flag) is the right thing to validate against, not pixel-matching GIMP's screen rendering.

Built two versions of a correction script (both in `resources/Print Files/color correction tests/`):
- `gamut_declamp.py` — first version: iterative blanket chroma-reduction ("strength" factor applied over several passes, spatially feathered). Brought face out-of-gamut pixels from ~27% to ~1.4%, but the owner reported the result "looks gray" — verified real: mean Lab chroma across the face dropped 35→23.5, a third of the face lost 15+ chroma points. Confirmed as a genuine bug (over-correction), not an expected tradeoff.
- `gamut_declamp_minimal.py` — rewrite: per-pixel binary search (10 steps) for the *minimum* chroma scale that brings each specific out-of-gamut pixel back inside the profile's gamut, instead of a blanket strength. Edge-feathering fixed to use `min(original_scale, blurred_scale)` rather than a plain blur (a plain blur was found to relax the correction back up right at the boundary, reintroducing clipping exactly where it mattered). Result: face out-of-gamut down to 0.19%, mean chroma only 35→28.6 (vs. 35→23.5 blunt), visually much closer to the original render.
- Despite that improvement, the owner's own GIMP soft-proof of the corrected file still showed a visible artifact — not a color-shift complaint this time, but a **sharp, hard-edged seam** across the head. Diagnosed as inherent to Relative Colorimetric rendering intent itself: it leaves in-gamut colors completely unchanged and only clips out-of-gamut ones onto the gamut boundary, so wherever a smooth render gradient crosses that boundary there's a discontinuity — shrinking the out-of-gamut region (as both scripts did) moves the seam, but can't remove it, because the correction is a hard binary clip rather than a smooth compression.
**Why:** Owner wants a semi-automated, scriptable workflow (not manual per-image retouching) to make renders print-safe against Prodigi's gamut before upload.
**Instead of:** Continuing to chase pixel-perfect reproduction of GIMP's own on-screen soft-proof rendering — abandoned mid-session once the owner pointed out GIMP is just a preview tool here, not the thing being shipped; the ICC profile's own gamut-check is the correct, direct measure of print-safety instead.
**Status:** Open. Next session: (1) replace the binary clip with a smooth/soft-knee chroma compression that starts gently reducing saturation before the gamut boundary rather than snapping pixels onto it, specifically to fix the sharp-edge complaint, not just the region size; (2) add a safety margin so corrected pixels sit comfortably inside the gamut rather than exactly on its edge (fragile against small numerical differences between this script's Lab math and Prodigi/GIMP's own engine). If that still doesn't resolve it, fall back to investigating a fix upstream in Blender (the original root cause — Glare/bloom pushing a highlight toward the gamut edge — per the entry below), which is more correct but currently blocked on the full-res Glare crash. Also still open, not yet done: asking Prodigi whether their actual production RIP uses a smarter gamut-mapping algorithm than naive colorimetric clipping, since the soft-proof profile they provide may be a conservative/simplified convenience profile rather than what their real print pipeline does.

### 2026-12-09 — Full 100% AgX render/stitch completed; full-res Glare crash investigated and a workaround attempted but abandoned; soft-proof fix still open
**Decision:** Continuing the 2026-12-08 soft-proof investigation below. Completed a full 12,000×18,000px (40×60") tiled render + stitch at AgX Base Contrast (24 tiles, ~9-10 hours across several resumed background runs) — this baseline asset (`resources/Print Files/full-test-100pct-agx/assembled_master.exr` + a pre-composite backup) is confirmed good and safe to build on regardless of how the Glare question below resolves. Attempting to run the pipeline's `composite` stage (Glare: bloom + fog glow) on it directly crashed Blender three different ways; fixed two of them in `render_tiles.py` itself (a real memory leak — leftover Cycles denoising guide buffers allocated during the composite stage's internally-discarded dummy render — and an OpenEXR 2GB buffer-size limit, fixed by writing that stage's output as half-float). The third crash (inside Blender's own float→half conversion code, reproducible single-threaded, at reduced resolution, and with Glare muted — so not a threading race, not a simple byte-size overflow, and not the Glare node itself) was **not fixed** — bisected only to "somewhere between ~1800px and ~9,333px on the long edge," likely an internal ~8192px limit, not confirmed. Tried working around it instead: downscale the master to a safe resolution, run real Glare there, extract just its additive contribution, upscale and add it onto the untouched full-res master. Found and fixed two real, generally-useful Blender colorspace/tag bugs along the way (see the new doc below for specifics) — but even with those fixed, the resulting bloom was barely visible, while a true native render at ~1800px through the real unmodified pipeline (from 2026-12-08's testing) shows a strong, correct-looking bloom. So the downscale-then-upscale approach doesn't actually reproduce real Glare behavior, for reasons not fully understood — it's abandoned. Full technical write-up, exact crash signatures, and the colorspace findings: `docs/agent/blender-print-pipeline-findings-2026-12-09.md`.
**Why:** Owner asked to skip the Glare/bloom work for now and write up findings before switching sessions, rather than keep iterating indefinitely on an approach that had just been shown not to work.
**Instead of:** Continuing to chase the downscale-workaround's weak-bloom symptom (e.g. trying yet another downsample method) — rejected once the real-vs-downscaled comparison showed the whole approach was the wrong direction, not a tunable parameter.
**Status:** Open. The original yellow-stain soft-proof artifact (2026-12-08 entry below) is still unresolved — last confirmed finding was that it's tied to the Glare compositing step specifically (survives switching away from AgX, returns once bloom/fog-glow is composited back in), so a real fix needs Glare/bloom settings themselves, which in turn needs the full-res Glare crash above actually fixed (not routed around). Next session should resume directly at that crash (see the findings doc's §3 for the suggested next bisection step) rather than re-attempting the downscale workaround.

### 2026-12-08 — Diagnosed soft-proof yellow stain on red bird head; rendered a 10% denoise-only sample to isolate it
**Decision:** Investigated a yellow discoloration on the red bird character's head, visible only in GIMP soft-proof (Prodigi ICC profile) on the composited/denoised render, not on the earlier pre-composite tile preview and not with soft-proof off. Found it's a sharp-edged wedge matching a specular highlight, not a diffuse stain. Narrowed the cause via rendering-intent testing: Perceptual and Relative Colorimetric both show it, Absolute Colorimetric doesn't — pointing to white-point chromatic adaptation (which Perceptual/Relative apply and Absolute skips) distorting the highlight's near-white pixels when mapped toward the paper's white point, with the compositor's bloom/fog-glow grading likely having pushed that highlight bright/desaturated enough pre-proof to expose it. Concluded Absolute Colorimetric looking clean is not evidence the sample is print-safe, since production RIPs typically use Relative/Perceptual, not Absolute — flagged to the owner rather than signed off.
To isolate whether the compositor's global effects (not the denoiser) are responsible, re-ran a 10% test render with denoising only, bloom and fog glow both withheld:
- Blend file: `C:\Users\31658\Work\Ramen\Ramen 1.18.11 Print test.blend` (Blender 5.2.0 LTS, `C:\Program Files\Blender Foundation\Blender 5.2\blender.exe`)
- Command: `blender -b "<blend>" -P resources/blender-pipeline/render_tiles.py -- --stage all --out-dir "resources/Print Files/tile-test-10pct-denoise-only" --fraction 0.1` — i.e. **render + stitch only, composite stage deliberately not run**
- Compositor graph (`inspect_compositor.py`): `Render Layers → Denoise → Glare ("Bloom") → Glare.001 ("Fog Glow") → Viewer/Group Output`. Per `render_tiles.py`'s existing tile/composite split, both `GLARE` nodes are muted during the tile-render stage (Denoise runs per-tile with its real guide passes) and only un-muted by the separate `--stage composite` pass on the stitched image — so skipping `composite` entirely yields a denoise-only result with no code changes needed.
- Output kept in full under `resources/Print Files/tile-test-10pct-denoise-only/`: `tile_x00000-01800_y00000-01200.exr` (raw tile), `assembled_master.exr` (stitched, denoise-only, 1800×1200 @ fraction 0.1), `assembled_preview.png` (generated via `exr_to_png.py`, applies the scene's real View Transform). Prior bloom+fog-glow sample (for comparison) remains at `resources/Print Files/tile-test-10pct/` (`final_composited.exr`/`_preview.png`).
- Visual result: no yellow wedge visible on the bird's head in the denoise-only preview; overall image reads flatter/hazier without bloom/fog glow, as expected since those nodes supply most of the soft atmospheric light scatter.
**Why:** Needed to isolate which pipeline stage (denoise vs. bloom/fog-glow grading) pushes the highlight pixel values into the zone where Prodigi's ICC gamut mapping distorts them, before deciding where to fix it (compositor settings vs. accepting Absolute Colorimetric for proofing).
**Instead of:** Modifying `render_tiles.py` to add a flag for selectively muting individual GLARE nodes — unnecessary; skipping the `--stage composite` call entirely already produces a clean denoise-only sample via the existing code path.
**Status:** Compositor ruled out. Owner re-checked the denoise-only sample under the same GIMP soft-proof (Prodigi ICC, Relative Colorimetric) and the yellow wedge was still present. Rendered a further sample with the `Denoise` node *also* muted (new script `resources/blender-pipeline/_render_pre_denoise_test.py`, a one-off harness that mutes every `DENOISE` node then calls `render_tiles.main()` unmodified — mute is in-memory only, never saved to the `.blend`; same command shape, output at `resources/Print Files/tile-test-10pct-pre-denoise/`). The artifact is still visible under soft-proof on this fully-raw (no denoise, no bloom, no fog glow) sample, confirming the out-of-gamut highlight values are baked into Cycles' raw render output — a scene lighting/material issue, not a pipeline/post-processing one. Likely culprits, not yet isolated: the color temperature/intensity of the pendant lamp(s) lighting that highlight, or the bird-head material's specular/roughness/Fresnel response. Next step (not yet done): a render with that light swapped to neutral/dimmer, or the material's specular tightened, to isolate which one is responsible, before deciding whether to fix it in the scene or just accept it (pending Prodigi's actual print rendering-intent being confirmed — still open from the prior entry).

Owner then recalled a much earlier full-resolution test (`resources/Print Files/tests/assembled_preview.png`, 2026-12-08 18:51, predates `render_tiles.py`) where the same artifact was barely visible under the same GIMP soft-proof, and noticed that sample reads noticeably more yellow/warm overall — theorized it likely wasn't run through any color transform at all (or a different one than the current scene). Checked the scene's actual color management: `view_transform='AgX'`, `look='AgX - Base Contrast'` (not Standard). This fits: AgX deliberately desaturates/hue-shifts bright saturated highlights as part of its filmic rolloff, which plausibly pushes the bird-head highlight into an already-warm, near-gamut-boundary value before soft-proofing ever touches it; Standard has no such remapping (highlights just clip to white), giving soft-proofing's own gamut compression much less room to visibly distort it. Rendered a further 10% sample to test this directly: same baseline as the denoise-only sample (per-tile Denoise on, `--stage all` only — composite/bloom/fog-glow skipped), but with View Transform forced to **Standard** and Look to **Low Contrast** (`resources/blender-pipeline/_render_standard_lowcontrast_test.py`, another in-memory-only override, not saved to the `.blend`). Confirmed via `vs.bl_rna.properties['look'].enum_items` that Standard's valid look values are `None/Very Low/Low/Medium Low/Medium/Medium High/High/Very High Contrast` — no "AgX"-named looks apply to it. Output at `resources/Print Files/tile-test-10pct-standard-lowcontrast/` (`assembled_master.exr`, `tile_x00000-01800_y00000-01200.exr`; preview PNG generated with a matching override script, `_exr_to_png_standard_lc.py`, since the saved `.blend` still defaults to AgX and the normal `exr_to_png.py` would re-apply it). Not yet verified under soft-proof — owner still needs to check this sample in GIMP (Prodigi ICC, Relative Colorimetric) to confirm the hue-shift artifact is actually gone, not just that the plain preview looks different. Also flagged: switching the whole job to Standard/Low Contrast would need a full-image check for new highlight clipping elsewhere (window, lamp bulbs) that AgX's rolloff was otherwise protecting against, before adopting it as the final pipeline setting.

Owner checked that Standard/Low Contrast sample under soft-proof: artifact still there. Ruled out View Transform's Look setting as the sole fix, or AgX specifically as the only cause — asked for a stricter isolation: View Transform=Standard, Look=**None** (no contrast curve at all), and this time with Denoise also muted (owner noted the previous Standard test still had per-tile denoising on, confounding the comparison). Rendered via `resources/blender-pipeline/_render_standard_none_nodenoise_test.py` (combines the no-denoise muting from `_render_pre_denoise_test.py` with a Standard/None view-transform override, all in-memory only). Output at `resources/Print Files/tile-test-10pct-standard-none-nodenoise/` (preview baked with matching override script `_exr_to_png_standard_none.py`). Not yet checked under soft-proof by the owner.

### 2026-12-08 — Tiled headless-Blender render pipeline built from scratch (`resources/blender-pipeline/`)
**Decision:** Built the pipeline that every later blender-pipeline entry above/below this one relies on. Four scripts in `resources/blender-pipeline/`: `detect_orientation.py` (locks the scene's render resolution to 12,000×18,000 or 18,000×12,000 depending on whether the current aspect ratio reads portrait or landscape — 12,000×18,000 is the 2:3 master derived from the tallest ratio across the FAP catalog sizes, see `docs/website/print-specs.md`, so every other size is a safe downscale/crop with no upscaling); `render_tiles.py` (computes a tile grid with configurable `--tile-size`/`--overlap`, renders each tile via `use_border`+`use_crop_to_border` against the *same* camera/resolution so tiles are exact crops with no re-projection error, stitches tiles back into one EXR via Blender's Image API + numpy, and runs a final compositing pass — splitting compositor nodes into "local" ones that stay active per-tile with their real Cycles guide passes, e.g. Denoise, versus `GLOBAL_EFFECT_NODE_TYPES` like Glare that get muted per-tile and deferred to a composite stage on the assembled image, which auto-creates/wires a `StitchedInput` Image node and temporarily redirects Render Layers links to it, restoring everything afterward; also sets `samples=1` during that composite stage since its own 3D render output is entirely discarded by the redirect; a `--fraction` flag scales the target resolution down for fast pipeline tests; tile output is checkpointed — already-rendered tile files are skipped on rerun, for crash resilience across long full-res renders); `inspect_compositor.py` and `exr_to_png.py` (diagnostic utilities — dump a scene's compositor graph, and convert an EXR to PNG through the scene's real color management for visual checks). Along the way, found and fixed a colorspace-tagging bug in the stitch stage: `bpy.data.images.new()` defaults a fresh image's colorspace to `'sRGB'` regardless of `float_buffer=True`, mistagging the genuinely scene-linear stitched data and corrupting the composite stage's read of it (visible as a washed-out/too-dark result); fixed in `stitch_tiles()` by copying the source tile's own colorspace tag onto the assembled image before saving. (Note: the 2026-12-09 entry above found a more robust version of this same bug class for a different custom-written intermediate EXR — tag it `'Non-Color'` explicitly, not copied from another file's tag, since a manually-written EXR doesn't reliably reload with the tag it was saved under — worth applying here too if this stage is revisited.) Also chased what initially looked like a real noise/denoising regression in a 10% test render after the owner pushed back hard that 200 samples should be more than enough: ruled out resolution, `use_border`/`use_crop_to_border`, and Glare-muting one at a time via controlled A/B renders, all of which came out clean; the actual cause was that the pipeline's crash-recovery "skip if already rendered" tile checkpoint had been silently reusing the very first tile ever rendered in that test's output folder across every subsequent run in this session — every "pipeline output" being inspected was actually that one stale, pre-colorspace-fix file, never re-rendered. No real pipeline bug: deleting the stale tile and re-rendering fresh matched the owner's reference quality immediately.
**Why:** Owner needs to render prints at 12,000×18,000px, too large to fit the GPU's memory in one pass, with render times long enough that crash resilience (resumable per-tile checkpointing) and parallelizable GPU compositing both matter.
**Instead of:** A single full-resolution render (doesn't fit in GPU memory) or tiling via a separate shifted camera per tile (rejected — rendering every tile as a border-crop of the same camera/resolution guarantees pixel-perfect alignment with no re-projection risk, at the cost of needing overlap margin to absorb Denoise's filter radius at tile edges).
**Status:** Pipeline confirmed working end-to-end at 10% scale (detect → render → stitch → composite) against the owner's reference quality. Full-resolution (100%) runs, the full-res Glare-step crash, and the GIMP soft-proof yellow-stain investigation are later, separate sessions' work — see the entries above for their current (unresolved) status. `resources/` was also added to `.gitignore` this session (owner's explicit instruction: Blender working assets, these scripts included, must never be tracked in git) — only that `.gitignore` line was committed.

### 2026-12-08 — Prodigi sandbox wired up: real poster SKUs confirmed, flat €100 retail price set
**Decision:** Completed `docs/plan.md` step 1. Owner provided a Prodigi sandbox `X-API-Key` (now in `site/.env.local`, gitignored; a live key is also present there, commented out, for the go-live step). Queried the sandbox API directly (`GET /v4.0/products/{sku}`, `POST /v4.0/quotes`) to find real poster SKUs — none are published anywhere in Prodigi's public docs or site, so this required guessing candidates off the one documented example (`GLOBAL-FAP-10x10`) and probing `GLOBAL-FAP-A4`/`A3`/`A2`, all of which exist and match exactly (200gsm Enhanced Matte Art Paper, A4/A3/A2 dimensions). Confirmed via the Quotes API that item print cost (€5/€7/€10 for A4/A3/A2) is destination-independent — only shipping and tax vary by country — so product-page pricing doesn't need a live API call per page view; only checkout-time shipping does (folded into steps 3–4). Owner then set retail price to a **flat €100 across all sizes/variants**, superseding the old €25/€35/€48 per-size placeholder scheme. Updated `site/content/products.ts`: added a `prodigiSku` field to `ProductVariant`, set every one of the 45 variants (15 products × 3 sizes) to `price: 100` with its real SKU; updated the stale top-of-file comment; removed the "(placeholder price)" label in `ProductPurchasePanel.tsx` since the price is now real. Verified with `tsc --noEmit` (clean) and a throwaway Playwright screenshot of `/shop/broth-is-the-soul-of-ramen` showing €100.00 rendering correctly for all three sizes.
**Why:** Owner wants the store launch-ready; real SKUs and real pricing are prerequisites for the Stripe Checkout and Prodigi order-creation steps that follow.
**Instead of:** Keeping the old per-size pricing (€25/€35/€48) now that real costs are known — rejected, owner's explicit call for a single flat price point instead. Also instead of calling the Quotes API live on every product-page render — rejected since item cost doesn't vary by destination, so a static retail price is accurate; only shipping needs a live quote, deferred to checkout.
**Status:** Done for pricing/SKU mapping. Not done: Neon `orders` table (step 2), Stripe Checkout (step 3), order pipeline / Prodigi order creation (step 4), fulfillment callback (step 5) — see `docs/plan.md`.

### 2026-12-08 — Payment processor finalized: Stripe
**Decision:** Owner confirmed **Stripe** over Mollie, ending the "still being researched" status both `docs/tech/stack.md` and `docs/website/website.md` carried. No new research — this closes out the existing lean (Stripe's EEA card rate, 1.5% + €0.25, already compared lower than Mollie's 1.80% + €0.25 — see `docs/website/website.md#payment-processing-sourced`).
**Why:** Needed to unblock building the real Stripe Checkout integration (`docs/plan.md` step 3) and the legal pages' `[pending — Stripe or Mollie]` fields.
**Instead of:** Leaving it open until a dedicated comparison finished — owner decided to just go with the already-favored option rather than keep the build blocked on further research.
**Status:** Done. `docs/tech/stack.md` and `docs/website/website.md` updated to drop the "in progress" framing. Legal pages' payment-processor `[pending]` text not yet swapped to "Stripe" — folded into step 6 (content cleanup) alongside the other `[pending]` business-identity fields.

### 2026-12-08 — Launch plan re-scoped to the technical build; two stale `tasks.md` items found and corrected
**Decision:** Owner asked to drop positioning/audience and the financial-viability model from the blocking launch plan (not needed to ship technically), and clarified marketing isn't blocking either — only site-code/e-commerce launch work is in scope now, with the requirement stated plainly: a new visitor can browse, pick a piece, complete a purchase, and reach legal info. Rewrote `docs/plan.md` from the old research-sequencing framing (positioning → branding → marketing → website → ... → financial model) to a flat numbered build checklist (Prodigi integration → Neon → Stripe Checkout → order pipeline → fulfillment callback → content cleanup → go live). Before rewriting, re-verified two items the owner flagged as likely stale in `tasks.md` against the live code rather than trusting the doc: (1) "desktop has no cart entry point" — false, `CartButton` floats on every page site-wide (`app/layout.tsx`), the sidebar's lack of a cart link is Figma-confirmed intentional; (2) "legal pages are lorem ipsum" — false, all four (`/privacy`, `/terms`, `/shipping-returns`, `/legal-notice`) have real drafted GDPR/CRD/Portugal-specific legal copy, only business-identity fields (trading name, NIF, address, contact email) are `[pending]`. Also confirmed the cookie-consent banner (flagged as possibly stale) is in fact built and site-wide, strictly-necessary-only. Checked the actual stub state of the three API routes (`app/api/checkout`, `app/api/webhooks/stripe`, `app/api/webhooks/prodigi`) — all three are real `501 Not Implemented` stubs, confirming those are the genuine blocking gaps, not the stale items above.
**Why:** The owner correctly suspected `tasks.md`'s standing backlog (last touched 2026-12-02/04) no longer reflected the code; rather than carry stale blockers into the new plan, verified each claim directly before writing the launch checklist.
**Instead of:** Trusting `tasks.md` as-is and copying its items into the new plan — rejected; two of its claims were simply wrong against current code, which would have wasted effort re-litigating already-closed gaps.
**Status:** Plan rewritten (`docs/plan.md`). `tasks.md`'s now-stale cart/legal-page items removed this handover (see below). Positioning/audience and financial-viability work isn't abandoned, just explicitly out of scope for this plan — revisit separately once the store can take real orders.

### 2026-12-04 — Baka Kaiju rebrand: fonts, colors, logo, and `ProductCard` ported from the new Figma file
**Decision:** Owner is rebranding the shop as **Baka Kaiju**, independent of Studio Cataplasma, with a new Figma file ([iUrwNx193V93fuD0vhkrT7](https://www.figma.com/design/iUrwNx193V93fuD0vhkrT7/Baka-Kaiju), still being updated in a separate session) as the design reference. Scope this session, per owner's explicit instruction ("copy what we can for now, update the design system later"): fonts, colors, logo, the `ProductCard` component, and page copy — not a new component library, and the `cataplasma-ui-kit` dependency/template stays as-is. Implemented as a local CSS override layer (`site/app/baka-kaiju-overrides.css`) on top of the kit's tokens rather than forking it: Poppins/Poppins Italic replaced by IBM Plex Mono (body/price/links/labels) and Pixelify Sans (pixel-style headings), link/icon color switched from the inherited Cataplasma coral to a new teal (`#72dce7`). New logo (`content/media/common/baka-kaiju-logo.svg`, white-on-dark variant) replaces the sidebar's photo avatar + name — Figma's Bio node has no avatar/name at all, just the logo + one intro paragraph, so `SiteNav` no longer uses the kit's `Profile` component (structurally couldn't express the new Bio) and builds it directly instead. `ProductCard` rebuilt to match the Figma component: 12px solid white border around the image, Pixelify Sans title, IBM Plex Mono price. Home's whole page (nav + content) now runs on the dark canvas per the new Figma, via a small route-aware wrapper (`components/MainSurface.tsx`) — every other route keeps the white surface. Full write-up, including everything flagged as undecided or out of scope (PIXY font license, `--color-accent-default` left unconfirmed, collection/brand name collision, typography sizes not touched, mobile nav/product detail/cart not covered by this Figma file yet), is in `../website/website.md#baka-kaiju-rebrand-2026-12-04` rather than duplicated here. Verified via `tsc --noEmit` (clean), `eslint` (clean — the only failures found are pre-existing, in files not touched this session), and Playwright screenshots of `/`, `/privacy`, `/shop/broth-is-the-soul-of-ramen`, and `/cart` against the dev server.
**Why:** Owner's rebrand decision; two clarifying questions (dark-canvas scope, PIXY substitute) asked and answered before implementing, since both affected how much this actually cost to build.
**Instead of:** (1) Forking/patching `cataplasma-ui-kit` itself for the new fonts/colors — rejected for now per owner's "update the design system later" framing; the kit's typography tokens have no per-style font-family slot, so heading vs. body fonts had to be patched via explicit class selectors instead of cleanly through tokens, a known rough edge of this approach. (2) Flipping the dark canvas site-wide — owner chose Home/Store-only, matching what the current Figma file actually shows. (3) Bundling the Figma-specified "PIXY" heading font — not on Google Fonts, and the only copy found online has a conflicting license (CC BY 3.0 claimed by the distributor vs. "All Rights Reserved" in the font's own embedded copyright notice) — Pixelify Sans substitutes instead, owner's call.
**Status:** Done for the scope above. Component-library independence, PIXY licensing, the accent-color question, and the typography-size gap are open — see tasks.md and website.md.

### 2026-12-04 — NavLink/Link fixed upstream in `cataplasma-ui-kit` to use `next/link`; product-detail tablet/mobile grid report found stale
**Decision:** Two unrelated bug reports handed over from another session, checked separately. (1) "Product detail page grid breaks at tablet/mobile widths" — verified false against the live `app/shop/[illustration]/page.tsx`: screenshot-tested at 375/639/640/768/1024px (Playwright, dev server), the grid renders correctly at every width, no clipping or overlap. The responsive `sm:grid-cols-2`/`isLandscape` logic this relies on was added by commit `339122e` ("Full-width layout for landscape illustration images...", 2026-12-03 18:36) — *after* the same-day Figma decision log entry ("Illustration/product detail page added...") that deliberately reproduced the old no-breakpoint-override bug from the code as it stood earlier that day. Code has since moved on; the Store Figma file's "Tablet – 768 · Product"/"Mobile – 375 · Product" frames were not revisited and still show the now-stale clipping behavior. (2) "Nav links are plain `<a>` (full reload)" — confirmed real: `cataplasma-ui-kit`'s `NavLink` and `Link` always rendered a plain `<a>`, flagged as an open follow-on since the 2026-12-01 decision log entry that adopted them. Since the kit already peer-depends on `next` (`Profile.tsx` imports `next/image`), fixed at the source rather than working around it in this repo: both components now render via `next/link` for internal hrefs, keeping a plain `<a target="_blank" rel="noopener noreferrer">` for external/`mailto:` hrefs (per the kit's existing `isExternal`). Work was done in the kit's actual local checkout, `~/Desktop/Library` (a throwaway `git clone` was used first, not realizing a working copy already existed there under a differently-named folder — reconciled by fetching the pushed branch into `Library` and deleting the stray clone). Branch `fix/navlink-client-side-routing` pushed, PR open: https://github.com/rcosta0112/cataplasma-ui-kit/pull/1.
**Why:** Owner asked to check whether the grid report was real (suspected it wasn't) and to fix the nav-link report.
**Instead of:** Patching the `<a>` tag's behavior from within this repo (e.g. wrapping `NavLink` output, or swapping to `next/link` ad hoc per call site as `CartButton.tsx` already does) — rejected since the same bug affects every other project consuming `cataplasma-ui-kit`, not just this one.
**Status:** Grid report: closed, no code change needed (Figma mockup left stale, see `tasks.md`). NavLink/Link fix: PR #1 open on `cataplasma-ui-kit`, not yet merged. Print Shop's `package.json` still pins `cataplasma-ui-kit` to `#main`, so this repo won't pick up the fix until the PR merges and `pnpm update cataplasma-ui-kit` runs here — not done this session.

### 2026-12-03 — Fixed a stray black gap above the TopBar on every Tablet/Mobile frame in the Store file

**Decision:** Removed an unbound `paddingTop: 64` literal on the root frames of "Tablet – 768 · Home", "Mobile – 375 · Home", "Tablet – 768 · Product", and "Mobile – 375 · Product" — it put a 64px block of the page's dark `color/bg/canvas` fill above the `TopBar` instance instead of the bar sitting flush at the top. Confirmed against the [Portfolio file](https://www.figma.com/design/tgoAVl6bJn6iilh2K0V1xH/Studio-Cataplasma---Portfolio?node-id=69-1211)'s equivalent "Tablet/Mobile · Nav B · Scrolled" frames (`73:2202`/`73:3207`), where the TopBar instance sits at `y=0` with no such gap. Home's two frames (auto-height) simply got 64px shorter; the Product frames (now fixed-height per the previous request) just gained 64px more empty canvas space at the bottom instead.
**Why:** Owner spotted the gap visually ("black bar at the top") and pointed at the Portfolio file as the reference for correct TopBar placement.
**Instead of:** Leaving it as another "unexplained unbound literal" like the Desktop root's `itemSpacing:27`/`paddingRight:33` (2026-12-02 entry) — that one was confirmed by the owner as a real viewport-scaling artifact with no fix; this one had a clear reference file showing it was simply wrong.
**Status:** Done on all four frames, verified structurally (each frame's height shrank/grew by exactly 64px) and visually on the two new Product frames.

### 2026-12-03 — Illustration/product detail page added to the Store Figma file (Desktop/Tablet/Mobile)

**Decision:** Built `site/app/shop/[illustration]/page.tsx` (the product detail route) into the [Store Figma file](https://www.figma.com/design/b6QNMDyMBQeYT4ymCfE0ly/Studio-Cataplasma---Store) as three new frames on "Screens 1.01" — "Desktop – 1440 · Product", "Tablet – 768 · Product", "Mobile – 375 · Product" — using `broth-is-the-soul-of-ramen` (`content/products.ts`) as the worked example, same convention as the Home frames. Desktop: cloned the Home frame's "Nav" sidebar as-is (resized to match this page's shorter content height, not a fixed viewport height — mirrors how Home's Nav height tracks its own Main rather than being capped); Tablet/Mobile: cloned the "TopBar" instance. Main content follows the real component tree 1:1 — `Section`/`Container`/`Grid cols={2} gap="2xl"` → an image frame (reused the real "Broth is the soul of ramen" ProductCard's image fill via its `imageHash`, rather than a gray placeholder) and a Details column built from real library assets: `Heading/Project` title, `Body/Regular` blurb, a local `VariantPicker` (fieldset/legend `Body/Strong`, three size pills `Label/Button` with `color/border/accent`+`color/text/link` on the selected A4 vs `color/border/disabled`+`color/text/primary` on A3/A2 — no design-system equivalent exists for this control, confirmed via its own "no cataplasma.net equivalent" code comment), a local `QuantityStepper` (two 40×40 bordered buttons + a centered `Body/Strong` count), a price line (`Heading/Name` + `Caption/Note`), and a real library `Button` instance (`State=Default`, "Add to cart"). All spacing/radii/colors are bound to the library's variables (`spacing/xs,sm,lg,2xl`, `radius/sm`, `color/border/*`, `color/text/*`, `color/bg/surface`, `color/bg/canvas`) except the two literal values the source code itself uses unnamed (`px-3.75`→15px pill padding, matching how Button's own `px-3.75` was already unbound elsewhere in the file).
**Why:** Per `docs/agent/tasks.md`'s open items, product detail (`/shop/[slug]`) was one of the pages not yet mocked up in the Store Figma file (Home/Shop was done 2026-12-02; cart, about, and the legal pages are still outstanding).
**Instead of:** Designing an idealized responsive layout for Tablet/Mobile — `Grid.tsx`'s `cols={2}` emits an unconditional `grid-cols-2` with no breakpoint override, so the real page renders the same fixed two-column split at every width. Reproduced that faithfully (screenshot-verified): on Tablet the price note text clips at the frame edge, and on Mobile the layout is visibly cramped (the "A2" size pill clips off-frame). This matches the established convention from the Home page's mobile 3-column grid bug (`docs/agent/tasks.md`) — track the real code, bugs included, rather than silently fixing it in the mockup only.
**Status:** Done, all three frames screenshot-verified. Not done: a visible "known bug" flag/annotation inside the Figma file itself (none was added for the Home grid bug either, so left consistent); cart, about, and legal pages (still open per tasks.md).

### 2026-12-03 — Home page content and sidebar nav resynced to the owner's updated Store Figma file
**Decision:** The owner updated the "Desktop – 1440 · Home" frame in the [Store Figma file](https://www.figma.com/design/b6QNMDyMBQeYT4ymCfE0ly/Studio-Cataplasma---Store?node-id=2006-993) since the 2026-12-02 session; re-pulled it via `get_design_context`/`download_assets` and synced the code to match. Content: added a third collection, "Big Moon Tiny Moon" (5 products, own narrative copy in `content/home.ts`), added 3 new Eigodojo products (Ami drinks coffee ×2, Bunny on the phone — real new illustrations, downloaded) and dropped the now-absent "Let's densha!" duplicate from Eigodojo, recalculated `aspectRatio` for the 3 Eigodojo cards that kept their image but got a new Figma box size, replaced Eigodojo's placeholder description with its real "educational app" copy, and corrected a one-word wording drift in baka-gaijin-years' body text against Figma's verbatim source. Added a `title` field to `collectionCopy` so each section heading can carry Figma's exact text even where it differs from the nav link label (baka-gaijin-years: heading has a hyphen, nav link doesn't — both kept as Figma actually has them, not reconciled). Sidebar: replaced the placeholder bio (`profile.name`/`title`/`intro` were "Print Shop"/"Lorem ipsum"/lorem ipsum) with the real "Ricardo Costa" bio text from Figma's Bio node; switched `SiteNav.tsx`'s "Prints"/"Contact"/"Legal stuff" groups from plain `<ul>`s to `NavGroup` since Figma now shows their headings (an earlier session's Figma had them hidden); added a new "Contact" group (Email, Mastodon) using the kit's existing `NavGroup`/`NavLink`/`Icon` components (no new component work needed — `NavLink`'s `icon` prop and `Icon`'s `email`/`mastodon` names already existed); removed the standalone "About me" nav link, which Figma's current Bio node no longer has. Per owner's explicit instruction, the "Prints" group renders all of `collectionOrder` (all 3 collections) rather than matching Figma's own nav exactly (Figma's Prints group still only lists 2 of the 3 sections — a gap in the file itself, not fixed there). Contact link hrefs (`mailto:rcosta@cataplasma.net`, `https://mastodon.art/@rcosta0112`) aren't in the Figma file (its buttons carry no real href) — confirmed against cataplasma.net's own live Contact section instead, via the owner's "look at cataplasma.net" instruction. Images: downloaded all referenced Figma assets, byte-diffed against the existing catalog first, and only added genuinely new files (baka-gaijin-years' 4 images and 3 of Eigodojo's 6 were confirmed identical to what was already in `content/media/products/` and left untouched); the real `rcosta-avatar.jpg` already in the repo (356×336) was kept over Figma's own tiny 80×76 export of the same photo, since it's a better source for the 64px nav avatar.
**Why:** Owner asked to update the Home page to match the Figma design and copy over its images — the Figma file itself had moved on from what was last synced (new collection, new Eigodojo art, visible nav headings, real bio copy) since the prior session's catalog/nav work.
**Instead of:** Leaving `Profile`'s title/tagline row as "Lorem ipsum"/rotating placeholder text (no longer accurate — real bio copy exists now) or inventing one to fill the row Figma's current Bio node doesn't have (title/taglines left empty instead, see Status); editing the shared `cataplasma-ui-kit` package (a separate git-dependency repo, out of reach from this repo) to add a "hide title row" prop, which this session didn't do despite the mismatch it causes (see Status).
**Status:** Done, committed and pushed (`6ce232f`). Verified with `tsc --noEmit`, `eslint`, and a throwaway Playwright screenshot script against a dev server already running on port 3000 (same stale-server situation as 2026-12-02; not re-investigated this session). **Known flagged imperfection:** `Profile` (in `cataplasma-ui-kit`) always renders a title/tagline `<p>` regardless of content — with `title: ""` and `taglines: []` this renders as an empty, invisible row rather than being omitted, a minor DOM/spacing imperfection not fixable from this repo. Not done: Eigodojo's "What's new?" card (node `2026:1299`) has a special Figma crop/offset (`h-144% top -37.93%`) on its image fill, not reproduced — kept the project's existing uniform `object-cover` instead, since every other card in the catalog already uses it and the offset reads as a Figma-export artifact rather than deliberate art direction.
**Decision:** Fixed the About section's penguin bio video rendering far larger than intended
(filled the whole content column instead of 256px): `cataplasma-ui-kit`'s `ProjectVideo` hardcodes
`size-full` on its own wrapper `div`, and passing override size classes via its `className` prop
loses the Tailwind cascade battle (source order in the generated CSS, not HTML class order, which
can't be controlled from the call site) — so `size-64` never won. Fixed by wrapping `ProjectVideo`
in a separate fixed `size-64 overflow-hidden rounded-sm` `div` instead of passing those classes
into it directly, matching how cataplasma.net's own `ProjectMedia`'s `Slot` wrapper does it.
Separately, pulled the real illustration images and titles out of the Store Figma file's two
Collection `Grid` instances (`2007:1103`, `2026:1298` — 8 `ProductCard` instances total, confirmed
to be the owner's actual Blender renders via embedded file metadata, not Figma mockup filler) into
`site/content/media/products/`, and replaced the old 4-product lorem-ipsum placeholder catalog
with all 8 real ones (4 per collection). `ProductCard` and the product detail page
(`app/shop/[illustration]/page.tsx`) now render the real image via `next/image`/`object-cover`
instead of a gray placeholder box. Each product's `aspectRatio` is estimated from its Figma card's
box dimensions (card height minus the grid's `captionHeight` estimate), not measured from the
downloaded image, since cards crop with `object-cover` same as Figma's own image fill.
**Why:** Owner caught the video sizing bug by eye and asked for it fixed, and separately asked to
bring over the Figma illustrations rather than keep running the grid on invented placeholder
products.
**Instead of:** Keeping the 4 invented lorem-ipsum products (`coastal-cliffs`, `lisbon-rooftops`,
`harbor-cat`, `morning-espresso`) that had no Figma counterpart and no real images.
**Status:** Done. Pricing/variants are still placeholder (A4/A3/A2 at €25/€35/€48 flat across all 8,
copied from the pre-existing pattern) — no real SKUs/pricing exist yet. Titles and images are real
(one title, "Let's densha!", is reused by two different illustrations across the two collections —
carried over as-is from Figma, not resolved). `tests/layout.spec.ts`'s product-page smoke check
updated to a new slug; `visual.spec.ts`/`a11y.spec.ts` snapshots not regenerated.

### 2026-12-02 — Home page media grid implemented in code; penguin bio animation added to About
**Decision:** Implemented the equal-area skyline-packing grid design (see the entry below) in
`site/`: `lib/skylinePack.ts` (pure packing function, ported from `masonry-demo.html`) plus a
`SkylineGrid` client component and a `CollectionGrid` wrapper (needed because `renderItem`/
`getKey`/`getRatio` are functions, which can't be passed as props from the Home page server
component into a client component — `CollectionGrid` takes only serializable `products` and
builds those callbacks itself), replacing the placeholder `Grid cols={2}` in both Collection
sections. Added an `aspectRatio` field to `Product` to drive it. Separately, copied the "penguin"
bio video (`bio-480.mp4`/`bio.jpg`, two penguin characters at a desk) from cataplasma.net into
`site/public/media/bio/` and `site/content/media/bio/`, with a `content/videos.ts`/`videos.json`
manifest mirroring cataplasma.net's own, and swapped the About section's static avatar image for
`cataplasma-ui-kit`'s existing `ProjectVideo` component (muted autoplay loop, pause/play control,
respects reduced motion — already built for this exact use case, just unused in this repo so far).
**Why:** Owner asked to finally land the grid work that had been blocked/deferred across prior
sessions, and to carry over the penguin animation as part of filling out the About section.
**Instead of:** Leaving the grid as the `Grid cols={2}` placeholder, or reinventing a video-loop
component instead of reusing `cataplasma-ui-kit`'s existing `ProjectVideo`/`VideoSource` types.
**Status:** Done (then refined further the same session — see the entry above for the video sizing
fix and real illustrations). `docs/website/home-media-grid.md` and `tasks.md` updated to drop the
now-resolved "blocked" status.

### 2026-12-02 — Desktop sidebar rebuilt to match Store Figma Nav
**Decision:** Rebuilt `site/components/SiteNav.tsx` (desktop fixed sidebar only — `SiteMobileNav`
left untouched, no Figma mockup exists yet for its side-drawer menu) to structurally match the
Store Figma file's "Desktop – 1440 · Home" Nav frame (`2006:1238`): Profile + a standalone "About
me" link, then Collections and Legal link lists pinned to the top/bottom of the remaining height
via `justify-between`. Both group headings are hidden in Figma, so these render as plain `<ul>`
lists rather than `cataplasma-ui-kit`'s `NavGroup` (which always shows its title, and is an
external git-dependency package not editable from this repo). Dropped the old "Shop" NavGroup
(routes to Shop/About/Cart) entirely — Figma's sidebar has no "Shop" or Cart link, which an earlier
session's decision log entry already confirmed intentional, not a gap. Exported `collectionOrder`
from `content/products.ts` so the sidebar and Home page share one source for collection ordering.
**Why:** Owner asked to update the sidebar to match Figma, overriding the prior session's
intentional decision to keep it as real page routes instead of in-page anchors.
**Instead of:** Keeping the "Shop" NavGroup with `mainLinks` (Shop/About/Cart routes), or editing
`cataplasma-ui-kit`'s `NavGroup` to support a hidden-heading variant.
**Status:** Done. Flagged, not resolved: desktop now has no cart entry point anywhere above
1280px (mobile's `SiteMobileNav` still has one) — owner's call whether that's acceptable for v1.
Collections/About links are plain route/anchor links (`/#the-baka-gaijin-years`, `/about`), not
Figma's SCROLL_TO prototype reactions — ties into the existing open cross-page scroll-to question.

### 2026-12-02 — Home page rebuilt in code to match Figma Collections layout
**Decision:** Implemented the Home page (`site/app/page.tsx`) to match the Store Figma file's
current "Desktop – 1440 · Home" frame: two Collection sections (title, product grid, two-column
description) plus an About section, replacing the old single-grid + type-filter layout. Added a
`collection` field to the product content model (`site/content/products.ts`: `CollectionSlug`,
`collectionLabels`, `getCollectionProducts()`), a local `ProductCard` component
(`site/components/ProductCard.tsx`), and `site/content/home.ts` holding the per-collection and
About copy, carried over verbatim from Figma (owner's own draft narrative text). The product grid
uses a plain `Grid cols={2}` rather than the equal-area skyline-packing design from the entry
below, by explicit owner instruction, since that grid work is still in progress in a separate
session.
**Why:** Owner asked to rebuild the Home page from Figma now, explicitly deferring the final grid
visual treatment and skipping (for this task) the duplicated-description-copy question and the
nav-architecture/cross-page scroll-to follow-ups flagged in the prior Figma session.
**Instead of:** Waiting for the skyline-packing grid work to land first, as the previous
`tasks.md` entry assumed — owner chose to decouple the Collections content/layout work in code
from the final grid's visual treatment.
**Status:** Done, committed (`6a837df`). Flagged, not resolved: `/shop?type=` now redirects into a
page with no filter UI or filtering logic (Home matches Figma's hidden filter nav), so the
query param does nothing — dead functionality, not removed. Catalog only has 2 products per
collection (existing 4 placeholder products split 2/2), so the grid is thin. `SiteNav`/
`SiteMobileNav` were left untouched (still "Shop" as a routed NavGroup, not "Collections" with
scroll anchors) — intentional per `SiteNav.tsx`'s existing multi-page-routes decision, not
addressed this session. The mobile 3-column grid bug (`tasks.md`) looks incidentally fixed by the
new flat 2-column grid (no responsive override) but wasn't the target and is unverified beyond a
visual screenshot check at 390px.

### 2026-12-02 — Home page media grid: equal-area skyline packing
**Decision:** Settled on a layout approach for the Home page's illustration grid: each image's
width/height is derived from its own aspect ratio against a shared target area
(`width = sqrt(targetArea × ratio)`, `height = width / ratio`), placed via a skyline algorithm
(lowest-open-slot, not fixed rows/columns) with a shelf-snapping refinement to close avoidable
gaps, responsive target area (% of viewport, re-packed on resize), and a consistent gap margin
between boxes. Full writeup and rejected alternatives in
[home-media-grid.md](../website/home-media-grid.md). Prototyped in `masonry-demo.html` at the
repo root.
**Why:** Owner needs illustrations at wildly different native aspect ratios to render at
similar visual area, stay large (2–3 per row), keep their proportions (minimal cropping only),
and look organic rather than locked to rigid rows/columns — ruled out fixed-column masonry,
justified rows, and bucketed-span CSS Grid in that order while iterating on the prototype (see
the doc for why each was rejected).
**Instead of:** Any of the rejected approaches above, or a static/bucketed sizing scheme that
would snap images into pre-defined size tiers rather than deriving size continuously from each
image's actual ratio.
**Status:** Design decided and working in the prototype. Not yet implemented in `site/` —
holding until the other in-progress session's Home page Figma update lands (see `tasks.md`).

### 2026-12-02 — Collections added to Home page; sidebar scroll-to links, hygiene fixes, and Tablet/Mobile Home rebuilt
**Decision:** In the [Store Figma file](https://www.figma.com/design/b6QNMDyMBQeYT4ymCfE0ly/Studio-Cataplasma---Store): the owner had already restructured Desktop Home's single product grid into two named "Collection" sections ("The baka gaijin years", "Eigodojo", each with its own title/grid/description) plus the existing About/artist-statement block. On top of that: (1) renamed each collection's product-grid frame from "Media" back to "Grid" (the "Media" name collided with the design system's singular Media/Image-Video component family); (2) rebuilt the sidebar's first "Legal" NavGroup instance, which the owner's in-progress edit had left broken — a stray raw "Collections" text standing in for the component's real Heading property, three misplaced duplicate Legal/Terms/Shipping links, and an unrelated stray "Big Moon Tiny Moon" text — into a clean "Collections" NavGroup (real Heading property set) with two proper NavLink instances labeled from each collection's own title; (3) set the Home frame to `VERTICAL` overflow scrolling and wired `ON_CLICK` → `SCROLL_TO` prototype reactions on the "About" nav link and the two new Collections links, targeting the About/Collection section frames directly, matching cataplasma.net's in-page anchor-link behavior. Then rebuilt the stale Tablet (768) and Mobile (375) Home frames — which still showed the old pre-collections "Shop" placeholder content (gray boxes, "Lorem Ipsum", visible filter nav) — to mirror current Desktop: both collections' real product images/titles/prices (reusing the existing "ProductCard (local) / Tablet" and "/ Mobile" components via new instances), the hidden filter nav, and the About section, each adapted to a single stacked column instead of Desktop's two-column description split. While doing this, found and fixed an unrelated bug: the loose "ProductCard (local) / Tablet" and "/ Mobile" main components sat at fixed canvas positions that fell inside the Tablet/Mobile frames once those frames grew taller, causing a visible gray-placeholder overlap; moved both onto the Store file's "Components" page (alongside the existing "ProductCard (local) / Desktop" one) and gave that page a Library-style treatment — gray background, Eyebrow/Title/Description header, labeled Desktop/Tablet/Mobile specimens — matching the Library file's own Components-page format.
**Why:** Owner asked for the collections' sidebar links to behave like cataplasma.net's anchor nav (click → scroll to section, not a page navigation), for the About link to match, and for a hygiene pass (odd names, component reuse, variable bindings) on Home before moving to Tablet/Mobile.
**Instead of:** Leaving the broken Legal/Collections instance as-is, or guessing new copy for it — the fix only touches structure (component properties, duplicate/stray node removal), not any owner-authored text. Collection titles and the duplicated About-style description paragraph were left exactly as the owner's in-progress edit had them, not rewritten.
**Status:** Done. Flagged, not fixed (owner's call, not a hygiene issue): the "Sometimes I write stuff..." + Japan/Pikachu paragraph is duplicated verbatim across both Collection sections and the About section — looks like leftover copy-paste from duplicating the About block rather than collection-specific copy, but it's content, not something to silently rewrite. Also flagged: the cross-page part of "if clicked from another page, go to the Home page and scroll" isn't buildable yet since no other page (About, product detail, legal) exists as its own Figma frame. Not done: the fuller Library-style documentation treatment for other component families on the Store's Components page (only ProductCard got it this session) — see `tasks.md`.

### 2026-12-02 — `agent/` and `notes/` moved under `docs/`
**Decision:** Moved `agent/` (`context.md`, `decision-log.md`, `handover.md`, `tasks.md`) to `docs/agent/`, and `notes/audience-description.md` to `docs/notes/audience-description.md`. Updated every path reference: `docs/conventions.md`, `docs/README.md`, `docs/tech/stack.md`, the `/handover` skill, and internal cross-references within the decision log and handover doc itself.
**Why:** Owner wants one top-level docs folder rather than `agent/`/`notes/` living as separate siblings to `docs/`.
**Instead of:** Leaving `agent/` and `notes/` as top-level folders (the previous layout, documented in the pre-move `conventions.md`).
**Status:** Done, committed and pushed (`92d9129`).

### 2026-12-02 — `site/` folded into the root repo, closing an accidental two-repo split
**Decision:** Removed `site/`'s nested `.git` (an independent repo with its own remote, `rcosta0112/studio-cataplasma-site.git`) and added its current files into the root repo as a fresh snapshot — `site/`'s own commit history was not carried over, per owner's choice. Added a root `.gitignore` mirroring `site/`'s ignore patterns (prefixed `site/...`) so build artifacts stay untracked. Committed (`4e45295`) and pushed (`92d9129`).
**Why:** Owner noticed the project had two separate git repos. Root cause, confirmed from timestamps: the root repo was initialized 2026-12-01 12:59 for docs/planning; `site/` got its own independent `.git` ~5 hours later (18:11) as a side effect of running the Next.js scaffold tool inside the already-initialized root folder — nobody caught that the scaffold had created a second, unmerged repo.
**Instead of:** Preserving `site/`'s git history via a `git subtree` merge (owner chose a fresh snapshot instead, for simplicity); and/or deleting the now-unused GitHub repo `studio-cataplasma-site.git` (owner chose to leave it alone rather than delete it).
**Status:** Done. `rcosta0112/shop.git` is now the only repo for this project; `main` is at `92d9129`. `studio-cataplasma-site.git` still exists on GitHub but is stale/unused — not deleted.

### 2026-12-02 — Root frame's two unbound spacing values explained as viewport-scaling artifacts, not token gaps
**Decision:** Removed the two red flag-box rectangles drawn on the canvas in the prior entry over the "Desktop – 1440 · Home" frame's `itemSpacing: 27` and `paddingRight: 33`.
**Why:** Owner clarified these dimensions are caused by viewport scaling, not a missed token binding — so there's nothing to reconcile against the spacing scale.
**Instead of:** Leaving the flag boxes in place or picking a nearest-token rounding, both of which assumed a real token gap that doesn't exist.
**Status:** Done. No further action on these two values.

### 2026-12-02 — Store positioned as illustration portfolio; Home page Figma-hygiene audit and fixes
**Decision:** Confirmed the store's direction: Studio Cataplasma's shop is framed as the owner's illustration portfolio where visitors buy prints (bio section, personal narrative copy, illustration pieces shown as products with "from €X" pricing) — not a conventional e-commerce homepage. Separately, audited the owner-updated "Desktop – 1440 · Home" frame in the [Store Figma file](https://www.figma.com/design/b6QNMDyMBQeYT4ymCfE0ly/Studio-Cataplasma---Store) against the standing Figma design-system rules (semantic naming, no gratuitous fills, minimal nesting, React/Tailwind-mappable structure, every value a token) and fixed what the Plugin API could fix directly: renamed layers carrying stale portfolio-project names whose text content was already correct (`Dione 2025`/`Interactive Scenes`/`Moog Construction` instances → `Nav link – About`/`Legal stuff`/`Terms & conditions`/`Shipping & returns`/`Privacy policy`; `Work` group → `Legal`; `bio` → `Artist statement`; `image 1` → `Portrait photo`); removed three unbound literal white fills stacked redundantly on an already-white background (`Stack`, `Filter nav`, `Grid`); flattened three single-child pass-through wrapper frames (`Nav › Links › Legal`, `Media › ProjectMedia–Portrait › photo` — replacing a hardcoded 334px left-padding hack with proper auto-layout centering, and `Details › Meta › "Made using" › text` → `Details › Note › text`); bound two values that had exact token matches but weren't bound (`Main`'s left/right padding → `spacing/2xl`, `Description`'s bottom padding → `spacing/lg`). Per owner's follow-up: deleted the abandoned hidden draft CTA (`Actions` frame with hidden `Button`+`Note`); drew two red overlay rectangles directly on the canvas flagging the root frame's `itemSpacing` (27px) and `paddingRight` (33px), both unbound literals with no close match in the spacing scale (xs 8/sm 12/md 16/lg 20/xl 24/2xl 40/3xl 60) — left unresolved since rounding either would shift the frame's exact 1440px width math; confirmed the sidebar's missing "Shop" nav link/group (only "About me" + Legal are present) is intentional, not a gap.
**Why:** Owner corrected an initial misreading of the updated Home page as leftover/mistaken portfolio content — it's the intended positioning. Separately, owner's original brief for all Figma work (not yet followed in the prior session) requires every mockup to be reviewed-clean for an external UX designer and to both follow and extend the shared design system, not ship as a one-off.
**Instead of:** Treating the content direction as something to flag or second-guess (it isn't — it's a deliberate choice); and, for the hygiene pass, silently rounding the two unmatched spacing values to the nearest token rather than surfacing them, which would have quietly altered the frame's exact pixel width.
**Status:** Home page hygiene fixes done and visually verified (screenshot is pixel-identical pre/post-fix, confirming no visual regression). The two red flag boxes are real canvas objects positioned correctly (verified via node metadata) but won't appear in a node-scoped `get_screenshot` of the Home frame, since that API only renders a node's own subtree, not overlapping page-level siblings — they render normally in Figma itself. Not started: Tablet/Mobile views for this Home page (next task), and the same hygiene audit for any other page once built.

### 2026-12-02 — Store Figma file started: Home/Shop page mocked up at Desktop/Tablet/Mobile from the library
**Decision:** Owner provided an existing duplicate of the portfolio file, renamed [Studio Cataplasma — Store](https://www.figma.com/design/b6QNMDyMBQeYT4ymCfE0ly/Studio-Cataplasma---Store) (instances already relinked to the published library from the prior session's work). On its one page, built the site's actual Home/Shop page (`site/app/page.tsx`) as three new frames — "Desktop – 1440 · Home" (sidebar nav), "Tablet – 768 · Home" and "Mobile – 375 · Home" (top-bar nav) — using real content read from `content/site.ts`/`content/products.ts` and real Tailwind token values from `cataplasma-ui-kit`'s `tokens.css` (mapped to the matching library text styles/variables: `text-heading-project`→`Heading/Project`, `text-body-strong`→`Body/Strong`, `text-caption`→`Caption/Note`, `text-label`→`Label/Button`). For the sidebar Nav, detached only the top-level Nav instance (nested Profile/NavGroup/NavLink stayed real library instances) to restructure its groups (portfolio's "Work"/"Contact" → store's "Shop"/"Legal", content from `mainLinks`/`legalLinks`) since the Plugin API blocks adding children inside a live instance's slot. For Tablet/Mobile, dropped the portfolio-only "Intro" band and "Scroll to top" button (store has neither — identity shows in the always-on top bar per `SiteMobileNav.tsx`'s own comment, not revealed on scroll) and swapped in the library's "Scrolled" TopBar state to be the permanent bar. Built a local "ProductCard" component per breakpoint (image placeholder + title + price) since the design system had no existing product-card equivalent. The product grid intentionally mirrors the site's current `grid-cols-3` (no responsive override in `Grid.tsx`), reproducing the known mobile 3-column bug (`docs/agent/tasks.md`) rather than the intended fix. Deleted all 8 leftover portfolio-only frames (original Desktop/Tablet/Mobile base frames, Lightbox, both Scrolled frames, both Menu-open frames) once their Home replacements existed, per owner's explicit "remove the rest."
**Why:** Continues the owner's 3-step Figma plan's step 3 (library extraction → portfolio relink → store file), started in the prior session. Owner chose "capture live site, then rebuild with library components" for fidelity, but this session's Figma MCP had no `generate_figma_design` capture tool available — handled by reading the live dev server's rendered HTML/CSS classes and the source components directly instead; acceptable here since the page has no real content images (just placeholder divs), so no fidelity was lost by skipping a raster capture.
**Instead of:** Building a generic/invented Shop page layout — instead ported the actual current code (real link labels, real product copy/prices, real breakpoint behavior including its known bug) so the Figma file tracks what `site/` actually renders right now, not an idealized version.
**Status:** Home/Shop page done and visually verified (screenshots at all 3 breakpoints) for Desktop/Tablet/Mobile. Owner asked to pause here for review before continuing. Not started: product detail (`/shop/[slug]`), cart, about, and the four legal pages; the Mobile/Tablet "Menu open" (side-drawer) state was deliberately deferred, not rebuilt, when the old one was deleted.

### 2026-12-02 — Standalone Figma library file extracted; portfolio relinked to consume it
**Decision:** Created a separate Figma file, [Studio Cataplasma — Library](https://www.figma.com/design/aNwRHSpbTSD3p49UJMc6C8/Studio-Cataplasma---Library) (duplicated from the portfolio file, then stripped to only its "Components" page — 61 components/component sets, 9 text styles, 3 variable collections/42 variables — and published as a team library). Then, in the [Studio Cataplasma — Portfolio](https://www.figma.com/design/tgoAVl6bJn6iilh2K0V1xH/Studio-Cataplasma---Portfolio) file: deleted the superseded "Mockups 1.01" page (owner confirmed "Mockups 1.02" is current); on "Mockups 1.02", imported each library component/variant by its published key and swapped all 94 top-level instances to use the library versions (`instance.swapComponent`, via the Plugin API — nested/overridden instances are regenerated automatically from the new main component's own structure, so only top-level instances needed swapping); relinked 383 text nodes and 830 variable bindings (345 scalar + 485 paint) from local styles/variables to the matching published library ones; verified zero remaining references to local styles/variables; then deleted the now-orphaned local component definitions, text styles, and variable collections (the portfolio's local "Components" page, now empty, was removed).
**Why:** Owner wants one shared component/variable source for both the portfolio Figma file and a planned store Figma file (to be duplicated from the updated portfolio next), rather than maintaining duplicate component definitions across files by hand.
**Instead of:** Keeping the portfolio file as its own self-contained source (previous state) and copy-pasting components into a future store file, which would immediately desync.
**Status:** Done for the portfolio file. Verified visually (screenshots of both Mockups 1.02 as a whole and the Tablet · Nav B frame at higher detail) — nav, text, images, and project cards all render correctly; one apparent regression (project-card content areas rendering white instead of dark) was investigated and found to be correct per the library's own design tokens (`color/bg/surface` aliases to the `white` primitive by design — cards are meant to be light against the dark nav/canvas), not a defect introduced by the relink. Next: duplicate the updated portfolio file as the base for the store Figma pages (owner's step 3, not started). Note: this Figma library is separate from `cataplasma-ui-kit` (the code-side design-system library) — see `docs/tech/stack.md`'s design-system-reuse section, unchanged by this session: code still wins over Figma until the "push built pages into Figma, then switch to Figma-as-source-of-truth" plan happens.

### 2026-12-02 — Shared `TextPage` template for secondary pages, fixing main-column width inconsistency
**Decision:** Added `components/TextPage.tsx`: title over a two-column layout (smaller meta/info column + bigger body column), mirroring `cataplasma-ui-kit`'s `ProjectCard` split (`1.4fr/2.5fr` grid, 59ch body measure). Switched `/about`, `/privacy`, `/terms`, `/shipping-returns`, and `/legal-notice` to it, replacing each page's own `Container measure="measure"` + `Stack` markup.
**Why:** Owner asked to fix the secondary-page template: those pages used `Container`'s narrow, centered `measure="measure"` variant (59ch, `mx-auto`) instead of the default content-width `Container` the shop/home pages use, so their main column didn't line up with the rest of the site. Owner also asked for an About-section-style two-column layout (title over a smaller info column + bigger text column), matching cataplasma.net's pattern.
**Instead of:** Each page keeping its own one-off `Section`/`Container`/`Stack` markup (previous state) — would have left the same width mismatch and duplicated the two-column structure five times.
**Status:** Done, committed (`site/` `b02ee7a`). All meta/body content is lorem ipsum placeholder, per owner's explicit "do not write copy" instruction — except `/legal-notice`'s meta column, which reuses its existing real business-registration fields (Trading name, NIF, address, contact email, registry number — all still `[pending]`), since those are structured data, not prose copy. Verified with `tsc`, `pnpm lint`, `pnpm build` (all clean), and a throwaway Playwright screenshot script (no browser tool was available in this session).

### 2026-12-02 — Restore horizontal padding on `<main>` after footer removal
**Decision:** Added `px-lg md:px-2xl lg:px-3xl` to `<main>` in `app/layout.tsx`.
**Why:** Owner re-reported the layout as "still broken" after the footer removal (see entry below), specifically: at 1280px the main column sat flush against the sidebar with no gap. Real-Chrome inspection (escalated per the testing policy below, since `layout.spec.ts` didn't catch it) found a defect distinct from the previously-diagnosed footer/sidebar color-blend illusion: `cataplasma-ui-kit`'s `Container`/`Section` primitives supply only `max-width` and vertical padding, never horizontal padding, so shop content sat flush against both the sidebar and the browser edge at every width — not a 1280px-specific bug at all, just most visible there.
**Instead of:** Adding horizontal padding inside `Container`/`Section` themselves — would hardcode an app-specific assumption ("there's a 420px sidebar to clear") into shared library primitives that don't know about this consuming app's layout.
**Status:** Done, committed and pushed (`site/` `33b3ed3`).

### 2026-12-02 — Stale port-3100 dev server was serving pre-rebuild markup to Playwright
**Decision:** Flagged, not yet fixed. `playwright.config.ts`'s `webServer.reuseExistingServer: !CI` reused an already-running dev server on port 3100 that pre-dated the SiteNav/SiteFooter rebuild, so local Playwright runs this session were silently validating an entirely different, outdated layout (old top-bar header, no sidebar at all) instead of current code.
**Why:** Found while investigating why `layout.spec.ts` didn't catch the padding bug above. Diffing the `<header>` markup served on port 3100 vs. the live port-3000 dev server confirmed 3100 was running code from before the nav rebuild, not just a scrollbar-width difference (which was the prior session's assumption — see the testing-escalation entry below).
**Instead of:** N/A — newly found gap, not a replaced approach.
**Status:** Open. Needs a decision: kill the stale process before each local test run (manual discipline, current workaround noted in `docs/agent/tasks.md`), or change `reuseExistingServer` behavior so a stale server can't mask code changes (e.g. `reuseExistingServer: false` locally, at a dev-speed cost).

### 2026-12-02 — Testing escalation policy: fast tool first, real Chrome only once reproduction stalls
**Decision:** Playwright's `desktop` project stays on bundled Chromium (the fast default, no extra install, matches most future CI). Real installed Chrome (`channel: "chrome"`) is documented as an on-demand escalation tool for when a visually-reported bug won't reproduce after a couple of tries with the normal toolchain — not a standing config change. Added to `project-scaffolding.md` §2.4 as a general rule (applies to every project, not just this one): try the fast/simple tool first, escalate to replicating the exact reporting environment only once that stalls, and flag an escalation to the owner before reaching for a new tool rather than silently swapping.
**Why:** A reported sidebar/main-column layout bug looked non-reproducible under headless bundled Chromium (every pixel 1270–1290 checked, both fresh-load and live-resize, against both this site and the cataplasma.net reference — all identical). Switching to real Chrome reproduced the owner's exact measured number (845px vs bundled Chromium's 860px): bundled Chromium's overlay scrollbars reserve zero layout width, real Chrome's classic scrollbar reserves ~15px. First attempt at fixing this over-corrected into making `channel: "chrome"` the new permanent default everywhere, which the owner then corrected — real Chrome should be a ready escalation tool, not a blanket replacement for the fast default.
**Instead of:** Either staying on bundled-Chromium-only (would have kept missing this class of bug) or permanently switching the whole suite to real Chrome (slower, needs `npx playwright install chrome` everywhere including future CI, for a case that's rare).
**Status:** Final. `site/playwright.config.ts` unchanged (bundled Chromium). `docs/tech/stack.md` and `project-scaffolding.md` both describe the escalation policy.

### 2026-12-02 — Remove the site footer entirely (not just fix its visual overlap illusion)
**Decision:** Delete `components/SiteFooter.tsx` and stop rendering it in `app/layout.tsx`. It previously held the Portuguese legal-notice content (RAL/ADR dispute-resolution disclosure, Livro de Reclamações Eletrónico line, copyright).
**Why:** Owner reported the sidebar appearing to sit "over" the main column. Investigation (see Testing escalation entry above) found no actual layout overlap in the DOM at any width — the footer and the fixed sidebar both used the identical `bg-nav` dark color with no border between them, so where they met at the bottom of the page read as one continuous shape with no visible seam, creating the illusion. A border-based fix was tried first; owner then asked to remove the footer outright instead.
**Instead of:** Adding a visible border/divider between the footer and sidebar (tried first, screenshotted, worked — but superseded by the explicit removal request).
**Status:** Done. **Open compliance gap, flagged but not resolved:** the removed footer was the only place on the site carrying the RAL/ADR dispute-resolution disclosure and the Livro de Reclamações Eletrónico line — both documented as required in `docs/legal/portugal-specific.md` and `docs/legal/consumer-protection.md`. Nothing currently replaces that content anywhere on the site (not even the `/legal-notice` page). Needs an owner decision on where this content should live now.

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
