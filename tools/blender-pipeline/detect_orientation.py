"""
Run inside headless Blender to detect whether the current scene is set up as
an A2 portrait (ISO A-series, short edge x long edge) or A2 landscape print,
and resolve the master render resolution for the tiled-render pipeline.

The master is rendered at A2 size: 4,961px on the short edge and 7,016px on
the long edge (300dpi A2, see docs/website/print-specs.md). Every other
catalog size is a safe crop of this master, so the pipeline must know which
edge is which before it can set resolution_x / resolution_y and build the
tile grid.

Usage:
    blender -b file.blend -P detect_orientation.py
    blender -b file.blend -P detect_orientation.py -- --apply

With --apply, the detected target resolution is written onto
scene.render.resolution_x/resolution_y (resolution_percentage is left at
100 so the values are the literal pixel dimensions). Without --apply it
only reports what it found and exits non-zero if the scene doesn't match
either orientation.
"""

import sys

import bpy

SHORT_EDGE = 4961
LONG_EDGE = 7016
TARGET_RATIO = LONG_EDGE / SHORT_EDGE  # ~1.4142, i.e. sqrt(2), the ISO A-series ratio
RATIO_TOLERANCE = 0.01  # 1% slack for scenes not yet set to exact pixel dims


def detect_orientation(scene):
    """Return ('portrait' | 'landscape', (target_w, target_h)) or raise ValueError."""
    render = scene.render
    width = render.resolution_x * (render.resolution_percentage / 100.0)
    height = render.resolution_y * (render.resolution_percentage / 100.0)

    if width <= 0 or height <= 0:
        raise ValueError(
            f"Scene '{scene.name}' has a non-positive render resolution "
            f"({width}x{height}); check resolution_x/resolution_y and "
            f"resolution_percentage."
        )

    long_edge, short_edge = max(width, height), min(width, height)
    ratio = long_edge / short_edge

    if abs(ratio - TARGET_RATIO) > RATIO_TOLERANCE:
        raise ValueError(
            f"Scene '{scene.name}' render resolution is {width:.0f}x{height:.0f} "
            f"(ratio {ratio:.4f}), which is not the expected sqrt(2) ({TARGET_RATIO:.4f}) "
            f"used by the A2 master. Not auto-detecting orientation."
        )

    if height >= width:
        return "portrait", (SHORT_EDGE, LONG_EDGE)  # A2 portrait: 4961 wide x 7016 tall
    return "landscape", (LONG_EDGE, SHORT_EDGE)  # A2 landscape: 7016 wide x 4961 tall


def main():
    argv = sys.argv
    apply_changes = "--" in argv and "--apply" in argv[argv.index("--") + 1:]

    scene = bpy.context.scene
    orientation, (target_w, target_h) = detect_orientation(scene)

    print(
        f"[detect_orientation] scene='{scene.name}' "
        f"current={scene.render.resolution_x}x{scene.render.resolution_y} "
        f"-> orientation={orientation} target={target_w}x{target_h}"
    )

    if apply_changes:
        scene.render.resolution_x = target_w
        scene.render.resolution_y = target_h
        scene.render.resolution_percentage = 100
        print(f"[detect_orientation] applied {target_w}x{target_h} to scene '{scene.name}'")

    return orientation, (target_w, target_h)


if __name__ == "__main__":
    try:
        main()
    except ValueError as exc:
        print(f"[detect_orientation] ERROR: {exc}")
        sys.exit(1)
