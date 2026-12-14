"""
Tiled headless render pipeline for the A2 FAP master (4,961 x
7,016 px @ 300dpi — see docs/website/print-specs.md for why that's the target res).

Splits the full-resolution render into a grid of smaller tiles so each tile
fits on the GPU, renders tiles independently (crash-safe: already-rendered
tiles are skipped on restart), stitches them back into one pixel-perfect
full-res EXR, then runs a single compositing pass on the assembled image
for effects that need to see beyond a tile's borders (e.g. Glare, which can
bloom/streak across a large fraction of the frame).

Not everything is deferred to that final pass, though: a local filter like
Denoise only looks at a small neighborhood and needs Cycles' real
Denoising Normal/Albedo guide passes (which only exist during an actual
render, not from a stitched image file) to do a good job. So Denoise stays
in the per-tile render (with overlap margin covering its filter radius),
and only node types in GLOBAL_EFFECT_NODE_TYPES below are muted during
tile renders and deferred to the composite stage. See
`inspect_compositor.py` for how to check which category a given file's
nodes fall into before relying on the defaults here.

Requires numpy inside Blender's bundled Python for the stitch stage:
    "<path-to-blender>\\<version>\\python\\bin\\python.exe" -m pip install numpy

------------------------------------------------------------------------
HOW TILES STAY PIXEL-PERFECT
------------------------------------------------------------------------
Each tile is rendered with `use_border` + `use_crop_to_border` against the
SAME camera and the SAME full-resolution `resolution_x/resolution_y`. That
means every tile is an exact crop of the one full-frame camera projection,
not an approximation from a shifted/separate camera — so tiles line up
exactly on integer pixel boundaries with no re-projection error.

The only real seam risk is anything that samples beyond a single pixel
(denoise filter radius, AA/sample filter width, motion blur). To cover
that, each tile is rendered a bit larger than its final slot (`--overlap`,
default 256px) and the overlap is cropped off before stitching, so border
pixels in the final image were never actually at the edge of a render.

------------------------------------------------------------------------
USAGE
------------------------------------------------------------------------
Detect orientation only (no changes):
    blender -b file.blend -P render_tiles.py -- --stage detect

Render + stitch (most common):
    blender -b file.blend -P render_tiles.py -- --stage all --out-dir "C:/renders/job1"

Resume after a crash (already-rendered tiles are skipped automatically):
    blender -b file.blend -P render_tiles.py -- --stage all --out-dir "C:/renders/job1"

Run only the final compositing pass on an already-stitched image:
    blender -b file.blend -P render_tiles.py -- --stage composite --out-dir "C:/renders/job1"

Quick low-res test (10% of full 4961x7016, i.e. ~496x702 — small enough
that it may come out as a single tile, which is fine, same code path):
    blender -b file.blend -P render_tiles.py -- --stage all --out-dir "C:/renders/test" --fraction 0.1

`--fraction` scales the target resolution before the orientation lock and
tile grid are computed, so tile/output filenames and the assembled EXR are
all sized consistently for that test — they just live in whatever
--out-dir you point a test run at, separate from the full-res job.

------------------------------------------------------------------------
FINAL COMPOSITE STAGE: HOW THE REWIRE WORKS
------------------------------------------------------------------------
No manual node setup is required. The composite stage:

1. Creates a compositor Image node named "StitchedInput" if one doesn't
   already exist (left in the graph afterward, disconnected, for reuse).
2. Points it at the assembled EXR from the stitch stage.
3. Finds every link coming out of a Render Layers node's "Image" socket
   and temporarily redirects it to come from StitchedInput instead.
4. Mutes any DENOISE nodes (already applied per-tile, so running it again
   on the stitched image — without the real guide passes — would be
   wrong) and un-mutes GLOBAL_EFFECT_NODE_TYPES nodes (e.g. Glare), which
   were muted during the tile render stage.
5. Renders one still at full resolution, then restores every link and
   mute flag it changed back to how it found them.

This assumes exactly one meaningful use of "Render Layers -> Image" per
view layer. Multiple view layers, or passes other than Image/Denoising
Normal/Denoising Albedo feeding the graph, aren't handled — inspect the
graph first (see inspect_compositor.py) if a file's setup looks unusual.
"""

