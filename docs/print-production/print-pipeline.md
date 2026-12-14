# Print production pipeline: Blender render → gamut fix

Tools used to turn a Blender scene into a print-ready image file for Prodigi fulfillment.
Both steps are run manually, by request — neither is an automated part of the website
build or order pipeline.

## 1. Tile render script

`tools/blender-pipeline/render_tiles.py` renders a Blender scene in tiles at full print resolution, denoises
each tile, stitches them into one image, and runs the final Glare/bloom composite pass.

Known issues as of 2026-12-09, still open: a crash running the Glare/bloom composite at
full resolution (12,000×18,000px), and a separate yellow-discoloration artifact from AgX +
Glare interaction. See `docs/agent/blender-print-pipeline-findings-2026-12-09.md` for the
full investigation.

## 2. Gamut Fixer (optional, manual, run after the tile render)

Location: `C:\Users\31658\Resources\Blender\Tools and Scripts\Gamut Fixer\` — outside this
repo, not version-controlled here.

Corrects out-of-gamut colors in an already-rendered flat image (PNG/JPG/TIFF/EXR) by
reusing the production Hue/Saturation/Value correction already tuned by hand in the
Blender compositor (reference tree `SoftProofed 1.1`), reapplied through a minimal
standalone compositor tree so it can run against a flat exported image instead of a full
3D scene. The correction is masked by luminance (a color ramp + a "shadow gate" ramp,
combined via max) so it only affects the pixels it needs to.

**When to use:** after the tile render script has produced the full-resolution composited
image, and only when asked for — not a default step.

Files:
- `Fix Gamut.blend` — host file. Holds the reference correction trees (`Softproofed
  1.0`/`1.1`/`1.2`, full production graphs starting from a Render Layers node) and the
  runnable `Fix Gamut` tree that `apply_fix_gamut.py` actually uses.
- `scripts/apply_fix_gamut.py` — applies the current `Fix Gamut` tree to one input image:
  ```
  blender -b "Fix Gamut.blend" --python apply_fix_gamut.py -- <input_image>
  ```
  Writes `<name>_fixgamut.<ext>` next to the input (same format); appends `_v2`, `_v3`,
  etc. rather than overwriting an existing output. Forces `compositor_device = "CPU"` to
  avoid a Blender 5.x GPU-compositor bug that corrupts output above the GPU's max texture
  size on large images.
- `scripts/build_fix_gamut.py` — (re)builds the runnable `Fix Gamut` tree from one of the
  reference trees' current Hue/Sat + ramp values. Re-run this (against `Fix Gamut.blend`)
  any time a reference tree's correction values change, to keep `Fix Gamut` in sync:
  ```
  blender -b --factory-startup "Fix Gamut.blend" --python build_fix_gamut.py -- ["<tree name, default SoftProofed 1.1>"]
  ```
- `scripts/clean_scene.py` — one-off utility used to build `Fix Gamut.blend` itself, by
  stripping all 3D-scene content out of a duplicated production file while keeping its
  compositor node trees and render/color-management settings.

This is a different approach from the earlier `gamut_declamp.py` / `gamut_declamp_minimal.py`
scripts described in §6 of `blender-print-pipeline-findings-2026-12-09.md` (which corrected
pixels directly against the Prodigi ICC profile's gamut boundary, and ran into a hard-edged
seam). Gamut Fixer instead reapplies a hand-tuned compositor correction already proven in
the full production render graph.

## 3. Folder & naming convention (per illustration)

Each illustration gets its own folder inside its collection's folder, under `resources/Print
Files/` (not tracked by git — see `conventions.md`). Collection folders are named after the
collection (e.g. `Baka Kaiju`, matching the collections used in `site/content/products.ts`);
illustration folders are named after the illustration's working title (e.g. `Ramen`):

```
resources/Print Files/<Collection>/<Illustration>/
├── tiles/
│   └── tile_x{XSTART:05d}-{XEND:05d}_y{YSTART:05d}-{YEND:05d}.exr   — render_tiles.py's own naming, unchanged
├── composited/
│   ├── assembled_master.exr            — tiles stitched together, before the Glare/bloom composite pass
│   ├── assembled_master_preview.jpg    — quick full-res JPEG preview of the above
│   ├── composited.exr                  — the chosen compositor-graph (Glare/bloom) pass, full-res
│   ├── composited_preview1920.jpg      — 1920px preview of the above
│   ├── composited_fixgamut.jpg         — Gamut Fixer's output off `composited.exr` (tool's own
│   │                                      `_fixgamut` auto-suffix — left as the tool produces it)
│   └── experiments/                    — abandoned/alternate pipeline branches, kept for reference
│       └── (e.g. earlier small-glare-upscale or gamut-declamp attempts, clearly labeled)
├── <Illustration>_print-master.jpg     — the one file chosen as final: a `composited/*_fixgamut.jpg`
│                                          promoted here manually once approved. This is the file every
│                                          other export is generated from.
└── <Illustration>_print-master_<WxH>cm.jpg  — per-IKEA-size exports, generated from the file above by
                                               `tools/print-sizing/export_sizes.py`
```

`export_sizes.py` can also write the site's catalog image straight from the same master via
`--web-slug <slug>`, landing in the repo at `site/content/media/products/<slug>.jpg`. That's
the one export this script writes under `site/` — every other file this pipeline touches (the
print masters, per-size print exports, tiles, intermediate renders) lives under `resources/`,
which `.gitignore` excludes entirely; the web export is written under `site/` specifically
because it's what `next/image` serves on the site. The pipeline scripts themselves
(`tools/print-sizing/`, `tools/blender-pipeline/`) are version-controlled, unlike the assets
they produce — see `conventions.md`.

Rules:
- `tiles/` and `composited/` hold every intermediate render/compositing output — nothing in
  those two folders is meant to be ordered from Prodigi or linked anywhere else.
- Only **one** file sits loose at the illustration folder's root as the print-ready master
  (`<Illustration>_print-master.jpg`) — promoting a new one replaces it, it isn't versioned in
  place (git/file history isn't tracked here anyway; `composited/` already holds the lineage).
- The per-size exports living alongside it are always regenerated from that one master, never
  hand-edited — rerun `export_sizes.py` against the new master if it changes.
- `composited/experiments/` is for abandoned branches worth keeping as reference (e.g. the
  small-glare-upscale experiment, superseded `gamut_declamp.py`-based corrections) — not a
  dumping ground for every take; delete what isn't worth keeping rather than archive it here.
- The IKEA sizes in `docs/print-production/ikea-frame-sizes.md` are defined portrait-or-square.
  `export_sizes.py` rotates a size's output to match the master's orientation
  when the master is landscape — full composition kept upright, rather than forcing it into
  the nominal portrait pixel dimensions and tilting the artwork sideways to fit. A size whose
  output got swapped this way is suffixed `_landscape` (e.g.
  `Ramen_print-master_50x70cm_landscape.jpg`, 8400×6000 instead of the nominal 6000×8400) —
  that suffix is a flag that the physical frame/mat needs to be hung/assembled rotated 90°
  from the nominal orientation, not a different size.
