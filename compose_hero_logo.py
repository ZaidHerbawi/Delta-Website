#!/usr/bin/env python3
"""
Composite a logo (JPG with white background) onto a hero PNG.

Requires: pip install pillow numpy

Place in the same folder as the images (or set paths below):
  - ChatGPT_Image_May_11__2026__07_18_15_PM.png
  - logo.jpg

Output: hero_with_logo.png
"""

from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image

# --- paths (same directory as this script by default) ---
HERE = Path(__file__).resolve().parent
HERO_PATH = HERE / "ChatGPT_Image_May_11__2026__07_18_15_PM.png"
LOGO_PATH = HERE / "logo.jpg"
OUT_PATH = HERE / "hero_with_logo.png"

LOGO_TARGET_WIDTH = 220
PADDING = 40

# Luminance above HIGH is fully transparent; below LOW is fully opaque; ramp in between (anti-alias).
LUM_LOW = 228
LUM_HIGH = 248


def luminance(rgb: np.ndarray) -> np.ndarray:
    r = rgb[..., 0].astype(np.float32)
    g = rgb[..., 1].astype(np.float32)
    b = rgb[..., 2].astype(np.float32)
    return 0.299 * r + 0.587 * g + 0.114 * b


def remove_white_background_rgba(rgba: Image.Image) -> Image.Image:
    """Turn near-white / light-gray backdrop pixels transparent; keep logo ink opaque."""
    rgba = rgba.convert("RGBA")
    arr = np.asarray(rgba).copy()
    rgb = arr[..., :3].astype(np.float32)
    lum = luminance(rgb)

    # Alpha from background removal (0 = transparent background)
    t = (LUM_HIGH - lum) / max(LUM_HIGH - LUM_LOW, 1e-6)
    bg_alpha = np.clip(t * 255.0, 0.0, 255.0)

    orig_a = arr[..., 3].astype(np.float32)
    new_a = np.minimum(orig_a, bg_alpha).astype(np.uint8)

    # Premultiply-aware cleanup: zero RGB where fully transparent to avoid halos on composite
    out_rgb = arr[..., :3].copy()
    full_transparent = new_a < 8
    out_rgb[full_transparent] = 0

    out = np.dstack([out_rgb, new_a])
    return Image.fromarray(out, mode="RGBA")


def main() -> None:
    if not HERO_PATH.is_file():
        raise SystemExit(f"Hero image not found: {HERO_PATH}")
    if not LOGO_PATH.is_file():
        raise SystemExit(f"Logo not found: {LOGO_PATH}")

    hero = Image.open(HERO_PATH).convert("RGBA")
    logo = Image.open(LOGO_PATH)

    logo_rgba = remove_white_background_rgba(logo)

    w, h = logo_rgba.size
    if w <= 0 or h <= 0:
        raise SystemExit("Invalid logo size.")

    new_w = LOGO_TARGET_WIDTH
    new_h = max(1, int(round(h * (new_w / w))))
    logo_rgba = logo_rgba.resize((new_w, new_h), Image.Resampling.LANCZOS)

    x = PADDING
    y = PADDING
    if x + new_w > hero.width or y + new_h > hero.height:
        raise SystemExit(
            f"Logo ({new_w}x{new_h}) at padding {PADDING} does not fit hero ({hero.width}x{hero.height})."
        )

    out = hero.copy()
    out.paste(logo_rgba, (x, y), logo_rgba)

    # Lossless PNG; compress_level=0 = largest file, zlib off (often what people mean by "full")
    out.save(
        OUT_PATH,
        format="PNG",
        compress_level=0,
        optimize=False,
    )
    print(f"Saved: {OUT_PATH}")


if __name__ == "__main__":
    main()
