"""Resize and convert PNG logos to WebP."""
from PIL import Image
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LOGOS = ROOT / "public" / "logos"

PNG_LOGOS = ["after-effects.png", "audition.png", "openai.png", "photoshop.png"]
MAX = 128

for fname in PNG_LOGOS:
    src = LOGOS / fname
    if not src.exists():
        print(f"skip {fname}")
        continue
    before = src.stat().st_size
    with Image.open(src) as im:
        # keep alpha if any
        if im.mode != "RGBA":
            im = im.convert("RGBA")
        w, h = im.size
        scale = min(1.0, MAX / max(w, h))
        if scale < 1.0:
            im = im.resize((int(w * scale), int(h * scale)), Image.LANCZOS)
        dst = LOGOS / (src.stem + ".webp")
        im.save(dst, format="WEBP", quality=90, method=6)
    after = dst.stat().st_size
    src.unlink()
    print(f"{fname:25s} {before/1024:6.1f} KB -> {dst.name:25s} {after/1024:6.1f} KB  ({(1-after/before)*100:+.0f}%)")
