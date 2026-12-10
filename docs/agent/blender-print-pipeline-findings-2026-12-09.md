# Blender tiled print-render pipeline — debugging findings (2026-12-09)

## Summary for humans

We were chasing a yellow discoloration on the red bird's head that only shows up when
soft-proofing the print in GIMP. Along the way we found and fixed several real bugs in
the render pipeline script (crashes, a memory leak, a color bug that made exports look
washed out). The original yellow-stain problem is **still unsolved** — we traced it to
Blender's AgX color look interacting badly with the bloom/glow effect, but a reliable way
to add that glow to the full-size (12,000×18,000px) image without crashing Blender
doesn't exist yet. The full-size image is safely rendered and denoised and backed up
on disk either way — only the glow effect is blocked.

A second, separate same-day session (§6 below) tried fixing the already-rendered test
image directly in Python/GIMP instead of fixing the render pipeline. It built a script
that corrects out-of-gamut colors against the real Prodigi ICC profile, got the color
shift itself much smaller, but hit a different problem: a sharp, hard-edged seam where
the correction starts. That's queued as the next thing to try, with a fallback to the
Blender route (§3 below) if it doesn't work out. Next session should read §6 first (it's
the most recently active thread), then fall back to §3 if needed.

---

## 1. Original problem (unresolved)

