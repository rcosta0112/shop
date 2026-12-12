# Agent notes — print production file locations

Not for human reading (see `context.md`). Per-illustration print-master/export file paths,
keyed to the same slugs as `docs/ecommerce/products.md` — kept out of that doc since it's a
human-facing catalog page, not a working-files index.

## Baka Kaiju

### Broth is the soul of ramen (`broth-is-the-soul-of-ramen`)
- Full-res print master: `resources/Print Files/Baka Kaiju/Ramen/Ramen_print-master.jpg`
  (18000×12000 source render, gamut-corrected — see `docs/print-production/print-pipeline.md`).
- Per-size exports generated from that master with
  `resources/print-sizing/generate_ikea_frame_prints.py`, landing alongside it as
  `Ramen_print-master_<size>.jpg` (a `_landscape` suffix marks a size whose canvas got rotated to
  match the master's orientation — see `docs/print-production/print-pipeline.md`).
