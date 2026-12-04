# Handover — 2026-12-04 (session 18)

Read this first in a new session. Decision history: [decision-log.md](decision-log.md). Active work: [tasks.md](tasks.md). Owner profile/house rules: [context.md](context.md).

## Where we are
Owner is rebranding the shop as **Baka Kaiju**, independent of Studio Cataplasma, with a new
Figma file ([iUrwNx193V93fuD0vhkrT7](https://www.figma.com/design/iUrwNx193V93fuD0vhkrT7/Baka-Kaiju),
still being updated in a separate session). This session ported what the new Figma file currently
shows: fonts, colors, logo, the `ProductCard` component, and page copy — not a new component
library yet, per owner's explicit "copy what we can for now, update the design system later."

## Done this session
- Fonts: Poppins/Poppins Italic → IBM Plex Mono (body/price/links) + Pixelify Sans (pixel-style
  headings), via `next/font/google` in `layout.tsx` plus a new local override file
  (`app/baka-kaiju-overrides.css`) layered on `cataplasma-ui-kit`'s tokens.
- Colors: links/icons switched coral → teal (`#72dce7`), same override file.
- Logo: new pixel wordmark SVG (`content/media/common/baka-kaiju-logo.svg`) replaces the sidebar's
  photo avatar + name; `SiteNav`'s Bio block no longer uses the kit's `Profile` (structurally
  couldn't express the new logo-only Bio) — built directly instead.
- `ProductCard` rebuilt to match the new Figma component: 12px solid white border around the
  image, Pixelify Sans title, IBM Plex Mono price.
- Home page (`/`) now runs on the dark canvas end-to-end, matching the new Figma — every other
  route keeps the white surface. Done via a route-aware wrapper (`components/MainSurface.tsx`),
  not by duplicating `layout.tsx`'s chrome per page.
- Bio intro copy and site `<title>`/meta updated to Baka Kaiju's current text; collection
  names/nav/Home copy were already in sync with this Figma file from the 2026-12-03 resync.
- Two decisions checked with the owner before implementing (both affected scope materially):
  dark canvas applies to Home only, not site-wide; Pixelify Sans substitutes for the
  unavailable/unlicensed "PIXY" heading font.
- Verified: `tsc --noEmit` clean, `eslint` clean (pre-existing failures are in untouched legal
  pages), Playwright screenshots of `/`, `/privacy`, `/shop/broth-is-the-soul-of-ramen`, `/cart`.
- Full detail + everything flagged: decision log "Baka Kaiju rebrand: fonts, colors, logo, and
  `ProductCard` ported..." (2026-12-04) and `../website/website.md#baka-kaiju-rebrand-2026-12-04`.

## Not done / explicitly flagged
- **PIXY font license unresolved** — Pixelify Sans is a stand-in everywhere, owner's call, until
  real font files + cleared license show up.
- **`--color-accent-default` (coral) left unconfirmed** — nothing in the new Figma renders it;
  unclear if intentional or an unedited leftover from Cataplasma.
- **Still depends on `cataplasma-ui-kit`** — "completely independent... separate component
  library" (owner's stated goal) isn't true at the code level yet; this session only overrides the
  shared kit's tokens from outside. Building the real independent kit is its own project.
- **Not covered by the current Figma file**: mobile nav/top bar (still old avatar), product detail
  page, cart/checkout, buttons/CTAs — all still inherited Cataplasma coral/white surface. Left
  alone rather than guessed at; needs Figma mockups first.
- **Typography sizes not ported**, only families (Figma's body text is 16px/24 vs. the kit's 14px
  `--text-body` token).
- **Collection/brand name collision**: the shop is "Baka Kaiju"; so is one of its three Home
  collections (renamed 2026-12-03, before the shop rebrand was decided). Owner's call.
- `ProductCard`'s Figma-spec 12px transparent "card padding" ring wasn't reproduced (only the
  white border was) — would add ~24px/card beyond what `SkylineGrid`'s packing math expects.
- Unrelated to this session, still open from before: `cataplasma-ui-kit` PR #1 (NavLink/Link →
  `next/link`) not yet merged/pulled in; stale Playwright visual/a11y snapshots; real
  pricing/variants; see tasks.md for the full standing backlog.

## Next task
No single committed next step from the owner. Immediate candidates: resolve the PIXY font
licensing question, confirm the accent-coral question, or extend this rebrand pass to the pages
the current Figma file doesn't cover yet (mobile nav, product detail, cart) once those get Figma
mockups. Otherwise see tasks.md's standing backlog.

## Resume line
"Read docs/agent/handover.md and docs/agent/tasks.md. Last session (2026-12-04) ported the Baka
Kaiju rebrand's fonts (IBM Plex Mono + Pixelify Sans), colors (teal links), logo, and ProductCard
from the new Baka Kaiju Figma file (iUrwNx193V93fuD0vhkrT7) into the existing cataplasma-ui-kit-
based site, via local CSS overrides rather than forking the kit — per owner's 'copy what we can
for now' instruction. Home page is now dark-canvas end-to-end; every other route still uses the
white surface. Full flag list (PIXY font license, accent-coral question, component-library
independence, pages not yet covered by Figma) is in docs/website/website.md's Baka Kaiju rebrand
section and tasks.md. Next: pick one of those, or check tasks.md's standing backlog."