import argparse
import glob
import math
import os
import sys

import bpy

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

import detect_orientation  # noqa: E402  (needs SCRIPT_DIR on sys.path first)

DEFAULT_TILE_SIZE = 3000
# Denoise now runs per-tile (see module docstring), so overlap has to cover
# its filter radius, not just AA/sample-filter width. 256px is comfortably
# larger than OIDN's effective receptive field at any reasonable tile size.
DEFAULT_OVERLAP = 256
TILE_FILENAME_TMPL = "tile_x{x0:05d}-{x1:05d}_y{y0:05d}-{y1:05d}.exr"
ASSEMBLED_FILENAME = "assembled_master.exr"
FINAL_FILENAME = "final_composited.exr"
STITCHED_INPUT_NODE_NAME = "StitchedInput"

# Compositor node types that read beyond a local pixel neighborhood (bloom/
# streak size, lens distortion, directional blur spanning the frame, etc.)
# and therefore must run once on the full assembled image, not per tile.
GLOBAL_EFFECT_NODE_TYPES = {"GLARE", "SUNBEAMS", "LENSDIST", "DBLUR"}


def get_compositor_node_tree(scene):
    """Return the scene's compositor node tree across the Blender API change

    Blender < 5.0 (and older 5.x prerelease builds): scene.node_tree
    Blender 5.0+: scene.compositing_node_group (a shared CompositorNodeTree)
    """
    node_tree = getattr(scene, "compositing_node_group", None)
    if node_tree is not None:
        return node_tree
    return getattr(scene, "node_tree", None)


def parse_args():
    argv = sys.argv
    argv = argv[argv.index("--") + 1:] if "--" in argv else []

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--stage",
        choices=["detect", "render", "stitch", "composite", "all"],
        default="all",
        help="detect=orientation only, render=tiles only, stitch=assemble only, "
        "composite=final pass only, all=render+stitch (default)",
    )
    parser.add_argument("--out-dir", default="./tile_render_out", help="directory for tiles and output")
    parser.add_argument("--tile-size", type=int, default=DEFAULT_TILE_SIZE, help="core tile size in px")
    parser.add_argument("--overlap", type=int, default=DEFAULT_OVERLAP, help="overlap margin in px per tile edge")
    parser.add_argument(
        "--fraction",
        type=float,
        default=1.0,
        help="scale the 4961x7016 (or 7016x4961) target resolution by this factor "
        "before rendering, e.g. 0.1 for a 10%% quick test",
    )
    args = parser.parse_args(argv)
    if not (0 < args.fraction <= 1.0):
        parser.error("--fraction must be > 0 and <= 1.0")
    return args


def compute_tile_grid(target_w, target_h, tile_size, overlap):
    """Return a list of tile dicts covering (target_w, target_h).

    Coordinates are top-down pixel coords: x0/x1 left/right, y0/y1 top/bottom,
    matching how the final assembled image is addressed. 'render_*' fields
    include the overlap margin (clamped to image bounds); 'core_*' fields are
    the final, non-overlapping slot each tile contributes to the assembly.
    """
    tiles_x = math.ceil(target_w / tile_size)
    tiles_y = math.ceil(target_h / tile_size)

    tiles = []
    for j in range(tiles_y):
        core_y0 = j * tile_size
        core_y1 = min((j + 1) * tile_size, target_h)
        for i in range(tiles_x):
            core_x0 = i * tile_size
            core_x1 = min((i + 1) * tile_size, target_w)

            render_x0 = max(0, core_x0 - overlap)
            render_x1 = min(target_w, core_x1 + overlap)
            render_y0 = max(0, core_y0 - overlap)
            render_y1 = min(target_h, core_y1 + overlap)

            tiles.append(
                {
                    "i": i,
                    "j": j,
                    "core_x0": core_x0,
                    "core_x1": core_x1,
                    "core_y0": core_y0,
                    "core_y1": core_y1,
                    "render_x0": render_x0,
                    "render_x1": render_x1,
                    "render_y0": render_y0,
                    "render_y1": render_y1,
                }
            )
    return tiles


def tile_filename(tile):
    return TILE_FILENAME_TMPL.format(
        x0=tile["render_x0"], x1=tile["render_x1"], y0=tile["render_y0"], y1=tile["render_y1"]
    )


