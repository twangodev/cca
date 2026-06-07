#!/usr/bin/env python3
"""
port_content.py — copy MkDocs markdown into the SvelteKit content tree.

Walks the source `docs/` directory for every `*.md` file, applies the
asset-link rewrite (see port_lib.transform_markdown), and writes the result
to `src/content/cca/<docs-relative-path>` preserving directory structure and
casing exactly.

Only `.md` files are copied. Non-markdown assets are NOT copied — they belong
in R2 (see build_r2_manifest.py / upload_r2.py); references to them are
rewritten to `/files/<docs-relative-key>` by the transform.

Idempotent: re-running produces the same output. By default the destination
content directory is wiped of `.md` files first so deletions in the source
propagate; pass --no-clean to keep existing files.

Usage:
    python3 scripts/port/port_content.py \
        [--source /home/jding/PycharmProjects/cca] \
        [--dest   <repo-root>/src/content/cca] \
        [--no-clean] [--quiet]

Defaults assume this script lives at scripts/port/ inside the destination
repo, and the source repo is /home/jding/PycharmProjects/cca.
"""

from __future__ import annotations

import argparse
import os
import sys
from pathlib import Path

# Make sibling import work whether run as a module or a script.
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from port_lib import transform_markdown  # noqa: E402

DEFAULT_SOURCE = Path("/home/jding/PycharmProjects/cca")
# scripts/port/port_content.py -> repo root is parents[2]
REPO_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_DEST = REPO_ROOT / "src" / "content" / "cca"


def iter_markdown(docs_dir: Path):
    """Yield (abs_path, docs_relpath) for every .md file under docs_dir."""
    for root, _dirs, files in os.walk(docs_dir):
        for name in files:
            if not name.endswith(".md"):
                continue
            abs_path = Path(root) / name
            rel = abs_path.relative_to(docs_dir).as_posix()
            yield abs_path, rel


def clean_dest(dest: Path) -> int:
    """Remove existing .md files (and emptied dirs) under dest. Returns count."""
    if not dest.exists():
        return 0
    removed = 0
    for root, _dirs, files in os.walk(dest):
        for name in files:
            if name.endswith(".md"):
                (Path(root) / name).unlink()
                removed += 1
    # Prune now-empty directories (bottom-up).
    for root, dirs, files in os.walk(dest, topdown=False):
        p = Path(root)
        if p == dest:
            continue
        if not any(p.iterdir()):
            p.rmdir()
    return removed


def port(source: Path, dest: Path, clean: bool = True, quiet: bool = False) -> dict:
    docs_dir = source / "docs"
    if not docs_dir.is_dir():
        raise SystemExit(f"docs/ not found under source: {docs_dir}")

    if clean:
        removed = clean_dest(dest)
        if not quiet and removed:
            print(f"cleaned {removed} existing .md file(s) from {dest}")

    dest.mkdir(parents=True, exist_ok=True)

    count = 0
    bytes_in = 0
    bytes_out = 0
    for abs_path, rel in iter_markdown(docs_dir):
        raw = abs_path.read_text(encoding="utf-8")
        out = transform_markdown(raw, rel)
        out_path = dest / rel
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(out, encoding="utf-8")
        count += 1
        bytes_in += len(raw.encode("utf-8"))
        bytes_out += len(out.encode("utf-8"))

    summary = {
        "files": count,
        "bytes_in": bytes_in,
        "bytes_out": bytes_out,
        "dest": str(dest),
    }
    if not quiet:
        print(
            f"ported {count} markdown file(s) -> {dest} "
            f"({bytes_in:,} bytes in, {bytes_out:,} bytes out)"
        )
    return summary


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--source", type=Path, default=DEFAULT_SOURCE,
                    help=f"source repo root containing docs/ (default {DEFAULT_SOURCE})")
    ap.add_argument("--dest", type=Path, default=DEFAULT_DEST,
                    help=f"destination content dir (default {DEFAULT_DEST})")
    ap.add_argument("--no-clean", action="store_true",
                    help="do not remove existing .md files before porting")
    ap.add_argument("--quiet", action="store_true")
    args = ap.parse_args(argv)

    port(args.source, args.dest, clean=not args.no_clean, quiet=args.quiet)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
