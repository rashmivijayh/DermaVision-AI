
from pathlib import Path
from PIL import Image
import imagehash

BASE = Path(r"C:\Users\Admin\Desktop\Main Project")
DATASET = BASE / "dataset-preprocessing" / "skin-disease-dataset"
EXTRA = BASE / "dataset-preprocessing" / "extra_images_by_class"
EXPANDED = BASE / "dataset-preprocessing" / "expanded_dataset" / "train"

SOURCES = {
    "BA-cellulitis": "BA-cellulitis",
    "BA-impetigo": "BA-impetigo",
    "FU-athlete-foot": "FU-athlete-foot",
    "FU-ringworm": "FU-ringworm",
}

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".bmp", ".webp"}
HASH_DISTANCE = 5


def get_hash(path):
    try:
        with Image.open(path) as img:
            return imagehash.phash(img.convert("RGB"))
    except Exception:
        return None


print("READ-ONLY PREVIEW — no files will be copied or changed.")

reference_hashes = []

reference_dirs = [
    DATASET / "train_set",
    DATASET / "validation_set",
    DATASET / "test_set",
    EXPANDED,
]

for folder in reference_dirs:
    if not folder.exists():
        print(f"Missing folder: {folder}")
        continue

    print(f"Indexing: {folder}")
    for path in folder.rglob("*"):
        if path.is_file() and path.suffix.lower() in IMAGE_EXTENSIONS:
            h = get_hash(path)
            if h is not None:
                reference_hashes.append(h)

print(f"\nReference images indexed: {len(reference_hashes)}")

for source_class, destination_class in SOURCES.items():
    source_dir = EXTRA / source_class

    if not source_dir.exists():
        print(f"\n{source_class}: source folder missing")
        continue

    candidates = 0
    duplicates = 0
    unreadable = 0

    for path in source_dir.rglob("*"):
        if not path.is_file() or path.suffix.lower() not in IMAGE_EXTENSIONS:
            continue

        h = get_hash(path)
        if h is None:
            unreadable += 1
            continue

        if any(h - existing <= HASH_DISTANCE for existing in reference_hashes):
            duplicates += 1
        else:
            candidates += 1

    print(
        f"\n{source_class}: "
        f"{candidates} possible candidates, "
        f"{duplicates} similar to existing images, "
        f"{unreadable} unreadable"
    )

print("\nPreview finished. No files were changed.")
