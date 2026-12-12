# Adding a new product to the shop

1. **Render the site image.** Ordinary Blender render at web-display resolution (~1600×900px,
   see `site/content/products.ts`) — not the tile pipeline. Also serves as the gamut test file.
2. **Check gamut.** Blender Soft-Proof addon — separate project,
   `C:\Users\31658\Desktop\Blender Soft Proof\` (see its own docs for current usage).
3. **Fix gamut, then re-check.** Gamut Fixer
   (`C:\Users\31658\Resources\Blender\Tools and Scripts\Gamut Fixer\`):
   `blender -b "Fix Gamut.blend" --python apply_fix_gamut.py -- <input_image>`. Re-run step 2 on
   the output to confirm it's actually fixed.
4. **Full-resolution render.** `resources/blender-pipeline/render_tiles.py` — see
   `print-pipeline.md` for known issues (a composite-stage crash at full res was still open as
   of 2026-12-09).
5. **Fix gamut again**, same command as step 3, on the full-res output.
6. **Decide sizes/price/paper.** Paper: `GLOBAL-FAP-*` (200gsm Enhanced Matte Art Paper) is the
   only stock used so far. Sizes: A4–A2 are active at launch (`activeSizeLabels` in
   `content/products.ts`); larger sizes exist in the catalog but are disabled. Price: flat €100
   across A4–A2 is the current convention.
7. **Add it to `content/products.ts`.** New entry: slug, title, blurb, collection, the site
   image from step 1, `aspectRatio`, and one variant per size with its Prodigi SKU. Nothing
   needs creating on Prodigi's side — SKUs are generic paper sizes, not artwork-specific.

**Not yet built**: the full-res print file from step 5 isn't wired into orders — the pipeline
still sends the web-res site image as a placeholder, and there's no hosting decided for the
~14MB print masters yet. See `../plan.md` step 6.