def render_tiles(scene, tiles, out_dir, target_w, target_h):
    os.makedirs(out_dir, exist_ok=True)

    original_use_border = scene.render.use_border
    original_crop = scene.render.use_crop_to_border
    original_compositing = scene.render.use_compositing
    original_filepath = scene.render.filepath
    original_format = scene.render.image_settings.file_format
    original_color_depth = scene.render.image_settings.color_depth

    # Compositor stays ON so local filters (Denoise, using its real
    # Denoising Normal/Albedo guide passes) still apply per-tile. Only
    # global, seam-sensitive effects (Glare etc.) are muted here and
    # deferred to the composite stage on the assembled image.
    scene.render.use_border = True
    scene.render.use_crop_to_border = True
    scene.render.use_compositing = True
    scene.render.image_settings.file_format = "OPEN_EXR"
    scene.render.image_settings.color_depth = "32"

    node_tree = get_compositor_node_tree(scene)
    muted_for_tiles = []
    if node_tree is not None:
        for node in node_tree.nodes:
            if node.type in GLOBAL_EFFECT_NODE_TYPES and not node.mute:
                node.mute = True
                muted_for_tiles.append(node)

    try:
        for tile in tiles:
            out_path = os.path.join(out_dir, tile_filename(tile))
            if os.path.exists(out_path):
                print(f"[render_tiles] skip (already rendered): {os.path.basename(out_path)}")
                continue

            # Blender's border coords are normalized bottom-up (0 = bottom edge),
            # while our tile coords are top-down pixel coords (0 = top edge).
            scene.render.border_min_x = tile["render_x0"] / target_w
            scene.render.border_max_x = tile["render_x1"] / target_w
            scene.render.border_min_y = 1.0 - (tile["render_y1"] / target_h)
            scene.render.border_max_y = 1.0 - (tile["render_y0"] / target_h)

            scene.render.filepath = out_path
            print(
                f"[render_tiles] rendering tile ({tile['i']},{tile['j']}) "
                f"-> {os.path.basename(out_path)}"
            )
            bpy.ops.render.render(write_still=True)
    finally:
        scene.render.use_border = original_use_border
        scene.render.use_crop_to_border = original_crop
        scene.render.use_compositing = original_compositing
        scene.render.filepath = original_filepath
        scene.render.image_settings.file_format = original_format
        scene.render.image_settings.color_depth = original_color_depth
        for node in muted_for_tiles:
            node.mute = False


def stitch_tiles(tiles, out_dir, target_w, target_h):
    try:
        import numpy as np
    except ImportError as exc:
        raise RuntimeError(
            "numpy is required in Blender's bundled Python for stitching. "
            "Install it with: \"<blender>/<version>/python/bin/python.exe\" -m pip install numpy"
        ) from exc

    canvas = np.zeros((target_h, target_w, 4), dtype=np.float32)
    source_colorspace = None

    for tile in tiles:
        tile_path = os.path.join(out_dir, tile_filename(tile))
        if not os.path.exists(tile_path):
            raise FileNotFoundError(
                f"Missing rendered tile: {tile_path}. Run the 'render' stage first "
                f"(or 'all') before stitching."
            )

        img = bpy.data.images.load(tile_path)
        try:
            if source_colorspace is None:
                source_colorspace = img.colorspace_settings.name
            w, h = img.size
            buf = np.empty(w * h * 4, dtype=np.float32)
            img.pixels.foreach_get(buf)
            # Blender image pixel buffers are bottom-up; flip to top-down.
            tile_arr = buf.reshape(h, w, 4)[::-1, :, :]

            # Trim the overlap margin back down to this tile's core slot.
            trim_left = tile["core_x0"] - tile["render_x0"]
            trim_top = tile["core_y0"] - tile["render_y0"]
            core_w = tile["core_x1"] - tile["core_x0"]
            core_h = tile["core_y1"] - tile["core_y0"]
            cropped = tile_arr[trim_top:trim_top + core_h, trim_left:trim_left + core_w, :]

            canvas[tile["core_y0"]:tile["core_y1"], tile["core_x0"]:tile["core_x1"], :] = cropped
        finally:
            bpy.data.images.remove(img)

    assembled_path = os.path.join(out_dir, ASSEMBLED_FILENAME)
    out_img = bpy.data.images.new("assembled_master", width=target_w, height=target_h, float_buffer=True)
    # bpy.data.images.new() defaults colorspace to sRGB regardless of
    # float_buffer, which would mistag this genuinely-scene-linear data and
    # corrupt any later color-managed read of this file (e.g. the composite
    # stage's StitchedInput node). Match whatever the rendered tiles used.
    out_img.colorspace_settings.name = source_colorspace
    # Flip back to Blender's bottom-up buffer order before writing.
    out_img.pixels.foreach_set(canvas[::-1, :, :].ravel())
    out_img.filepath_raw = assembled_path
    out_img.file_format = "OPEN_EXR"
    out_img.save()
    bpy.data.images.remove(out_img)

    print(f"[stitch_tiles] wrote assembled master: {assembled_path}")
    return assembled_path


