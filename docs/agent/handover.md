# Handover — 2026-12-03 (session 16)

Read this first in a new session. Decision history: [decision-log.md](decision-log.md). Active work: [tasks.md](tasks.md). Owner profile/house rules: [context.md](context.md).

## Where we are
Code session in `site/`. The owner updated the Store Figma file's "Desktop – 1440 · Home" frame
since the 2026-12-02 session (new collection, new Eigodojo art, visible nav group headings, real
bio copy) and asked for the Home page content and images to be resynced to match.

## Done this session
- **New collection: Big Moon Tiny Moon.** Added to `content/products.ts` (5 products) and
  `content/home.ts` (real narrative Description copy), linked from the sidebar's "Prints" group.
- **Eigodojo refresh.** Added 3 new real products (Ami drinks coffee ×2, Bunny on the phone —
  downloaded from Figma), dropped the now-gone "Let's densha!" duplicate, recalculated
  `aspectRatio` for the 3 cards that kept their image but got a new Figma box size, and replaced
  its placeholder Description with the real "educational app" copy.
- **Baka-gaijin-years copy fix.** Corrected one word drift against Figma's verbatim text. Added a
  `title` field to `collectionCopy` so section headings can carry Figma's exact text even where it
  differs from the nav link label (hyphenated heading vs. unhyphenated nav link — both kept as
  Figma actually has them).
- **Sidebar nav rebuilt.** Real "Ricardo Costa" bio (replacing lorem ipsum placeholder);
  `SiteNav.tsx`'s "Prints"/"Contact"/"Legal stuff" groups switched from plain `<ul>`s to the kit's
  `NavGroup` since Figma now shows their headings; new "Contact" group (Email, Mastodon — real
  hrefs confirmed from cataplasma.net's own live site, not in the Figma file); dropped the
  "About me" link entirely (gone from Figma's current Bio node).
- **Images.** Downloaded every referenced Figma asset, byte-diffed against the existing catalog,
  and only added genuinely new files — baka-gaijin-years' 4 images and 3 of Eigodojo's 6 were
  confirmed unchanged and left alone. Kept the existing high-res `rcosta-avatar.jpg` over Figma's
  own tiny 80×76 export of the same photo.
- Full detail in decision log: "Home page content and sidebar nav resynced to the owner's updated
  Store Figma file" (2026-12-03).
- Verified via `tsc --noEmit`, `eslint` (both clean), and a throwaway Playwright screenshot script
  against the dev server already running on port 3000.
- Committed and pushed at the owner's explicit request: `6ce232f`.

## Not done / explicitly flagged
- `cataplasma-ui-kit`'s `Profile` always renders a title/tagline row; with the Figma Bio node
  having none, `title`/`taglines` are left empty, leaving an invisible empty `<p>` in the DOM —
  not fixable from this repo (separate git-dependency package).
- Eigodojo's "What's new?" card has a special Figma image crop/offset not reproduced — kept the
  catalog's uniform `object-cover` instead (see decision log for reasoning).
- Sidebar's "Prints" group links all 3 collections, including Big Moon Tiny Moon, per owner's
  explicit request — even though Figma's own Nav still only links 2. Deliberate deviation, not a
  gap.
- Same stale-dev-server situation noted in the 2026-12-02 handover (port 3000 vs. Playwright's own
  webserver) — not re-investigated this session.
- `tests/visual.spec.ts`/`a11y.spec.ts` snapshots are now further stale against this session's
  catalog/nav changes — still not regenerated.
- `docs/notes/pieces.md` (untracked) — still unexplained/unresolved from a prior session; left
  alone again.

## Next task
No single committed next step. Candidates: regenerate stale Playwright visual/a11y snapshots;
decide the About-vs-baka-gaijin-years duplicated-copy question (see tasks.md); write real
pricing/variants once positioning lands; or add a "show title row" prop to `cataplasma-ui-kit`'s
`Profile` to close the empty-row imperfection flagged above.

## Resume line
"Read docs/agent/handover.md and docs/agent/tasks.md. The Home page content/images and sidebar
nav were resynced to the owner's updated Store Figma file this session (see decision log,
2026-12-03): new Big Moon Tiny Moon collection, refreshed Eigodojo catalog/copy, real bio and
Contact links in the sidebar. Next: check tasks.md for open items — regenerating stale Playwright
snapshots and the About/baka-gaijin-years duplicated-copy question are good places to start if the
owner doesn't have a preference."
