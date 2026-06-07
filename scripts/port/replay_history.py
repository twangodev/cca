#!/usr/bin/env python3
"""
replay_history.py — recreate cca's authoring timeline in the SvelteKit repo.

Rebuilds the content history as a CLEAN, SINGLE-ROOT, LINEAR series of commits
in a target git repo. Each replayed commit:
  * materializes the source commit's full docs/**/*.md state,
  * runs the SAME port transform as port_content.py (relocate to
    src/content/cca/, rewrite asset links to /files/<key>, .md only),
  * is attributed to the ORIGINAL author + committer identities and BOTH the
    original author and committer dates (so nothing stamps as "now"),
  * carries the ORIGINAL subject + body as its message.

Selection of source commits (oldest -> newest):
  * non-merge commits only,
  * that touched at least one docs/**/*.md file,
  * EXCLUDING commits authored by dependabot[bot],
  * EXCLUDING commits that only touched non-.md files or only config
    (mkdocs.yml/base.yml/pyproject/uv.lock/.pages/CNAME/...): such commits
    have no docs/*.md change, so they are filtered by the "touched a
    docs/**/*.md" rule above.
Additionally, any selected commit whose transformed src/content/cca tree is
identical to the previous replayed state produces a no-op and is SKIPPED
(logged), so the resulting history has no empty commits.

Safety:
  * The SOURCE is a fresh, throwaway clone (default /tmp/cca-src) made with
    `git clone --no-local`; the real source repo is never mutated.
  * The TARGET defaults to a scratch dir (/tmp/cca-replay-test) that is
    git-init'd. Point --target elsewhere to write a real history. This script
    must NOT be run against the live destination repo's history.
  * --dry-run computes + reports the full plan and per-commit no-op detection
    WITHOUT creating any commits in the target.

Usage:
    python3 scripts/port/replay_history.py \
        [--source-url /home/jding/PycharmProjects/cca] \
        [--source-clone /tmp/cca-src] \
        [--target /tmp/cca-replay-test] \
        [--dry-run] [--fresh-clone] [--limit N]
"""

from __future__ import annotations

import argparse
import os
import subprocess
import sys
from collections import Counter
from dataclasses import dataclass, field
from pathlib import Path

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from port_lib import transform_markdown  # noqa: E402

DEFAULT_SOURCE_URL = "/home/jding/PycharmProjects/cca"
DEFAULT_SOURCE_CLONE = "/tmp/cca-src"
DEFAULT_TARGET = "/tmp/cca-replay-test"
CONTENT_SUBDIR = "src/content/cca"
DEPENDABOT_AUTHOR = "dependabot[bot]"


def run(cmd: list[str], cwd: str | None = None, env: dict | None = None, check: bool = True) -> str:
    res = subprocess.run(cmd, cwd=cwd, env=env, capture_output=True, text=True)
    if check and res.returncode != 0:
        raise RuntimeError(f"cmd failed ({res.returncode}): {' '.join(cmd)}\n{res.stderr}")
    return res.stdout


def run_bytes(cmd: list[str], cwd: str | None = None) -> bytes:
    res = subprocess.run(cmd, cwd=cwd, capture_output=True)
    if res.returncode != 0:
        raise RuntimeError(f"cmd failed ({res.returncode}): {' '.join(cmd)}\n{res.stderr.decode(errors='replace')}")
    return res.stdout


@dataclass
class Commit:
    sha: str
    an: str  # author name
    ae: str  # author email
    ad: str  # author date (ISO strict)
    cn: str  # committer name
    ce: str  # committer email
    cd: str  # committer date (ISO strict)
    subject: str
    body: str


@dataclass
class Report:
    replayed: int = 0
    skipped_noop: int = 0
    candidates: int = 0
    excluded_dependabot: int = 0
    excluded_no_md: int = 0
    authors: Counter = field(default_factory=Counter)
    min_date: str | None = None
    max_date: str | None = None
    noop_shas: list[str] = field(default_factory=list)


# --- source clone -----------------------------------------------------------

def ensure_source_clone(source_url: str, clone_dir: str, fresh: bool) -> None:
    p = Path(clone_dir)
    if p.exists() and fresh:
        run(["rm", "-rf", clone_dir])
    if not p.exists():
        # --no-local forces a real object copy (never hardlinks into the
        # original repo's object store).
        run(["git", "clone", "--no-local", "--quiet", source_url, clone_dir])


