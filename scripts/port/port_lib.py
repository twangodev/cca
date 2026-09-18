"""
port_lib.py — shared content-port transform logic.

This module is the single source of truth for the "asset link rewrite"
transform that turns a MkDocs `docs/` markdown file into the SvelteKit
`src/content/cca/` markdown file. It is imported by:

  - port_content.py   (port the current working tree)
  - replay_history.py (re-apply the same transform per historical commit)

CONTRACT (see AGENTS.md / task spec):
  * Only `.md` files are copied. Directory structure + casing preserved:
        docs/AP-Calculus-AB/limits.md -> src/content/cca/AP-Calculus-AB/limits.md
        docs/index.md                 -> src/content/cca/index.md
  * Every NON-markdown asset reference (pdf/jpg/png/gif/webp/svg/csv/zip/
    ico/mp4/mov/... and in general anything that isn't a .md / external /
    anchor / mailto) is rewritten to an absolute R2 path:
        /files/<docs-relative-key>
    where <docs-relative-key> is the asset path relative to `docs/`,
    obtained by resolving the (possibly relative) link against the .md
    file's own directory.
  * Both markdown syntax `![..](..)` / `[..](..)` AND raw-HTML
    `src="..."` / `href="..."` / `data="..."` (covers <img>, <a>,
    <embed>, <object>, <source>, <video>, <audio>, ...) are rewritten,
    but ONLY when they point to a local non-.md file.
  * Left untouched: external URLs (http/https/protocol-relative //),
    in-page anchors (#...), mailto:/tel:, data: URIs, links to .md pages
    (page-to-page links are handled by a later slug-resolution step), and
    all MkDocs/Material markdown syntax (admonitions, math, attr_list,
    fenced code, mermaid/vegalite/kotlin, Desmos iframes, frontmatter).

The transform is purely textual on the link/attr targets; it never parses
or rewrites the surrounding markdown body, so MkDocs syntax is preserved
byte-for-byte except for the rewritten targets.
"""

from __future__ import annotations

import posixpath
import re
from dataclasses import dataclass
from urllib.parse import unquote, urlsplit

# Markdown files keep their extension and relative layout.
MARKDOWN_EXTS = {".md"}

# Schemes / prefixes we must never rewrite.
_EXTERNAL_SCHEME_RE = re.compile(r"^[a-zA-Z][a-zA-Z0-9+.\-]*:")  # http:, mailto:, tel:, data:, ...


@dataclass
class LinkClass:
    """Classification of a single link/attribute target."""

    kind: str  # one of: "external", "anchor", "md", "empty", "asset"
    # For "asset": the docs-relative key (e.g. "General-Science-6/assets/x.png")
    key: str | None = None


def classify_target(raw_target: str, md_docs_relpath: str) -> LinkClass:
    """Classify a raw link/attr target found inside an .md file.

    Args:
        raw_target: the exact text between the parens / quotes, e.g.
            "../assets/x.png", "cheat-sheet.pdf", "#anchor",
            "https://...", "./outline.md", "x.png?foo#bar".
        md_docs_relpath: the markdown file's path RELATIVE TO docs/, using
            forward slashes, e.g. "General-Science-6/Notes/4.5.md".

    Returns:
        LinkClass describing how to treat it. For kind == "asset", `key`
        is the docs-relative key to use as "/files/<key>".
    """
    target = raw_target.strip()

    if target == "":
        return LinkClass("empty")

    # Pure in-page anchor.
    if target.startswith("#"):
        return LinkClass("anchor")

    # Protocol-relative URL (//cdn...) -> external.
    if target.startswith("//"):
        return LinkClass("external")

    # Any explicit scheme (http:, https:, mailto:, tel:, data:, ...) -> external.
    # Windows drive letters ("c:\\") are not expected in this corpus.
    if _EXTERNAL_SCHEME_RE.match(target):
        return LinkClass("external")

    # Split off query string and fragment so we can inspect the path part.
    split = urlsplit(target)
    path_part = split.path

    if path_part == "":
        # e.g. "?query" or just "#frag" already handled; treat as anchor-ish.
        return LinkClass("anchor")

    # Decode percent-encoding (e.g. %20) to resolve the real on-disk path,
    # then classify by extension.
    decoded_path = unquote(path_part)
    _, ext = posixpath.splitext(decoded_path)
    ext = ext.lower()

    # Absolute site-root link ("/foo/bar"): resolve relative to docs root.
    if decoded_path.startswith("/"):
        resolved = decoded_path.lstrip("/")
    else:
        # Resolve relative to the .md file's own directory.
        md_dir = posixpath.dirname(md_docs_relpath)
        resolved = posixpath.normpath(posixpath.join(md_dir, decoded_path))

    if ext in MARKDOWN_EXTS:
        # Page-to-page link: leave it alone.
        return LinkClass("md")

    # Anything else local is treated as an asset bound for R2.
    # `resolved` is already docs-relative and normalized.
    return LinkClass("asset", key=resolved)