def _minimize_render_samples(scene):
    """Drop render-engine sample count to the minimum, returning a restore callback.

    Used only in the composite stage, where the engine still renders a full
    3D frame internally even though every link from it is redirected to the
    stitched image — that frame's pixel quality is irrelevant, so there's no
    reason to pay for real sample counts.
    """
    if scene.render.engine == "CYCLES":
        original = scene.cycles.samples
        scene.cycles.samples = 1
        return lambda: setattr(scene.cycles, "samples", original)
    if scene.render.engine in ("BLENDER_EEVEE", "BLENDER_EEVEE_NEXT"):
        original = scene.eevee.taa_render_samples
        scene.eevee.taa_render_samples = 1
        return lambda: setattr(scene.eevee, "taa_render_samples", original)
    print(f"[run_final_composite] unrecognized render.engine={scene.render.engine!r}, leaving samples as-is")
    return lambda: None


def run_final_composite(scene, out_dir, target_w, target_h):
    assembled_path = os.path.join(out_dir, ASSEMBLED_FILENAME)
    if not os.path.exists(assembled_path):
        raise FileNotFoundError(
            f"{assembled_path} not found. Run the 'stitch' stage first."
        )

    node_tree = get_compositor_node_tree(scene)
    if node_tree is None:
        raise RuntimeError("Scene has no compositor node tree (scene.use_nodes is False, or unset).")

    stitched_node = node_tree.nodes.get(STITCHED_INPUT_NODE_NAME)
    if stitched_node is None:
        stitched_node = node_tree.nodes.new("CompositorNodeImage")
        stitched_node.name = STITCHED_INPUT_NODE_NAME
        stitched_node.label = STITCHED_INPUT_NODE_NAME
        print(f"[run_final_composite] created missing '{STITCHED_INPUT_NODE_NAME}' node")
    elif stitched_node.type != "IMAGE":
        raise RuntimeError(
            f"Compositor node '{STITCHED_INPUT_NODE_NAME}' exists but is type "
            f"{stitched_node.type}, not Image. Rename/remove it so this script can "
            f"create its own."
        )

    assembled_img = bpy.data.images.load(assembled_path)
    stitched_node.image = assembled_img

    # Redirect every "Render Layers -> Image" link to come from the stitched
    # image instead, remembering originals so they can be restored after.
    redirected = []  # (to_socket, original_from_socket)
    for link in list(node_tree.links):
        if link.from_node.type == "R_LAYERS" and link.from_socket.name == "Image":
            to_socket, from_socket = link.to_socket, link.from_socket  # grab before remove() invalidates `link`
            node_tree.links.remove(link)
            node_tree.links.new(stitched_node.outputs["Image"], to_socket)
            redirected.append((to_socket, from_socket))

    if not redirected:
        print(
            "[run_final_composite] WARNING: no 'Render Layers -> Image' link found to "
            "redirect. If the graph doesn't already route through StitchedInput, this "
            "composite pass won't use the assembled image."
        )

    # Denoise already ran per-tile with real guide passes; running it again
    # here (without those passes) would be wrong, so mute it. Un-mute the
    # global-effect nodes that were muted during the tile render stage.
    muted_now = []
    unmuted_now = []
    for node in node_tree.nodes:
        if node.type == "DENOISE" and not node.mute:
            node.mute = True
            muted_now.append(node)
        if node.type in GLOBAL_EFFECT_NODE_TYPES and node.mute:
            node.mute = False
            unmuted_now.append(node)

    original_res_x, original_res_y = scene.render.resolution_x, scene.render.resolution_y
    original_percentage = scene.render.resolution_percentage
    original_filepath = scene.render.filepath
    original_format = scene.render.image_settings.file_format
    original_color_depth = scene.render.image_settings.color_depth
    original_compositing = scene.render.use_compositing

    scene.render.resolution_x = target_w
    scene.render.resolution_y = target_h
    scene.render.resolution_percentage = 100
    scene.render.use_compositing = True
    scene.render.image_settings.file_format = "OPEN_EXR"
    # At A2 resolution a 32-bit float RGBA frame buffer is ~0.52GB, comfortably
    # under OpenEXR's ~2GB (2^31) internal buffer-size limit that caused
    # EXCEPTION_ACCESS_VIOLATION in Imf::copyFromFrameBuffer during write at the
    # larger 12,000x18,000px target this pipeline used to target. Kept at
    # half-float anyway for a smaller file and headroom if the target grows again.
    scene.render.image_settings.color_depth = "16"
    final_path = os.path.join(out_dir, FINAL_FILENAME)
    scene.render.filepath = final_path
    restore_samples = _minimize_render_samples(scene)

    # The dummy internal render's own pixels are discarded (only the
    # compositor's redirected StitchedInput link matters), but at full
    # target resolution Cycles still allocates full-size denoising guide
    # buffers (Normal/Albedo) if denoising is left on -- either via
    # use_denoising or the separate denoising_store_passes flag, which keeps
    # the guide passes around even with denoising itself off -- which can
    # exceed available RAM on large print-resolution targets. Disable both
    # per view layer for this dummy render only.
    denoising_restore = []  # (view_layer, attr, original_value)
    for vl in scene.view_layers:
        if not hasattr(vl, "cycles"):
            continue
        for attr in ("use_denoising", "denoising_store_passes"):
            if getattr(vl.cycles, attr, False):
                denoising_restore.append((vl, attr, True))
                setattr(vl.cycles, attr, False)

    try:
        print(f"[run_final_composite] rendering final composite -> {final_path}")
        bpy.ops.render.render(write_still=True)
    finally:
        scene.render.resolution_x = original_res_x
        scene.render.resolution_y = original_res_y
        scene.render.resolution_percentage = original_percentage
        scene.render.filepath = original_filepath
        scene.render.image_settings.file_format = original_format
        scene.render.image_settings.color_depth = original_color_depth
        scene.render.use_compositing = original_compositing
        restore_samples()
        for vl, attr, value in denoising_restore:
            setattr(vl.cycles, attr, value)

        for node in muted_now:
            node.mute = False
        for node in unmuted_now:
            node.mute = True

        for to_socket, original_from_socket in redirected:
            for link in list(node_tree.links):
                if link.from_node == stitched_node and link.to_socket == to_socket:
                    node_tree.links.remove(link)
            node_tree.links.new(original_from_socket, to_socket)

    print(f"[run_final_composite] done: {final_path}")
    return final_path


def main():
    args = parse_args()
    scene = bpy.context.scene

    orientation, (target_w, target_h) = detect_orientation.detect_orientation(scene)

    if args.fraction != 1.0:
        target_w = max(1, round(target_w * args.fraction))
        target_h = max(1, round(target_h * args.fraction))

    print(
        f"[render_tiles] orientation={orientation} target={target_w}x{target_h} "
        f"(fraction={args.fraction})"
    )

    if args.stage == "detect":
        return

    scene.render.resolution_x = target_w
    scene.render.resolution_y = target_h
    scene.render.resolution_percentage = 100

    tiles = compute_tile_grid(target_w, target_h, args.tile_size, args.overlap)
    print(f"[render_tiles] {len(tiles)} tiles ({args.tile_size}px core, {args.overlap}px overlap)")

    if args.stage in ("render", "all"):
        render_tiles(scene, tiles, args.out_dir, target_w, target_h)

    if args.stage in ("stitch", "all"):
        stitch_tiles(tiles, args.out_dir, target_w, target_h)

    if args.stage == "composite":
        run_final_composite(scene, args.out_dir, target_w, target_h)


if __name__ == "__main__":
    main()