# --- enumerate + classify source commits -----------------------------------

_FMT = "%x00".join(["%H", "%an", "%ae", "%aI", "%cn", "%ce", "%cI", "%s", "%b"]) + "%x1e"


def list_commits(src: str) -> list[Commit]:
    """All non-merge commits, oldest -> newest, with identity + message."""
    out = run([
        "git", "-C", src, "log", "--no-merges", "--reverse",
        f"--pretty=format:{_FMT}",
    ])
    commits: list[Commit] = []
    for record in out.split("\x1e"):
        record = record.strip("\n")
        if not record:
            continue
        parts = record.split("\x00")
        if len(parts) < 9:
            # body may be empty; pad
            parts += [""] * (9 - len(parts))
        sha, an, ae, ad, cn, ce, cd, subject, body = parts[:9]
        commits.append(Commit(sha, an, ae, ad, cn, ce, cd, subject, body))
    return commits


def changed_md_paths(src: str, sha: str) -> list[str]:
    """docs/**/*.md paths changed by this commit (root-aware)."""
    out = run([
        "git", "-C", src, "diff-tree", "--root", "--no-commit-id",
        "--name-only", "-r", sha,
    ])
    return [
        line for line in out.splitlines()
        if line.startswith("docs/") and line.endswith(".md")
    ]


def md_blobs_at(src: str, sha: str) -> dict[str, str]:
    """All docs/**/*.md files present at this commit, as {docs_relpath: text}.

    Read via ls-tree + cat-file batch for speed (avoids touching the worktree).
    """
    listing = run([
        "git", "-C", src, "ls-tree", "-r", "-z", "--format=%(objectname) %(path)", sha, "--", "docs",
    ])
    objs: list[tuple[str, str]] = []  # (blob_sha, docs_relpath)
    for entry in listing.split("\x00"):
        if not entry:
            continue
        blob_sha, path = entry.split(" ", 1)
        if path.startswith("docs/") and path.endswith(".md"):
            objs.append((blob_sha, path[len("docs/"):]))
    if not objs:
        return {}

    # Batch fetch blob contents.
    proc = subprocess.run(
        ["git", "-C", src, "cat-file", "--batch"],
        input="\n".join(o[0] for o in objs).encode(),
        capture_output=True,
    )
    if proc.returncode != 0:
        raise RuntimeError(proc.stderr.decode(errors="replace"))

    data = proc.stdout
    result: dict[str, str] = {}
    pos = 0
    for _blob_sha, relpath in objs:
        # header line: "<sha> blob <size>\n"
        nl = data.index(b"\n", pos)
        header = data[pos:nl].decode()
        size = int(header.split(" ")[2])
        start = nl + 1
        content = data[start:start + size]
        result[relpath] = content.decode("utf-8", errors="replace")
        pos = start + size + 1  # skip trailing newline after blob
    return result


# --- target repo materialization -------------------------------------------

def init_target(target: str, fresh: bool) -> None:
    p = Path(target)
    if p.exists() and fresh:
        run(["rm", "-rf", target])
    p.mkdir(parents=True, exist_ok=True)
    if not (p / ".git").exists():
        run(["git", "init", "--quiet", target])
        # Local identity so committer fallback never errors; per-commit env overrides it.
        run(["git", "-C", target, "config", "user.name", "replay"])
        run(["git", "-C", target, "config", "user.email", "replay@local"])


def write_content_tree(target: str, blobs: dict[str, str]) -> None:
    """Replace src/content/cca with the transformed blobs."""
    content_dir = Path(target) / CONTENT_SUBDIR
    if content_dir.exists():
        run(["rm", "-rf", str(content_dir)])
    content_dir.mkdir(parents=True, exist_ok=True)
    for relpath, text in blobs.items():
        out = transform_markdown(text, relpath)
        dest = content_dir / relpath
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(out, encoding="utf-8")


def has_staged_changes(target: str) -> bool:
    res = subprocess.run(
        ["git", "-C", target, "diff", "--cached", "--quiet"],
        capture_output=True,
    )
    # exit 1 means there ARE staged changes
    return res.returncode == 1


