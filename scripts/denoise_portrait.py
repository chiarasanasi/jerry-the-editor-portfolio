"""Denoise jerry-portrait.jpg using OpenCV non-local means."""
import cv2
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
INPUT = ROOT / "public" / "jerry-portrait.jpg"
BACKUP = ROOT / "public" / "jerry-portrait-original.jpg"
OUTPUT = ROOT / "public" / "jerry-portrait.jpg"

# Back up original once
if not BACKUP.exists():
    shutil.copy(INPUT, BACKUP)
    print(f"Backed up original -> {BACKUP.name}")
else:
    print(f"Backup already exists, denoising from {BACKUP.name}")
    shutil.copy(BACKUP, INPUT)  # restore so re-runs are idempotent

img = cv2.imread(str(INPUT))
print(f"Input: {img.shape[1]}x{img.shape[0]}")

# Non-local means denoise. h controls strength.
# h=5-6 is light, preserves detail and natural grain. Bump if still bothersome.
denoised = cv2.fastNlMeansDenoisingColored(
    img,
    None,
    h=5,
    hColor=5,
    templateWindowSize=7,
    searchWindowSize=21,
)

cv2.imwrite(str(OUTPUT), denoised, [cv2.IMWRITE_JPEG_QUALITY, 94])
print(f"Saved denoised -> {OUTPUT.name}")
