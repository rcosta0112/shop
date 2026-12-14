"""
Utility: convert an EXR to a viewable PNG for a quick visual check of
pipeline output, applying the CURRENT FILE'S scene color management
(View Transform / Look / Exposure) so previews actually reflect what the
artist will see, rather than Blender's default 'Standard' transform.

Run against the actual .blend (not --factory-startup) so scene.view_settings
is the real one, e.g.:
    blender -b file.blend -P exr_to_png.py -- input.exr output.png

Uses Image.save_render(), not Image.save(): save_render always decodes the
source via its own colorspace tag then applies the full scene display
pipeline, so it's correct even if the EXR's embedded colorspace tag is
wrong — save() by comparison can silently skip the view transform depending
on that tag, which previously made a mistagged (but still scene-linear)
assembled EXR look deceptively "fine" while a correctly-tagged one looked
too dark.
"""

import sys
import bpy

argv = sys.argv[sys.argv.index("--") + 1:]
src, dst = argv[0], argv[1]

img = bpy.data.images.load(src)
_ = len(img.pixels)  # force pixel data to load
img.save_render(dst, scene=bpy.context.scene)
print("WROTE", dst)
