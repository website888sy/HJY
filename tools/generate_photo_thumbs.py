#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Generate small product-card thumbnails for display only.

Outputs:
  photo/thumbs/thumb_<CODE>.webp   (max 420x420, quality 72)
  photo/thumbs.txt                (paths used by the site's photo index)

This script does not change product data or photo/files.txt.
Run from the project root with:
  admin\\venv\\Scripts\\python.exe tools\\generate_photo_thumbs.py
"""
from __future__ import annotations

import csv
import io
import os
import re
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PHOTO_DIR = ROOT / "photo"
OUT_DIR = PHOTO_DIR / "thumbs"
MANIFEST = PHOTO_DIR / "thumbs.txt"
MAX_SIDE = 420
QUALITY = 72


def load_photo_index() -> dict[str, list[str]]:
    idx: dict[str, list[str]] = {}
    manifest = PHOTO_DIR / "files.txt"
    if not manifest.is_file():
        return idx
    for line in manifest.read_text(encoding="utf-8-sig").splitlines():
        p = line.strip().replace("\\", "/")
        if not p or p.startswith("#"):
            continue
        key = os.path.splitext(os.path.basename(p))[0].lower()
        idx.setdefault(key, []).append(p)
    return idx


def primary_photo(code: str, photo_field: str, idx: dict[str, list[str]]) -> str:
    raw_codes = [code] + [x.strip() for x in re.split(r"[,،\n\r]+", photo_field or "") if x.strip()]
    variants: list[str] = []
    for raw in raw_codes:
        for v in (raw, raw.upper(), raw.lower()):
            if v and v not in variants:
                variants.append(v)
    secondary: list[str] = []
    for v in variants:
        s = f"{v}-1"
        if s not in variants and s not in secondary:
            secondary.append(s)
    for v in variants + secondary:
        found = idx.get(v.lower())
        if found:
            return found[0]
    return ""


def read_products():
    for path in sorted((ROOT / "data-csv").glob("*.csv")):
        raw = path.read_text(encoding="utf-8-sig", errors="replace")
        delim = ";" if raw.count(";") >= raw.count(",") else ","
        reader = csv.DictReader(io.StringIO(raw), delimiter=delim)
        for row in reader:
            clean = {(k or "").strip().lstrip("\ufeff").lower(): (v or "").strip() for k, v in row.items() if k is not None}
            code = clean.get("code", "").strip()
            if code:
                yield code, clean.get("photo", "")


def make_thumb(src_rel: str, out_path: Path) -> int:
    src = ROOT / src_rel.replace("/", os.sep)
    if not src.is_file():
        src = PHOTO_DIR / os.path.basename(src_rel)
    if not src.is_file():
        return 0
    with Image.open(src) as im:
        im.load()
        if im.mode in ("RGBA", "LA"):
            canvas = im.convert("RGBA")
        else:
            canvas = im.convert("RGB")
        canvas.thumbnail((MAX_SIDE, MAX_SIDE), Image.Resampling.LANCZOS)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        canvas.save(out_path, "WEBP", quality=QUALITY, method=4)
    return out_path.stat().st_size


def main() -> int:
    idx = load_photo_index()
    products = list(read_products())
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    manifest_lines: list[str] = []
    made = skipped = 0
    total = 0
    seen_codes: set[str] = set()
    for code, photo_raw in products:
        if code.lower() in seen_codes:
            continue
        seen_codes.add(code.lower())
        src = primary_photo(code, photo_raw, idx)
        if not src:
            skipped += 1
            continue
        safe = code.replace("/", "_").replace("\\", "_")
        out = OUT_DIR / f"thumb_{safe}.webp"
        try:
            size = make_thumb(src, out)
        except Exception as exc:
            print(f"SKIP {code}: {exc}")
            skipped += 1
            continue
        if size:
            manifest_lines.append(f"photo/thumbs/{out.name}")
            made += 1
            total += size
    MANIFEST.write_text("\n".join(sorted(manifest_lines)) + "\n", encoding="utf-8")
    print(f"Products: {len(products)} | Thumbnails: {made} | Skipped (no photo): {skipped}")
    print(f"Thumbnail size: {total / 1048576:.2f} MB | Manifest: {MANIFEST.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