def commit(target: str, c: Commit) -> None:
    env = dict(os.environ)
    env.update({
        "GIT_AUTHOR_NAME": c.an,
        "GIT_AUTHOR_EMAIL": c.ae,
        "GIT_AUTHOR_DATE": c.ad,
        "GIT_COMMITTER_NAME": c.cn,
        "GIT_COMMITTER_EMAIL": c.ce,
        "GIT_COMMITTER_DATE": c.cd,
    })
    message = c.subject if not c.body.strip() else f"{c.subject}\n\n{c.body.rstrip()}\n"
    run(["git", "-C", target, "commit", "--quiet", "-m", message], env=env)


# --- driver -----------------------------------------------------------------

def replay(args) -> Report:
    ensure_source_clone(args.source_url, args.source_clone, args.fresh_clone)
    src = args.source_clone

    rep = Report()
    all_commits = list_commits(src)

    # Select candidates.
    selected: list[Commit] = []
    for c in all_commits:
        md = changed_md_paths(src, c.sha)
        if not md:
            rep.excluded_no_md += 1
            continue
        if DEPENDABOT_AUTHOR in c.an or DEPENDABOT_AUTHOR in c.ae:
            rep.excluded_dependabot += 1
            continue
        selected.append(c)
    rep.candidates = len(selected)

    if args.limit:
        selected = selected[: args.limit]

    if not args.dry_run:
        init_target(args.target, args.fresh_clone or args.fresh_target)

    for c in selected:
        blobs = md_blobs_at(src, c.sha)

        if args.dry_run:
            # Detect no-op vs previous state without a git target: compare the
            # transformed tree to the previous one we tracked in-memory.
            transformed = {rel: transform_markdown(t, rel) for rel, t in blobs.items()}
            if transformed == _DryState.prev:
                rep.skipped_noop += 1
                rep.noop_shas.append(c.sha)
                continue
            _DryState.prev = transformed
        else:
            write_content_tree(args.target, blobs)
            run(["git", "-C", args.target, "add", "-A", CONTENT_SUBDIR])
            if not has_staged_changes(args.target):
                rep.skipped_noop += 1
                rep.noop_shas.append(c.sha)
                continue
            commit(args.target, c)

        rep.replayed += 1
        rep.authors[f"{c.an} <{c.ae}>"] += 1
        # Track date range by author date.
        if rep.min_date is None or c.ad < rep.min_date:
            rep.min_date = c.ad
        if rep.max_date is None or c.ad > rep.max_date:
            rep.max_date = c.ad

    return rep


class _DryState:
    """Holds the previous transformed tree across dry-run iterations."""
    prev: dict[str, str] = {}


def print_report(rep: Report, args) -> None:
    print("=" * 64)
    print("replay_history.py report")
    print("=" * 64)
    print(f"mode:                 {'DRY-RUN' if args.dry_run else 'COMMIT'}")
    print(f"source clone:         {args.source_clone}")
    print(f"target repo:          {args.target}")
    print("-" * 64)
    print(f"candidates (md+!dep): {rep.candidates}")
    print(f"  excluded dependabot:{rep.excluded_dependabot}")
    print(f"  excluded no-md:     {rep.excluded_no_md}")
    print(f"commits replayed:     {rep.replayed}")
    print(f"commits skipped no-op:{rep.skipped_noop}")
    print(f"date range (author):  {rep.min_date}  ->  {rep.max_date}")
    print("distinct authors:")
    for who, n in rep.authors.most_common():
        print(f"  {n:>4}  {who}")


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--source-url", default=DEFAULT_SOURCE_URL)
    ap.add_argument("--source-clone", default=DEFAULT_SOURCE_CLONE)
    ap.add_argument("--target", default=DEFAULT_TARGET)
    ap.add_argument("--dry-run", action="store_true",
                    help="compute + report the plan; create NO commits")
    ap.add_argument("--fresh-clone", action="store_true",
                    help="delete + re-clone the source clone first")
    ap.add_argument("--fresh-target", action="store_true",
                    help="delete + re-init the target repo first")
    ap.add_argument("--limit", type=int, default=0, help="cap number of candidates (debug)")
    args = ap.parse_args(argv)

    rep = replay(args)
    print_report(rep, args)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
