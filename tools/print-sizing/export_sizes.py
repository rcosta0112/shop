"""Generate print and web exports from an illustration's print master.

Print sizes come from docs/print-production/ikea-frame-sizes.md. For sizes with a
passe-partout mat, the source artwork is center-cropped to the mat cutout's aspect ratio,
resized to the cutout's exact pixel size, then centered on a white canvas at the full
Prodigi print size — so the artwork shows through the mat window and the border fills the
rest of the oversized print. The one size with no verified mat spec (13x18cm) is cropped
straight to the full print canvas instead.

Usage:
    python export_sizes.py <source_image> [-o OUTPUT_DIR] [-q QUALITY]
                            [--web-slug SLUG] [--web-quality QUALITY]

Per the folder/naming convention in docs/print-production/print-pipeline.md, <source_image>
should be an illustration's <Illustration>_print-master.jpg. Print exports land loose next to
it as <Illustration>_print-master_<WxH>cm.jpg — e.g. run against
resources/Print Files/Ramen/Ramen_print-master.jpg and outputs land in resources/Print Files/Ramen/.
Print exports never belong in the repo (see docs/conventions.md).

--web-slug additionally writes one downscaled web JPEG to
site/content/media/products/<slug>.jpg — the repo's product catalog image, keyed by product
slug rather than illustration name. next/image generates responsive sizes and AVIF/WebP
variants from that file on demand, so this script only needs to produce one right-sized
source.

--web-mat-slug additionally writes one downscaled web JPEG per SIZES entry to
site/content/media/products/<slug>--<size>.jpg (e.g. <slug>--13x18cm.jpg) — a web-resolution
copy of that size's own passe-partout export (the mat baked in, from build_export() above),
not a crop of the full-bleed master. The product detail page uses these so the on-page preview
for a given size shows the real printed mat border, not a live CSS crop that has no mat.

All pixel sizes below are @300dpi and must stay in sync with the sizing tables in
docs/print-production/ikea-frame-sizes.md and docs/agent/ikea-frame-sizing-calcs.md.
"""

import argparse
from pathlib import Path

from PIL import Image

Image.MAX_IMAGE_PIXELS = None  # trusted local renders, not untrusted input

DPI = 300
BORDER_COLOR = (255, 255, 255)

REPO_ROOT = Path(__file__).resolve().parents[2]
WEB_MEDIA_DIR = REPO_ROOT / "site" / "content" / "media" / "products"
WEB_LONG_EDGE = 2400  # matches the one final web master in the repo so far (the ramen image)
WEB_MAT_LONG_EDGE = 1400  # per-size preview on the detail page — smaller, it's not the hero image

# label -> (print_px (w, h), cutout_px (w, h) or None)
SIZES = {
    "13x18cm": ((1500, 2100), None),
    "21x30cm": ((2480, 3508), (1417, 2008)),
    "40x50cm": ((4800, 6000), (3425, 4604)),
    "50x50cm": ((6000, 6000), (3425, 3425)),
    "32x32cm": ((3600, 3600), (2244, 2244)),
    "50x70cm": ((6000, 8400), (4604, 5787)),
}


def effective_dims(w: int, h: int, src_landscape: bool) -> tuple[int, int]:
    """Swap (w, h) if needed so the pair's orientation matches the source's.

    A square target (w == h) is orientation-neutral and is returned unchanged.
    """
    if w == h:
        return (w, h)
    target_landscape = w >= h
    return (w, h) if target_landscape == src_landscape else (h, w)


def center_crop_to_aspect(im: Image.Image, target_w: int, target_h: int) -> Image.Image:
    """Crop im to the target_w x target_h aspect ratio (centered), then resize to it."""
    crop_ratio = target_w / target_h
    src_w, src_h = im.size
    src_ratio = src_w / src_h

    if src_ratio > crop_ratio:
        # source is relatively wider than the crop ratio -> crop left/right
        c_h = src_h
        c_w = round(c_h * crop_ratio)
    else:
        # source is relatively taller than the crop ratio -> crop top/bottom
        c_w = src_w
        c_h = round(c_w / crop_ratio)

    left = (src_w - c_w) // 2
    top = (src_h - c_h) // 2
    cropped = im.crop((left, top, left + c_w, top + c_h))
    return cropped.resize((target_w, target_h), Image.LANCZOS)


