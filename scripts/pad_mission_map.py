"""Pad Mission MAP cover to 3:4 aspect with the image's own background color."""
from PIL import Image
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "mission-map.jpg"

img = Image.open(SRC).convert("RGB")
w, h = img.size
print(f"Source: {w}x{h}")

# Sample the background color from the top-left corner (logo never reaches there)
bg = img.getpixel((10, 10))
print(f"Background sampled: {bg}")

target_ratio = 3 / 4  # width / height
# We want the new canvas to be 3:4. Source is landscape, so we need extra height.
src_ratio = w / h
if src_ratio > target_ratio:
    new_w = w
    new_h = int(round(w / target_ratio))
else:
    new_h = h
    new_w = int(round(h * target_ratio))

print(f"Target canvas: {new_w}x{new_h}")
canvas = Image.new("RGB", (new_w, new_h), bg)
offset = ((new_w - w) // 2, (new_h - h) // 2)
canvas.paste(img, offset)

canvas.save(SRC, format="JPEG", quality=92)
print(f"Saved: {SRC.name}  ratio={new_w/new_h:.3f}")
