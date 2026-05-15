"""Optimize images in public/: resize large covers and re-encode at sensible quality."""
from PIL import Image
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"

# Project covers + portrait: target max 1200px on longest side, .webp q82
COVER_FILES = [
    ("44-cats.webp", "webp", 82),
    ("blippi-wonders.jpg", "webp", 82),
    ("gormiti-the-new-era.jpg", "webp", 82),
    ("puppy-dog-pals.webp", "webp", 82),
    ("pupstruction.webp", "webp", 82),
    ("mission-map.jpg", "webp", 82),
    # superkitties is .avif (best compression already) — skip
]

MAX_DIM = 1200

before_total = 0
after_total = 0

for fname, fmt, q in COVER_FILES:
    src = PUBLIC / fname
    if not src.exists():
        print(f"skip {fname}: not found")
        continue
    before = src.stat().st_size
    before_total += before

    with Image.open(src) as im:
        im = im.convert("RGB")
        w, h = im.size
        scale = min(1.0, MAX_DIM / max(w, h))
        if scale < 1.0:
            new_size = (int(w * scale), int(h * scale))
            im = im.resize(new_size, Image.LANCZOS)
        new_name = src.stem + "." + fmt
        dst = PUBLIC / new_name
        im.save(dst, format=fmt.upper(), quality=q, method=6)

    after = dst.stat().st_size
    after_total += after

    # If new file has a different name (extension changed), remove old
    if dst.name != fname:
        src.unlink()

    saved = (1 - after / before) * 100
    print(f"{fname:30s} {before/1024:7.1f} KB -> {dst.name:30s} {after/1024:7.1f} KB  ({saved:+.0f}%)")

# Portrait: keep .jpg to remain widely compatible everywhere; just recompress
portrait = PUBLIC / "jerry-portrait.jpg"
if portrait.exists():
    before = portrait.stat().st_size
    before_total += before
    with Image.open(portrait) as im:
        im = im.convert("RGB")
        w, h = im.size
        scale = min(1.0, MAX_DIM / max(w, h))
        if scale < 1.0:
            im = im.resize((int(w * scale), int(h * scale)), Image.LANCZOS)
        im.save(portrait, format="JPEG", quality=85, optimize=True, progressive=True)
    after = portrait.stat().st_size
    after_total += after
    print(f"{'jerry-portrait.jpg':30s} {before/1024:7.1f} KB -> {'jerry-portrait.jpg':30s} {after/1024:7.1f} KB  ({(1-after/before)*100:+.0f}%)")

print(f"\nTOTAL  {before_total/1024:.1f} KB -> {after_total/1024:.1f} KB  (saved {(before_total-after_total)/1024:.1f} KB)")
