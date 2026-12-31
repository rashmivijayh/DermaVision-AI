
from pathlib import Path
import csv
from collections import Counter

BASE = Path(r"C:\Users\Admin\Desktop\Main Project")
INPUT_CSV = BASE / "training_only_candidates_preview.csv"
OUTPUT_CSV = BASE / "verified_candidate_files.csv"

counts = Counter()
missing = []
existing = []

with INPUT_CSV.open("r", newline="", encoding="utf-8-sig") as f:
    for row in csv.DictReader(f):
        image_path = Path(row["image_path"])
        class_name = row["class"]

        if image_path.is_file():
            counts[class_name] += 1
            existing.append([
                class_name,
                str(image_path),
                "FILE_EXISTS_LABEL_REVIEWED_BY_USER"
            ])
        else:
            missing.append(str(image_path))

with OUTPUT_CSV.open("w", newline="", encoding="utf-8-sig") as f:
    writer = csv.writer(f)
    writer.writerow(["class", "image_path", "status"])
    writer.writerows(existing)

print("CANDIDATE FILE VERIFICATION")
print(f"Files found: {len(existing)}")
print(f"Files missing: {len(missing)}")

for class_name, count in sorted(counts.items()):
    print(f"{class_name}: {count}")

print(f"\nReport saved to: {OUTPUT_CSV}")

if missing:
    print("\nMissing file paths:")
    for path in missing:
        print(path)

print("\nNo images were copied, moved, or deleted.")
