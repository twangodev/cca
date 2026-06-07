#!/usr/bin/env python3
"""
build_r2_manifest.py — enumerate non-markdown assets bound for Cloudflare R2.

Walks the source `docs/` directory and emits scripts/port/r2_manifest.json:
a list of objects:

    {
      "local_path":   "<absolute path in source repo>",
      "key":          "<docs-relative key>",        # e.g. "AP-Calculus-AB/assets/x.jpg"
      "size":         <bytes>,
      "content_type": "<mime type>"
    }

The `key` is exactly the path used by the content transform when it rewrites
asset references to `/files/<key>` — so uploading every manifest object to the
R2 bucket root makes every rewritten link resolve.

What counts as an "asset" (the contract: "every NON-markdown asset ... goes to
R2"):
  * INCLUDED: every file under docs/ that is NOT a .md file AND is not a pure
    site-config/nav file. That means pdf, jpg, jpeg, png, gif, webp, svg, csv,
    zip, ico, mp4, mov, AND the MkDocs theme js/css (docs/javascripts/*.js,
    docs/stylesheets/*.css) — anything a `/files/...` URL could reasonably
    point at.
  * EXCLUDED (config/nav, never served as a content asset):
      - docs/.pages              (awesome-pages nav config)
      - any nested .pages files  (none exist today, but excluded for safety)
      - docs/CNAME               (GitHub Pages domain config)
    These are listed in EXCLUDE_NAMES below. They are intentionally NOT
    uploaded; they describe the MkDocs site, not its content.

Content-Type is resolved with a small explicit map (so PDFs/images serve
inline with correct types) falling back to Python's mimetypes, then to
application/octet-stream.

Usage:
    python3 scripts/port/build_r2_manifest.py \
        [--source /home/jding/PycharmProjects/cca] \
        [--out scripts/port/r2_manifest.json]
"""

from __future__ import annotations

import argparse
import json
import mimetypes
import os
from collections import Counter
from pathlib import Path

DEFAULT_SOURCE = Path("/home/jding/PycharmProjects/cca")
SCRIPT_DIR = Path(__file__).resolve().parent
DEFAULT_OUT = SCRIPT_DIR / "r2_manifest.json"

# Pure site-config / nav files that live under docs/ but are not content assets.
EXCLUDE_NAMES = {".pages", "CNAME"}

# Explicit content types so assets serve inline / correctly. Extensions lower-cased.
CONTENT_TYPE_OVERRIDES = {
    ".pdf": "application/pdf",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".gif": "image/gif",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
    ".csv": "text/csv",
    ".js": "text/javascript",
    ".css": "text/css",
    ".zip": "application/zip",
    ".mp4": "video/mp4",
    ".mov": "video/quicktime",
    ".webm": "video/webm",
    ".mp3": "audio/mpeg",
    ".txt": "text/plain",
    ".json": "application/json",
}


def guess_content_type(path: Path) -> str:
    ext = path.suffix.lower()
    if ext in CONTENT_TYPE_OVERRIDES:
        return CONTENT_TYPE_OVERRIDES[ext]
    guessed, _ = mimetypes.guess_type(str(path))
    return guessed or "application/octet-stream"


def build_manifest(source: Path) -> list[dict]:
    docs_dir = source / "docs"
    if not docs_dir.is_dir():
        raise SystemExit(f"docs/ not found under source: {docs_dir}")

    entries: list[dict] = []
    for root, _dirs, files in os.walk(docs_dir):
        for name in files:
            if name.endswith(".md"):
                continue
            if name in EXCLUDE_NAMES:
                continue
            abs_path = Path(root) / name
            key = abs_path.relative_to(docs_dir).as_posix()
            entries.append({
                "local_path": str(abs_path),
                "key": key,
                "size": abs_path.stat().st_size,
                "content_type": guess_content_type(abs_path),
            })

    entries.sort(key=lambda e: e["key"])
    return entries


def report(entries: list[dict]) -> str:
    total_size = sum(e["size"] for e in entries)
    by_ext = Counter()
    size_by_ext = Counter()
    for e in entries:
        ext = Path(e["key"]).suffix.lower() or "(none)"
        by_ext[ext] += 1
        size_by_ext[ext] += e["size"]

    lines = []
    lines.append(f"total assets: {len(entries)}")
    lines.append(f"total size:   {total_size:,} bytes ({total_size / 1024 / 1024:.1f} MiB)")
    lines.append("by extension (count / size):")
    for ext, n in by_ext.most_common():
        sz = size_by_ext[ext]
        lines.append(f"  {ext:<8} {n:>4}   {sz:>13,} bytes ({sz / 1024 / 1024:6.1f} MiB)")
    return "\n".join(lines)


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--source", type=Path, default=DEFAULT_SOURCE)
    ap.add_argument("--out", type=Path, default=DEFAULT_OUT)
    args = ap.parse_args(argv)

    entries = build_manifest(args.source)
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(entries, indent=2) + "\n", encoding="utf-8")

    print(f"wrote {args.out} ({len(entries)} entries)")
    print(report(entries))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
