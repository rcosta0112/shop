# IKEA frame sizing — calculation backup

Supporting math for `docs/print-production/ikea-frame-sizes.md`. Keep this file for the
per-side margin arithmetic the human-readable doc summarizes in prose; don't duplicate it there.

Conversion used throughout: 1 in = 2.54 cm. Pixel sizes are px = inches × 300 (A4 taken from the
confirmed value in `docs/website/print-specs.md` rather than re-derived from cm, to stay
consistent with that doc).

| IKEA frame (cm) | Mat insert spec (cm) | Mat opening (cm) | Mat opening px @300dpi | Prodigi size | Prodigi size (cm) | Print pixel size @300dpi | Print vs. frame (cm, W×H) | Print vs. mat opening (cm, W×H) |
|---|---|---|---|---|---|---|---|---|
| 13 × 18 | not verified | not verified | n/a | 5×7″ | 12.70 × 17.78 | 1500 × 2100 | −0.30 × −0.22 | n/a |
| 21 × 30 | 13 × 18 | 12 × 17 | 1417 × 2008 | A4 | 21.00 × 29.70 | 2480 × 3508 | 0.00 × −0.30 | +9.00 × +12.70 |
| 40 × 50 | 30 × 40 | 29 × 39 | 3425 × 4604 | 16×20″ | 40.64 × 50.80 | 4800 × 6000 | +0.64 × +0.80 | +11.64 × +11.80 |
| 50 × 50 | 30 × 30 | 29 × 29 | 3425 × 3425 | 20×20″ | 50.80 × 50.80 | 6000 × 6000 | +0.80 × +0.80 | +21.80 × +21.80 |
| 32 × 32 | 20 × 20 | 19 × 19 | 2244 × 2244 | 12×12″ | 30.48 × 30.48 | 3600 × 3600 | −1.52 × −1.52 | +11.48 × +11.48 |
| 50 × 70 | 40 × 50 | 39 × 49 | 4604 × 5787 | 20×28″ | 50.80 × 71.12 | 6000 × 8400 | +0.80 × +1.12 | +11.80 × +22.12 |

Mat opening pixel sizes are px = cm × (300/2.54), rounded to the nearest pixel.

**Reading "Print vs. X":** positive = Prodigi print is larger than that reference (oversize,
good — margin to hide under the mat/frame rebate); negative = Prodigi print is smaller
(undersize, a risk of a visible gap or the mat's window showing a sliver of backing board).

**Flags:**
- 13×18 row: the only row where the print is smaller than the *frame itself*, and there's no
  mat-opening data to check against instead. Lowest-confidence row in the set — verify this
  frame's actual spec before committing to the 5×7″ match.
- 32×32 row: print is ~1.5 cm smaller than the frame on each axis, but still has ~11.5 cm of
  margin over the mat opening on each side — the mat window is what matters for visible fit, so
  this row is fine in practice despite not oversizing the frame itself.
- All other rows oversize the frame by 0–1.1 cm total (so a few mm per side), which is the
  minimum viable margin — tight, but matches the pattern of all four matching Prodigi's nearest
  stock size rather than a custom cut.

**Correspondence note:** the owner supplied the IKEA frame list and the Prodigi size list as two
separate lists, in matching order (same position = matched pair) — not derived by searching for
the closest numeric match. The numbers above confirm that pairing is still the closest available
Prodigi match for each frame, so the order-based pairing and dimension fit agree.
