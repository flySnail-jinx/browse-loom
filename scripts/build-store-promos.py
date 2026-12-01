#!/usr/bin/env python3
"""Build the two shared store tiles from the logo and current bookmark screenshot."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps


ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "store-assets"
LOGO = ROOT / "brand" / "browseloom-mark.png"
SCREENSHOT = ASSETS / "browseloom-2-bookmarks.jpg"
FONT = Path("/System/Library/Fonts/Supplemental/Arial Bold.ttf")
INK = (18, 34, 72)


def backdrop(size):
    ramp = Image.linear_gradient("L").resize(size)
    return ImageOps.colorize(ramp, (221, 236, 255), (139, 183, 245))


def wordmark(canvas, position, size, anchor):
    font = ImageFont.truetype(str(FONT) if FONT.exists() else "DejaVuSans-Bold.ttf", size)
    ImageDraw.Draw(canvas).text(position, "BrowseLoom", font=font, anchor=anchor, fill=INK)


def paste_screenshot(canvas, screenshot, position, width, radius):
    height = round(screenshot.height * width / screenshot.width)
    shot = screenshot.resize((width, height), Image.Resampling.LANCZOS)
    mask = Image.new("L", shot.size)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, width - 1, height - 1), radius=radius, fill=255)
    canvas.paste(shot, position, mask)


def build_top(logo, screenshot):
    canvas = backdrop((1400, 560))
    mark = ImageOps.contain(logo, (178, 178), Image.Resampling.LANCZOS)
    canvas.paste(mark, ((550 - mark.width) // 2, 140), mark)
    wordmark(canvas, (275, 355), 60, "mm")
    paste_screenshot(canvas, screenshot, (550, 29), 804, 14)
    canvas.save(ASSETS / "promo-top-1400x560.jpg", quality=94, optimize=True)


def build_small(logo, screenshot):
    canvas = backdrop((440, 280))
    mark = ImageOps.contain(logo, (56, 56), Image.Resampling.LANCZOS)
    canvas.paste(mark, (34, 24), mark)
    wordmark(canvas, (108, 52), 40, "lm")
    paste_screenshot(canvas, screenshot, (34, 107), 526, 10)
    canvas.save(ASSETS / "promo-small-440x280.jpg", quality=94, optimize=True)


def main():
    with Image.open(LOGO) as source:
        logo = source.convert("RGBA")
        logo = logo.crop(logo.getchannel("A").getbbox())
    with Image.open(SCREENSHOT) as source:
        screenshot = source.convert("RGB")
    build_top(logo, screenshot)
    build_small(logo, screenshot)
    print("Built the small and marquee store tiles.")


if __name__ == "__main__":
    main()
