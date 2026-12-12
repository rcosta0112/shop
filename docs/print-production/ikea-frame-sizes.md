# IKEA frame sizes

Posters on their own are cheap to print; most of a framed poster's cost is the frame. Rather
than sell our own frames, we size prints to fit standard IKEA frames exactly, so a customer can
buy a cheap IKEA frame separately and the poster drops straight in.

IKEA frames in this range come with a passe-partout (mat) insert. The mat has a window cut into
it smaller than the frame — that window is what's actually visible, so our **print only needs
to cover the window, not the whole frame.** We print oversize relative to the mat's recommended
insert so the artwork always extends under the mat's edges with margin to spare, even accounting
for minor misalignment when the customer assembles the frame.

We order the actual prints from Prodigi, whose fine-art paper sizes don't exactly match IKEA's
metric sizes. The table below pairs each IKEA frame with the closest Prodigi size and shows how
that print relates to the frame and the mat's cutout.

## Sizing table

| IKEA frame (outer) | Print to order (Prodigi) | Prodigi SKU | Print size (cm) | Mat cutout — visible area |
|---|---|---|---|---|
| 13 × 18 cm | 5 × 7″ | `GLOBAL-FAP-5X7` | 12.70 × 17.78 cm | not verified (frame likely has no mat) |
| 21 × 30 cm | A4 | `GLOBAL-FAP-A4` | 21.0 × 29.7 cm | 12 × 17 cm |
| 40 × 50 cm | 16 × 20″ | `GLOBAL-FAP-16X20` | 40.64 × 50.80 cm | 29 × 39 cm |
| 50 × 50 cm | 20 × 20″ | `GLOBAL-FAP-20X20` | 50.80 × 50.80 cm | 29 × 29 cm |
| 32 × 32 cm | 12 × 12″ | `GLOBAL-FAP-12X12` | 30.48 × 30.48 cm | 19 × 19 cm |
| 50 × 70 cm | 20 × 28″ | `GLOBAL-FAP-20X28` | 50.80 × 71.12 cm | 39 × 49 cm |

"Print to order" is the Prodigi SKU size we'd actually fulfill against — **all 6 SKUs confirmed
real** via the sandbox Products API, 2026-12-12 (see `docs/website/website.md`), not guessed from
the naming pattern. "Mat cutout" is the visible opening once the IKEA mat is in place.

**Fit notes:**
- **13 × 18 cm:** Runs slightly small for the frame — ~2–3 mm short each side. Fine if there's no
  mat; worth double-checking this frame in person.
- **21 × 30 cm:** Matches the frame almost exactly (3 mm short in height) — comfortably covers the
  mat window.
- **40 × 50 cm:** Oversize vs. the frame by ~6–8 mm — safe margin under the mat.
- **50 × 50 cm:** Oversize vs. the frame by ~8 mm — safe margin under the mat.
- **32 × 32 cm:** Runs ~1.5 cm smaller than the frame itself, but still over 11 cm larger than the
  mat window each side — plenty of margin where it matters.
- **50 × 70 cm:** Oversize vs. the frame by ~8–11 mm — safe margin under the mat.

See `docs/agent/ikea-frame-sizing-calcs.md` for the full per-side margin math behind these notes.

## Pixel sizes @300dpi

Minimum source-image size for a true 300dpi output (px = inches × 300), matching the convention
in `docs/website/print-specs.md`.

| IKEA frame | Print (full artwork export) | Mat cutout (visible area only) |
|---|---|---|
| 13 × 18 cm | 1500 × 2100 | n/a |
| 21 × 30 cm | 2480 × 3508 | 1417 × 2008 |
| 40 × 50 cm | 4800 × 6000 | 3425 × 4604 |
| 50 × 50 cm | 6000 × 6000 | 3425 × 3425 |
| 32 × 32 cm | 3600 × 3600 | 2244 × 2244 |
| 50 × 70 cm | 6000 × 8400 | 4604 × 5787 |

Export artwork at the "Print" column's size. The "Mat cutout" column is only needed if checking
what composition falls inside the visible window once matted.

## Baking in the passe-partout look

The print itself needs a white border around the artwork, sized so the artwork shows through the
mat's cutout and the border fills the rest — the paper is cut to roughly frame size, not the
smaller mat opening (see the sizing table above).

That border can't be one template scaled to every size: both the print's own proportions and the
cutout's position within it change non-uniformly size to size (the fit notes above show this —
e.g. 32 × 32 cm undersizes the frame while 50 × 70 cm oversizes it). So each of the 6 sizes needs
its own composited export — artwork cropped to that size's cutout proportions, then padded to that
size's exact print canvas — not one master image resized across the board.

This matters for Prodigi specifically because of how its order API fits a submitted image to a
SKU's print area. Every order item requires a `sizing` mode, and the default, `fillPrintArea`,
**center-crops the image if its aspect ratio doesn't exactly match the print area** — which would
eat into a hand-positioned border or shift the window off-register (full citation in
`docs/website/website.md`, Prodigi API findings). Practical conclusion: **export each size's
composited image at that size's exact pixel dimensions** (the "Print" column in the pixel-sizes
table above) so its aspect ratio matches the SKU exactly and there's nothing left for
`fillPrintArea` to crop.

**Confirmed 2026-12-12 (sandbox Products API):** each SKU's `productDimensions` equals its
nominal paper size exactly — no separate, smaller print-area figure is exposed, which rules out
one failure mode (Prodigi silently reserving a bleed/safe-margin smaller than the paper itself).

**Not yet confirmed:** whether a same-aspect-ratio image is still crop-safe in practice (vs. only
theoretically, per the docs), and whether submitting as a PDF instead avoids Prodigi's resize step
entirely — Prodigi's docs say PDFs are "processed exactly at the size they are received" (not
resized), which could be a more robust path, but untested against Prodigi's sandbox API. Both
would need an actual sandbox test order with a bordered test image to confirm runtime behavior,
not just product metadata.

## Open questions
- 13 × 18 cm frame: IKEA's own spec for this size's mat/opening wasn't available when this was
  written — confirm whether it ships with a mat at all before relying on the 5×7″ match.
- Whether a pixel-perfect-aspect-ratio PNG/JPEG upload is reliably crop-safe under
  `fillPrintArea`, or whether submitting a PDF at the exact target size is safer — needs a sandbox
  order test before committing the production pipeline to either path.
- None of this is wired into `site/content/products.ts` yet — see the project-wide decision to
  collapse the print catalog to 3 fixed sizes (`docs/agent/decision-log.md`) before adding SKUs
  for these sizes.

## Source
- IKEA frame/mat/opening dimensions: as supplied by the owner, 2026-12-12 (**not independently
  sourced** from ikea.com — verify against the product pages before publishing).
- Prodigi size candidates and figma reference: as supplied by the owner, 2026-12-12. See the
  Figma file: [Baka Kaiju — IKEA frame sizing](https://www.figma.com/design/iUrwNx193V93fuD0vhkrT7/Baka-Kaiju?node-id=144-407).
