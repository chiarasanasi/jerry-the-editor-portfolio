"""Generate white-background favicon variants from /jerry_no_bg_clean.webp."""
from PIL import Image, ImageDraw
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "jerry_no_bg_clean.webp"

# (filename, size in px)
TARGETS = [
    ("favicon-32.png", 32),
    ("favicon-64.png", 64),
    ("favicon-192.png", 192),
    ("apple-touch-icon.png", 180),
]

source = Image.open(SRC).convert("RGBA")

def render(size: int) -> Image.Image:
    # White circular canvas with transparent corners
    canvas = Image.new("RGBA", (size, size), (255, 255, 255, 0))
    circle = Image.new("RGBA", (size, size), (255, 255, 255, 255))
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, size, size), fill=255)
    canvas.paste(circle, (0, 0), mask)

    # Paste the logo centered, slightly inset from the circle
    pad = int(size * 0.12)
    inner = size - 2 * pad
    src = source.copy()
    src.thumbnail((inner, inner), Image.LANCZOS)
    off = ((size - src.size[0]) // 2, (size - src.size[1]) // 2)
    canvas.paste(src, off, src)
    return canvas

for name, sz in TARGETS:
    out = ROOT / "public" / name
    render(sz).save(out, format="PNG", optimize=True)
    print(f"{name:25s} {sz}x{sz}  {out.stat().st_size/1024:5.1f} KB")