A yellow discoloration appears on a red bird character's head, visible only when
soft-proofing the print in GIMP with the Prodigi ICC profile under Perceptual or Relative
Colorimetric rendering intent (Absolute Colorimetric hides it, but production RIPs don't
use Absolute, so that doesn't make the file print-safe).

**Root cause, as far as traced:** Blender's AgX view transform deliberately desaturates/
hue-shifts bright, saturated highlights as part of its filmic highlight rolloff. This
pushes a specular highlight on the bird's head toward a warm, near-gamut-boundary value
that ICC soft-proofing then renders as a visible yellow stain. Confirmed via controlled
A/B renders:
- AgX (any Look) + denoise + bloom/glow → artifact visible.
- Standard view transform, Look=None, denoise, **no** bloom/glow → clean under soft-proof.
- Standard view transform, Look=None, denoise, **with** bloom/glow composited back in →
  artifact **returns**.

So the artifact isn't purely a view-transform problem — it's specifically tied to the
Glare (bloom + fog glow) compositing step pushing some pixel back toward the gamut
boundary, regardless of which view transform produced the base image. **The fix has to
happen in the Glare/bloom post-processing step** (threshold/clamp/saturation settings,
most likely), not solely by swapping AgX for Standard. This was never reached because of
everything in §3 below.

## 2. Confirmed-working baseline asset

A full 12,000×18,000px (40×60" @ 300dpi) render, tiled, stitched, and denoised, exists and
is known-good:

- `resources/Print Files/full-test-100pct-agx/assembled_master.exr` — 24 tiles rendered
  (AgX Base Contrast, denoised per-tile with real Cycles guide passes, Glare muted/deferred
  per the pipeline's normal design), stitched into one file. ~9-10 hours total render time
  across several resumed background runs.
- `assembled_master_pre_composite_backup.exr` — identical backup made before any
  compositor experiments touched the pipeline, per explicit instruction to preserve it.
- `assembled_master_denoised_18k.jpg` — a plain JPG export of the above, visually
  confirmed correct (normally exposed, no wash-out, matches expected scene).

This asset is safe to build on in a future session regardless of how the Glare/bloom
question resolves.

## 3. The real full-res Glare crash (blocking issue — resume here)

Running the pipeline's `composite` stage (which applies Glare: bloom + fog glow) directly
on the full 18,000×12,000px stitched image crashes Blender, in three different ways
depending on what had already been fixed:

1. **Out-of-memory** — `run_final_composite()`'s internal "dummy" render (its own pixel
   output is discarded; only the compositor's redirected `StitchedInput` link matters)
   still had Cycles denoising guide buffers (`view_layer.cycles.use_denoising` AND the
   separate `denoising_store_passes` flag) switched on, so Cycles allocated full-res
   Normal/Albedo guide buffers (~2.6–3.5GB each) for passes that were never going to be
   used. **Fixed** in `render_tiles.py`: both flags are now disabled for that dummy render
   only, restored afterward.
2. **OpenEXR write crash** (`EXCEPTION_ACCESS_VIOLATION` in `Imf::copyFromFrameBuffer`) —
   a 32-bit float RGBA frame buffer at this resolution is ~3.46GB, over OpenEXR's ~2GB
   internal buffer-size limit. **Fixed** by writing the composite stage's output as
   half-float (16-bit) EXR instead of 32-bit, for this write only.
3. **A third crash, still unresolved** — `EXCEPTION_ACCESS_VIOLATION` inside Blender's own
   multithreaded float→half conversion (a TBB `parallel_for` lambda in `blender.exe`
   itself, not a third-party library). Ruled out as:
   - **Not a threading race** — reproduces identically with Blender forced to a single
     thread (`-t 1` CLI flag).
   - **Not a simple byte-size overflow** — reproduces identically at 14,000×9,333px
     (half-float RGBA ≈1GB, nowhere near the 2GB OpenEXR limit from crash #2).
   - **Not the Glare node itself** — reproduces identically with Glare forced to stay
     muted (i.e., just writing the plain stitched image through the same code path).
   - **Is resolution-dependent** — the earlier 10% test pipeline (long edge ≈1800px) goes
     through this exact same code path successfully. So the real threshold is somewhere
     between ~1800px and ~9,333px on a single dimension; a common suspect is an internal
     ~8192px texture/buffer limit, but this was never confirmed precisely (bisecting it
     — e.g. trying ~8000px vs ~8200px — is the natural next debugging step).

**Status: not fixed.** This is the actual blocker. Everything in §4 was an attempt to route
around it rather than fix it, and that attempt failed (see §4.3).

## 4. Downscale-then-upscale Glare workaround (tried, does not work — abandon this approach)

To avoid the crash in §3, we tried: downscale the full-res master to a safe resolution
(6,000px long edge), run the real Glare pass there, isolate just the glare's *additive
contribution* (`composited − base`), upscale that contribution back to full resolution,
and add it onto the untouched full-res master. Implementation:
`resources/blender-pipeline/_composite_small_glare_upscale.py`.

### 4.1 Colorspace/tag bugs found and fixed along the way

These are real, generally-applicable Blender API findings, confirmed via a minimal
controlled round-trip test (save a known constant value under each tag, reload fresh,
read it back):

- `Image.pixels` (`foreach_get`/`foreach_set`) is **raw buffer access** — it does **not**
  apply any OCIO colorspace transform, regardless of the image's `colorspace_settings.name`.
- `Image.save()` **does** bake in a transform into the file bytes based on the tag
  *at save time*: saving with tag `'sRGB'` applies a real, value-altering darkening
  transform (confirmed numerically — not just a label). Saving with `'Linear Rec.709'` or
  `'Non-Color'` leaves the actual values untouched.
- A fresh `bpy.data.images.load()` of a manually-written (non-Blender-rendered) EXR does
  **not** reliably recover the tag it was saved with — OpenEXR doesn't carry Blender's OCIO
  role as file metadata, so Blender reassigns some default heuristically on load. Empirically:
  saved as `'Linear Rec.709'` → reloads tagged `'sRGB'` (mismatched); saved as `'Non-Color'`
  → reloads tagged `'Linear Rec.709'` (matches, correct). Files Blender's own render engine
  writes (`bpy.ops.render.render(write_still=True)`) don't have this problem — they
  reliably reload as `'Linear Rec.709'`.
- Both `Image.save_render()` and the compositor's `Image` node **do** apply an OCIO decode
  based on whatever tag is *currently* assigned to the loaded image (unlike raw `.pixels`
  access) — so the reload-tag mismatch above is not cosmetic, it visibly corrupts anything
  downstream of it. Symptom seen twice: a low-contrast, "washed out"/foggy-looking export.
- **Fix applied:** any custom-written intermediate EXR that will later be fed back into
  the compositor, or exported via `save_render()`, must be saved with
  `colorspace_settings.name = 'Non-Color'` — not `'Linear Rec.709'`, not left at whatever
  default, and not copied from some other file's reported tag.

This fix is real and worth keeping/reusing if this project writes other custom
intermediate EXRs in the future, independent of the Glare question.

### 4.2 Nearest-neighbor vs. max-pooling downsample

Tried switching the downsample (full-res → 6,000px working copy) from nearest-neighbor to
block-max-pooling, on the theory that nearest-neighbor could skip the sparse, very-bright
"hot" pixels (direct lamp emission) that Glare's brightness Threshold reacts to. **Made no
measurable difference** to the glow's strength — ruled out as the cause.

### 4.3 Conclusion: the workaround doesn't actually work

After all the above fixes, the resulting full-res image has technically-correct exposure
and color — but the bloom/glow effect is barely visible, much weaker than the reference
("what it should look like") sample. Crucially: a **true native render at ~1800px through
the real, unmodified pipeline** (`resources/Print Files/tile-test-10pct-standard-none/
final_composited_preview.png`, from an earlier test this session) **does** show a strong,
correct-looking bloom. So Glare itself and its node settings (Threshold 1.0, Size 0.134,
etc.) are capable of producing the right look — the downscale-the-already-rendered-master
approach specifically fails to reproduce it, for reasons not fully understood (confirmed
NOT the nearest-neighbor-vs-max-pooling question above). **This workaround should be
abandoned.** The only path that's been shown to actually work is a genuine native render/
composite at the resolution Glare is supposed to see — which means solving §3, not
routing around it.

## 5. Practical notes for the next session

- Scratch/one-off scripts from this investigation are in `resources/blender-pipeline/`,
  all prefixed `_` (e.g. `_composite_small_glare_upscale.py`,
  `_debug_colorspace_roundtrip.py`, `_inspect_glare_params.py`). Safe to delete once the
  real fix lands, or keep as reference for the colorspace findings above.
- `resources/Print Files/full-test-100pct-agx/final_composited*.exr/jpg` (various `_v2`/
  `_v3`/`_v4` suffixes) are all **experimental output from the abandoned workaround** —
  not production files. Only `assembled_master.exr` / `assembled_master_pre_composite_backup.exr`
  / `assembled_master_denoised_18k.jpg` in that folder are the trustworthy baseline (§2).
- The permanent fix applied to `resources/blender-pipeline/render_tiles.py` itself
  (`run_final_composite()`: denoising buffers disabled for its dummy render, half-float
  EXR output) is real and should stay — it's correct regardless of how the Glare question
  resolves, since it only affects an internally-discarded render pass.
- Natural next debugging step for §3: bisect the exact resolution threshold (try e.g.
  8,000px vs. 8,200px long edge) to confirm/refute the ~8192px theory, which would point
  at a specific Blender internal limit (GPU texture size, tile size, etc.) rather than a
  vague "somewhere between 1800 and 9333."

## 6. Session 2, same day — post-process ICC correction attempt (separate track, resume here first)

Different approach from §1–5 above: instead of fixing the Blender render/composite
pipeline, this tried correcting the already-rendered 1920px test image
(`resources/Print Files/color correction tests/final_composited_1920.jpg`) directly in
Python, against the real Prodigi ICC profile, as a scriptable post-process. All files
referenced below are in `resources/Print Files/color correction tests/`.

### 6.1 Ground truth established

- Real profile: `C:\Users\31658\Downloads\prodigi-enhanced-matt-art-paper-200gsm-ema.icc`
  ("Prodigi - Enhanced Matt Art Paper, 200gsm (EMA)").
- GIMP 3.2's soft-proof is a two-leg chain with **independent** settings per leg — easy to
  conflate, don't:
  - `Image → Color Management → Soft-proof Profile` / `Soft-Proofing Rendering Intent` /
    `Black Point Compensation` — the actual sRGB→Prodigi simulation leg.
  - `View → ... → Display Rendering Intent` / `Black Point Compensation` — the simulated
    result→monitor leg, separate checkboxes from the above.
  - Confirmed current settings: Soft-proof Profile = the Prodigi ICC above,
    Soft-Proofing Rendering Intent = **Relative Colorimetric**, Image-level BPC =
    **unchecked**; View-level Display Rendering Intent = **Relative Colorimetric**,
    View-level BPC = **checked**.
- GIMP's Perceptual and Relative Colorimetric exports (via `Convert to Color Profile`)
  came out **byte-identical**. Strong sign this specific profile has no real distinct
  Perceptual table — switching rendering intent is unlikely to change anything.
- Reproducing GIMP's exact on-screen soft-proof rendering in Python/lcms2 turned out to
  be unreliable: `ImageCms.buildProofTransform()` (the single combined call) didn't match;
  GIMP's own `Convert to Color Profile` bake didn't show the artifact either (several
  rounds of this, including against a generic stand-in CMYK profile before the real one
  was available). Only manually chaining two separate `ImageCms.buildTransform()` calls
  (sRGB→Prodigi, then Prodigi→sRGB, each with its own intent/BPC matching the two legs
  above) got close enough to reproduce a real, directionally-correct (yellow-shifting)
  artifact in the right location — still not a confident pixel-exact match.
- **Important reframe, from the owner mid-session:** GIMP is just the preview tool being
  used here, not the source of truth. The actual goal is "safe to print at Prodigi" — so
  the ICC profile's own gamut math (lcms2's `GAMUTCHECK` flag: is this pixel inside or
  outside what the profile can reproduce) is the right thing to validate a fix against,
  not pixel-matching GIMP's screen rendering. Chasing the latter was a rabbit hole;
  stopped pursuing it once this was pointed out.

### 6.2 Two correction scripts built

- `gamut_declamp.py` — first version. Iterative, blanket chroma reduction: compute the
  out-of-gamut (OOG) mask via `GAMUTCHECK`, feather it (Gaussian blur), reduce Lab chroma
  by a flat `--strength` fraction weighted by that feathered mask, repeat for
  `--iters` passes. Got face OOG down from ~27% to ~1.4%, but the owner reported the
  result "looks gray" — verified real, not a misperception: mean Lab chroma across the
  face dropped **35 → 23.5**, with a third of the face losing 15+ chroma points. The
  compounding iterations plus a wide feather radius over-desaturated a much bigger area
  than actually needed correcting. **Confirmed a real bug, not an acceptable tradeoff.**
- `gamut_declamp_minimal.py` — rewrite to fix that. Per out-of-gamut pixel, binary-search
  (10 steps) the *minimum* chroma scale factor that brings that specific pixel back inside
  the profile's gamut — no blanket strength, no compounding iterations. Edge-feathering
  bug found and fixed along the way: blurring the correction map naively relaxes it back
  up right at the boundary (since it averages with untouched scale=1.0 neighbors just
  outside the mask), which silently **reintroduces clipping exactly where it mattered**;
  fixed by taking `min(original_scale, blurred_scale)` so blur can only extend the
  correction a little further outward, never relax it. Result: face OOG down to **0.19%**,
  mean chroma only **35 → 28.6** (vs. 35 → 23.5 for the blunt version) — much closer to
  the original render, confirmed visually smooth and vivid in isolated crops.

### 6.3 Remaining problem: the correction itself is a hard clip

Even with the much smaller, much less destructive correction above, the owner's own GIMP
soft-proof of the corrected file still showed a visible artifact — this time not "too much
color shift" but **a sharp, hard-edged seam** across the head, where the correction's
effect starts.

Diagnosed as inherent to **Relative Colorimetric rendering intent itself**: it leaves
in-gamut colors completely unchanged and only projects out-of-gamut colors onto the gamut
boundary — there's no blending between the two groups. Wherever a smooth render gradient
crosses that boundary, there's a discontinuity by construction. Shrinking the out-of-gamut
region (as both scripts above do) moves the seam and makes it smaller, but can't remove
it, because the correction is fundamentally a binary clip (in-gamut untouched / OOG
snapped to the boundary), not a smooth compression.

### 6.4 Next steps (queued, not yet attempted)

1. **Soft-knee compression instead of binary clip.** Build a smooth, continuous chroma
   compression curve that starts gently reducing saturation some distance *before* the
   gamut boundary and ramps up approaching it, so no pixel crosses a hard line — nothing
   is left fully untouched right up until a cliff edge. This is effectively implementing a
   proper Perceptual-style gamut mapping ourselves, since §6.1 found this ICC profile
   doesn't ship a real one.
2. **Safety margin.** The minimal-correction script currently pushes pixels to sit
   *exactly* on the gamut boundary — the most fragile place to be, since small numerical
   differences between this script's Lab math and Prodigi/GIMP's own engine can flip a
   "barely in" pixel back to "barely out." Pull corrected pixels a bit further inside the
   gamut than the bare minimum, combined with (1).
3. **If 1+2 still don't resolve the seam:** fall back to fixing this upstream in Blender
   instead — the original root cause per §1 (Glare/bloom pushing a highlight toward the
   gamut edge during compositing) would mean the source render never approaches the
   boundary this aggressively in the first place, removing the need for post-process
   correction entirely. More correct, but currently blocked on the full-res Glare crash
   (§3) being fixed first.
4. **Not yet done, worth doing in parallel:** ask Prodigi directly whether their actual
   production RIP uses a smarter gamut-mapping algorithm than naive colorimetric clipping.
   The ICC profile they provide for soft-proofing may be a conservative/simplified
   convenience profile, not what their real print pipeline does — GIMP's simulation (and
   this session's correction work) might be solving a harsher problem than actually exists
   at print time.

### 6.5 Files from this session

All in `resources/Print Files/color correction tests/`:
- `gamut_declamp.py` — blunt/iterative version, superseded, kept for reference (produces
  the over-desaturated "gray" result — don't use as-is).
- `gamut_declamp_minimal.py` — current best version (per-pixel minimal correction);
  still has the sharp-edge problem from §6.3, needs the soft-knee rework from §6.4 before
  being trusted as a final fix.
- `lab_highlight_declamp.py` — an earlier, abandoned attempt (thresholded on Lab
  lightness instead of chroma — wrong heuristic, chroma turned out to be the actual
  driver of which pixels clip). Kept for reference only.
- Various crop/diff/simulation PNGs (`crop_*.png`, `*_facecrop.png`, `*_diff*.png`,
  `real_proof_*.png`, `two_leg_proof_sim*.png`, `side_by_side_*.png`, etc.) — scratch
  outputs from this investigation, not production assets. Safe to delete once the
  correction approach is finalized.
- `final_composited_1920_minimal_corrected.png` — the best corrected output so far from
  the current (still-imperfect) approach.