def _rewrite_target(raw_target: str, md_docs_relpath: str) -> str | None:
    """Return the rewritten target string, or None if it should be left as-is."""
    cls = classify_target(raw_target, md_docs_relpath)
    if cls.kind != "asset" or cls.key is None:
        return None
    # Preserve any ?query / #fragment that followed the path.
    split = urlsplit(raw_target.strip())
    suffix = ""
    if split.query:
        suffix += "?" + split.query
    if split.fragment:
        suffix += "#" + split.fragment
    # Re-encode the key path the same way it appeared? The original repo uses
    # plain (unencoded) paths in keys; the R2 key is unencoded, and the URL
    # path "/files/<key>" is emitted unencoded too (matches the source style,
    # which never percent-encoded local asset links). Spaces, if any, are left
    # as-is to mirror the source; none exist in this corpus.
    return "/files/" + cls.key + suffix


# --- Markdown link/image rewriting -----------------------------------------
#
# Matches markdown inline links and images:  [text](target "opt title")
# and ![alt](target "opt title").  We capture the target separately from the
# optional title so we only rewrite the URL part.
#
# The target is either bare (no spaces, no parens) or wrapped in <...>.
# We deliberately keep this conservative to avoid touching code spans, etc.

#
# NOTE on regex safety: every quantifier below is POSSESSIVE (e.g. *+, ++) so
# the engine never backtracks into already-matched text. A naive version with
# ordinary greedy quantifiers and overlapping alternations (e.g.
# `(?:[^\[\]]|\\.)*`) suffers catastrophic backtracking on real documents that
# contain many brackets/parens (math, arrays, tables) where the trailing
# `(...)` ultimately fails to match. Possessive quantifiers make each attempt
# at a position linear, so failure is cheap. Python 3.11+ supports them.
#
_MD_LINK_RE = re.compile(
    r"""
    (?P<bang>!?)                 # optional leading ! for images
    \[(?P<text>[^\[\]]*+)\]      # [text] (no nested brackets), possessive
    \(                           # opening paren
        [ \t]*+
        (?P<target>
            <[^>]*+>             # <bracketed target>
          | [^()\s]++            # or bare target (no spaces/parens)
        )
        (?P<title>[ \t]++(?:"[^"]*+"|'[^']*+'|\([^)]*+\)))?  # optional title
        [ \t]*+
    \)
    """,
    re.VERBOSE,
)


def _rewrite_md_links(text: str, md_docs_relpath: str) -> str:
    def repl(m: re.Match) -> str:
        target = m.group("target")
        # Strip optional <...> wrapper for classification.
        inner = target
        wrapped = False
        if inner.startswith("<") and inner.endswith(">"):
            inner = inner[1:-1]
            wrapped = True
        new = _rewrite_target(inner, md_docs_relpath)
        if new is None:
            return m.group(0)
        new_target = f"<{new}>" if wrapped else new
        title = m.group("title") or ""
        return f"{m.group('bang')}[{m.group('text')}]({new_target}{title})"

    return _MD_LINK_RE.sub(repl, text)


# --- Raw-HTML attribute rewriting ------------------------------------------
#
# Rewrites src="...", href="...", data="..." (and single-quoted variants)
# inside raw HTML embedded in markdown. Covers <img>, <a>, <embed>, <object>,
# <source>, <video>, <audio>, etc. Only local non-.md targets are rewritten.

# Two explicit, mutually-exclusive quote alternatives so the value scan is a
# single linear pass per branch (each char class is the negation of its own
# delimiter; possessive to avoid backtracking).
_HTML_ATTR_RE = re.compile(
    r"""(?P<attr>\b(?:src|href|data)\s*+=\s*+)
        (?:"(?P<dval>[^"]*+)" | '(?P<sval>[^']*+)')
    """,
    re.IGNORECASE | re.VERBOSE,
)


def _rewrite_html_attrs(text: str, md_docs_relpath: str) -> str:
    def repl(m: re.Match) -> str:
        double = m.group("dval") is not None
        val = m.group("dval") if double else m.group("sval")
        new = _rewrite_target(val, md_docs_relpath)
        if new is None:
            return m.group(0)
        q = '"' if double else "'"
        return f"{m.group('attr')}{q}{new}{q}"

    return _HTML_ATTR_RE.sub(repl, text)


def transform_markdown(text: str, md_docs_relpath: str) -> str:
    """Apply the full asset-link rewrite to one markdown document.

    Args:
        text: full markdown file contents.
        md_docs_relpath: path of the file relative to docs/ (forward slashes).

    Returns:
        Transformed markdown. Everything except local non-.md asset targets
        is preserved byte-for-byte.
    """
    text = _rewrite_md_links(text, md_docs_relpath)
    text = _rewrite_html_attrs(text, md_docs_relpath)
    return text


def docs_relpath_to_content_path(md_docs_relpath: str) -> str:
    """Map a docs-relative .md path to its src/content/cca-relative path.

    Structure and casing are preserved 1:1, so this is the identity on the
    path; the caller joins it under src/content/cca/.
    """
    return md_docs_relpath
