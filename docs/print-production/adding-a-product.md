# Adding a new product to the shop

1. **Render the site image.** Ordinary Blender render at web-display resolution (~1600×900px,
   see `site/content/products.ts`) — not the tile pipeline. Also serves as the gamut test file.
2. **Check gamut.** Blender Soft-Proof addon — separate project,
   `C:\Users\31658\Desktop\Blender Soft Proof\` (see its own docs for current usage).
3. **Fix gamut, then re-check.** Gamut Fixer
   (`C:\Users\31658\Resources\Blender\Tools and Scripts\Gamut Fixer\`):
   `blender -b "Fix Gamut.blend" --python apply_fix_gamut.py -- <input_image>`. Re-run step 2 on
   the output to confirm it's actually fixed.
4. **Full-resolution render.** `tools/blender-pipeline/render_tiles.py` — see
   `print-pipeline.md` for known issues (a composite-stage crash at full res was still open as
   of 2026-12-09).
5. **Fix gamut again**, same command as step 3, on the full-res output.
6. **Export per-size print files.** `tools/print-sizing/export_sizes.py <print-master>
   --web-slug <slug> --web-mat-slug <slug>` — generates every size's print export (mat baked in)
   alongside the master, plus the web catalog image and per-size mat previews into
   `site/content/media/products/`.
7. **Add the product to `docs/agent/print-production-files.md`** (slug, full-res print master
   path) — this is what `scripts/upload-print-assets.mjs` reads to find the files from step 6.
8. **Decide sizes/price.** The shop uses 3 fixed sizes — 13×18cm, 32×32cm, 50×70cm (`GLOBAL-FAP-*`
   SKUs, 200gsm Enhanced Matte Art Paper) — per-size pricing comes from
   `docs/ecommerce/price-table.md`. Nothing needs creating on Prodigi's side — SKUs are generic
   paper sizes, not artwork-specific.
9. **Add it to `docs/ecommerce/products.md`** (title, blurb, card image, SKUs) — `content/
   products.ts` is a generated file (`npm run sync:products` in `site/`, also runs automatically
   on `predev`/`prebuild`), don't hand-edit it.
10. **Upload the print assets.** `node site/scripts/upload-print-assets.mjs` (needs
    `BLOB_READ_WRITE_TOKEN` in `site/.env.local`) — uploads every size found for every product
    listed in `print-production-files.md` to Vercel Blob and writes `site/content/
    print-assets.json`. Re-run `sync:products` after. If this step is skipped, `generate-
    products.mjs` prints a loud warning (not a silent fallback) for any size missing a print
    asset, and that size's Prodigi orders get the web-resolution image instead of a print-ready
    one.