def build_export(im: Image.Image, print_px, cutout_px):
    """Build one size's export, rotated to the source's orientation when they differ.

    The nominal print/cutout pixel sizes are defined portrait-or-square (matching the IKEA
    frame/mat spec). When the source artwork is landscape, both get swapped here so the
    exported file is itself landscape — full composition kept upright, matching the source —
    rather than forcing the file into the frame's nominal portrait pixel dimensions and
    rotating the artwork sideways to fit. Returns (image, swapped: bool) — the caller uses
    `swapped` to flag the file as the landscape variant of that frame/mat size.
    """
    src_landscape = im.width >= im.height
    print_w, print_h = effective_dims(*print_px, src_landscape)
    swapped = (print_w, print_h) != print_px

    if cutout_px is None:
        return center_crop_to_aspect(im, print_w, print_h), swapped

    cutout_w, cutout_h = effective_dims(*cutout_px, src_landscape)
    artwork = center_crop_to_aspect(im, cutout_w, cutout_h)

    canvas = Image.new("RGB", (print_w, print_h), BORDER_COLOR)
    offset = ((print_w - cutout_w) // 2, (print_h - cutout_h) // 2)
    canvas.paste(artwork, offset)
    return canvas, swapped


def build_web_export(im: Image.Image, long_edge: int) -> Image.Image:
    """Downscale im so its longer side is long_edge px, preserving aspect ratio."""
    if im.width >= im.height:
        target_w, target_h = long_edge, round(im.height * (long_edge / im.width))
    else:
        target_h, target_w = long_edge, round(im.width * (long_edge / im.height))
    return im.resize((target_w, target_h), Image.LANCZOS)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Source artwork image (full-res, color-corrected)")
    parser.add_argument("-o", "--output-dir", type=Path, default=None,
                         help="Print output directory (default: same folder as the source)")
    parser.add_argument("-q", "--quality", type=int, default=95, help="Print JPEG quality (default: 95)")
    parser.add_argument("--web-slug", default=None,
                         help="Product slug (matches site/content/products.ts) — if given, also "
                              f"writes a {WEB_LONG_EDGE}px-long-edge web JPEG to "
                              "site/content/media/products/<slug>.jpg")
    parser.add_argument("--web-quality", type=int, default=85, help="Web JPEG quality (default: 85)")
    parser.add_argument("--web-mat-slug", default=None,
                         help="Product slug — if given, also writes one "
                              f"{WEB_MAT_LONG_EDGE}px-long-edge web JPEG per SIZES entry to "
                              "site/content/media/products/<slug>--<size>.jpg, downscaled from "
                              "that size's own passe-partout export (mat included)")
    args = parser.parse_args()

    source = args.source
    output_dir = args.output_dir or source.parent
    output_dir.mkdir(parents=True, exist_ok=True)

    im = Image.open(source).convert("RGB")
    print(f"Source: {source} ({im.width}x{im.height}, ratio {im.width / im.height:.3f})")

    if args.web_mat_slug:
        WEB_MEDIA_DIR.mkdir(parents=True, exist_ok=True)

    for label, (print_px, cutout_px) in SIZES.items():
        export, swapped = build_export(im, print_px, cutout_px)
        suffix = "_landscape" if swapped else ""
        out_path = output_dir / f"{source.stem}_{label}{suffix}.jpg"
        export.save(out_path, quality=args.quality, dpi=(DPI, DPI))
        note = "full bleed, no mat" if cutout_px is None else f"cutout {cutout_px[0]}x{cutout_px[1]}px"
        orientation_note = " [rotated to match source orientation]" if swapped else ""
        print(f"  {label}: {export.width}x{export.height}px ({note}){orientation_note} -> {out_path}")

        if args.web_mat_slug:
            web_mat = build_web_export(export, WEB_MAT_LONG_EDGE)
            web_mat_path = WEB_MEDIA_DIR / f"{args.web_mat_slug}--{label}.jpg"
            web_mat.save(web_mat_path, quality=args.web_quality)
            print(f"    web-mat: {web_mat.width}x{web_mat.height}px -> {web_mat_path}")

    if args.web_slug:
        WEB_MEDIA_DIR.mkdir(parents=True, exist_ok=True)
        web_export = build_web_export(im, WEB_LONG_EDGE)
        web_out_path = WEB_MEDIA_DIR / f"{args.web_slug}.jpg"
        web_export.save(web_out_path, quality=args.web_quality)
        print(f"  web: {web_export.width}x{web_export.height}px -> {web_out_path}")


if __name__ == "__main__":
    main()
