"""Generate /public/og-image.jpg for social sharing (1200x630)."""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og-image.jpg"
PORTRAIT = ROOT / "public" / "jerry-portrait.jpg"

W, H = 1200, 630
BG = (15, 15, 15)
INK = (242, 237, 228)
MUTED = (138, 138, 138)
ACCENT = (200, 255, 61)

# Build canvas
canvas = Image.new("RGB", (W, H), BG)
draw = ImageDraw.Draw(canvas)

# Try to load a heavy font; fall back to default if not found
def font(size: int):
    candidates = [
        r"C:\Windows\Fonts\segoeuib.ttf",
        r"C:\Windows\Fonts\arialbd.ttf",
        r"C:\Windows\Fonts\Inter-Black.ttf",
    ]
    for c in candidates:
        if Path(c).exists():
            return ImageFont.truetype(c, size=size)
    return ImageFont.load_default()

f_title = font(140)
f_sub = font(34)
f_label = font(22)

# Portrait on the right (square circle-cropped)
if PORTRAIT.exists():
    src = Image.open(PORTRAIT).convert("RGB")
    # Center-crop to square
    s = min(src.size)
    left = (src.size[0] - s) // 2
    top = (src.size[1] - s) // 2
    sq = src.crop((left, top, left + s, top + s)).resize((420, 420), Image.LANCZOS)
    # Desaturate (grayscale conversion blended back)
    gray = sq.convert("L").convert("RGB")
    # Apply circular mask
    mask = Image.new("L", (420, 420), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, 420, 420), fill=255)
    canvas.paste(gray, (W - 420 - 80, (H - 420) // 2), mask)

# Accent dot
draw.ellipse((80, 90, 110, 120), fill=ACCENT)
# Label
draw.text((130, 88), "JERRY THE EDITOR", font=f_label, fill=MUTED)

# Big title — split lines
draw.text((78, 170), "Hi, I'm", font=f_title, fill=INK)
draw.text((78, 320), "Jerry.", font=f_title, fill=INK)

# Subtitle
draw.text((80, 510), "Conforming & VFX Editor  ·  AI Pipeline", font=f_sub, fill=MUTED)

canvas.save(OUT, format="JPEG", quality=92, optimize=True)
print(f"Saved {OUT.name}  {W}x{H}")
