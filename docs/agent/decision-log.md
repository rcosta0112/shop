# Decision log

Not for human reading — see `docs/` topic pages for current state. One entry per real decision: what changed, why, what it replaced. Newest first. Routine fixes aren't logged here.

---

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
