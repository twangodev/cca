"""Build a disposable Twiki vault without editing notes or legacy assets."""

from __future__ import annotations

import hashlib
import base64
import csv
import html
import io
import json
import os
import posixpath
import re
import shutil
import subprocess
import sys
from pathlib import Path
from urllib.parse import quote, unquote, urlsplit

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts/port"))
from port_lib import _HTML_ATTR_RE, _MD_LINK_RE  # noqa: E402

MARKER = re.compile(r'^( *)(!!!|\?\?\?\+|\?\?\?)\s+(\w+)(?:\s+(.*))?$')
FENCE = re.compile(r"^\s*(`{3,}|~{3,})")


def callouts(source: str) -> str:
    """Convert indentation-delimited Material callouts, including nested ones."""
    lines = source.splitlines(keepends=True)
    result = []
    i = 0
    fence = None
    while i < len(lines):
        line = lines[i]
        fm = FENCE.match(line)
        if fm:
            token = fm[1]
            if fence is None:
                fence = token
            elif token[0] == fence[0] and len(token) >= len(fence):
                fence = None
        marker = None if fence else MARKER.match(line.rstrip("\r\n"))
        if not marker:
            result.append(line)
            i += 1
            continue
        pad, kind, title = marker[1], marker[3], (marker[4] or "").strip()
        if len(title) >= 2 and title[0] == title[-1] and title[0] in "\"'":
            title = title[1:-1]
        collapse = "" if marker[2] == "!!!" else "+" if marker[2] == "???+" else "-"
        body = []
        j = i + 1
        while j < len(lines):
            candidate = lines[j]
            indent = len(candidate) - len(candidate.lstrip(" "))
            if candidate.strip() and indent <= len(pad):
                break
            body.append(candidate)
            j += 1
        while body and not body[-1].strip():
            body.pop()
        # Material uses four spaces; keep any additional list/code indentation.
        dedent = min(
            (len(b) - len(b.lstrip(" ")) for b in body if b.strip()),
            default=len(pad) + 4,
        )
        inner = callouts("".join(b[dedent:] if b.strip() else "\n" for b in body))
        result.append(f"{pad}> [!{kind}]{collapse}{' ' + title if title else ''}\n")
        result.extend(f"{pad}> {b}\n" if b else f"{pad}>\n" for b in inner.splitlines())
        result.append("\n")
        i = j
    return "".join(result)


def rewrite_target(target: str, note: str, notes: set[str], assets: set[str]) -> str:
    url = urlsplit(target)
    if url.scheme or url.netloc or not url.path:
        return target
    decoded = unquote(url.path)
    if decoded.startswith("/files/"):
        key = decoded.removeprefix("/files/")
        if key not in assets:
            raise ValueError(f"{note}: missing attachment {target}")
    else:
        key = posixpath.normpath(
            decoded.lstrip("/") if decoded.startswith("/")
            else posixpath.join(posixpath.dirname(note), decoded)
        )
        if key == ".":
            key = ""
        if key in assets:
            pass
        elif key in notes:
            pass
        elif key + ".md" in notes:
            key += ".md"
        elif posixpath.join(key, "index.md") in notes:
            key = posixpath.join(key, "index.md")
        else:
            # Keep pre-existing unresolved links visible to Twiki's target audit.
            return target
    # The pinned engine serves HTML attachments but excludes standalone CSVs.
    # Use a small table/download page while retaining the original bytes.
    if key in assets and key.lower().endswith(".csv"):
        key += ".html"
    relative = posixpath.relpath(key, posixpath.dirname(note) or ".")
    result = quote(relative, safe="/.-_~")
    return result + ("?" + url.query if url.query else "") + ("#" + url.fragment if url.fragment else "")


def transform(source: str, note: str, notes: set[str], assets: set[str]) -> str:
    def markdown(match):
        raw = match["target"]
        wrapped = raw.startswith("<") and raw.endswith(">")
        target = rewrite_target(raw[1:-1] if wrapped else raw, note, notes, assets)
        if wrapped:
            target = f"<{target}>"
        return f"{match['bang']}[{match['text']}]({target}{match['title'] or ''})"

    def html(match):
        double = match["dval"] is not None
        target = rewrite_target(match["dval"] if double else match["sval"], note, notes, assets)
        delimiter = '"' if double else "'"
        return f"{match['attr']}{delimiter}{target}{delimiter}"

    result = []
    fence = None
    display_math = False
    for line in callouts(source).splitlines(keepends=True):
        # Fences can appear inside generated blockquotes or list items.
        content = re.sub(r"^(?:\s*> ?)+", "", line)
        fm = FENCE.match(content)
        if fm:
            token = fm[1]
            if fence is None:
                fence = token
            elif token[0] == fence[0] and len(token) >= len(fence):
                fence = None
            result.append(line)
        elif fence:
            result.append(line)
        else:
            if content.strip() == "$$":
                display_math = not display_math
            elif display_math:
                # Legacy notes contain three backslashes at line endings. MathJax
                # tolerated these; KaTeX requires the two-backslash line break.
                line = re.sub(r"(?<!\\)\\{3}(?=\r?$)", lambda _: "\\\\", line, flags=re.M)
            result.append(_HTML_ATTR_RE.sub(html, _MD_LINK_RE.sub(markdown, line)))
    return "".join(result)


def digest(file: Path) -> str:
    with file.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def csv_page(file: Path) -> str:
    payload = file.read_bytes()
    rows = list(csv.reader(io.StringIO(payload.decode("utf-8-sig"))))
    filename = html.escape(file.name, quote=True)
    body = "".join(
        "<tr>" + "".join(f"<td>{html.escape(cell)}</td>" for cell in row) + "</tr>"
        for row in rows
    )
    encoded = base64.b64encode(payload).decode("ascii")
    return (
        '<!doctype html><html lang="en"><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1">'
        f'<title>{filename}</title><h1>{filename}</h1>'
        f'<p><a download="{filename}" href="data:text/csv;base64,{encoded}">Download original CSV</a></p>'
        f'<table border="1"><tbody>{body}</tbody></table></html>\n'
    )


def slug(key: str) -> str:
    key = re.sub(r"\s", "-", key).replace("&", "-and-").replace("%", "-percent")
    return key.replace("?", "").replace("#", "")


def prepare() -> None:
    source = ROOT / "src/content/cca"
    output = ROOT / ".twiki/content"
    legacy = Path(os.environ.get("CCA_LEGACY_DOCS", "/home/jding/PycharmProjects/cca/docs"))
    manifest = json.loads((ROOT / "scripts/port/r2_manifest.json").read_text())
    notes = {f.relative_to(source).as_posix(): f for f in source.rglob("*.md")}
    assets = {entry["key"] for entry in manifest}
    output.mkdir(parents=True, exist_ok=True)
    # Twiki's offline target checker discovers files through Git even in filesystem
    # mode. An empty, isolated repository makes ignored generated inputs visible
    # as untracked files, without storing copies in Git objects or changing CCA.
    if not (output / ".git").exists():
        subprocess.run(["git", "init", "--quiet", str(output)], check=True)
    hashes = []
    csv_wrappers = set()
    for entry in manifest:
        key = entry["key"]
        if key.startswith("/") or ".." in Path(key).parts or "\\" in key:
            raise ValueError(f"Unsafe asset key: {key}")
        original, destination = legacy / key, output / key
        if not original.is_file():
            raise FileNotFoundError(f"Missing attachment: {original}; set CCA_LEGACY_DOCS")
        if original.stat().st_size != entry["size"]:
            raise ValueError(f"Attachment size differs from the port manifest: {key}")
        destination.parent.mkdir(parents=True, exist_ok=True)
        original_hash = digest(original)
        if not destination.is_file() or digest(destination) != original_hash:
            shutil.copyfile(original, destination)
        if digest(destination) != original_hash:
            raise ValueError(f"Attachment checksum mismatch: {key}")
        hashes.append({"key": key, "size": entry["size"], "sha256": original_hash})
        if key.lower().endswith(".csv"):
            wrapper = key + ".html"
            csv_wrappers.add(wrapper)
            page = csv_page(original)
            destination = output / wrapper
            if not destination.exists() or destination.read_text() != page:
                destination.write_text(page)
    changed = []
    interactive = []
    for key, original in sorted(notes.items()):
        text = original.read_text()
        converted = transform(text, key, set(notes), assets)
        destination = output / key
        destination.parent.mkdir(parents=True, exist_ok=True)
        if not destination.exists() or destination.read_text() != converted:
            destination.write_text(converted)
        if converted != text:
            changed.append(key)
        for feature in ["vegalite", "kotlin", "mermaid"]:
            if re.search(r"```\s*" + feature + r"\b", text):
                interactive.append({"note": key, "feature": feature})
    expected = set(notes) | assets | csv_wrappers
    for file in output.rglob("*"):
        relative = file.relative_to(output)
        if file.is_file() and relative.parts[0] != ".git" and relative.as_posix() not in expected:
            file.unlink()
    routes = []
    for key in sorted(notes):
        old = key.removesuffix(".md")
        old = "" if old == "index" else old.removesuffix("/index")
        routes.append({"source": key, "old": "/" + old + ("/" if old else ""), "new": "/" + slug(old)})
    report = {
        "notes": len(notes), "assets": len(assets),
        "assetBytes": sum(entry["size"] for entry in manifest),
        "convertedNotes": changed, "interactive": interactive,
        "routes": routes, "attachments": hashes,
        "csvWrappers": sorted(csv_wrappers),
        "attachmentRoutes": [
            {"old": "/files/" + key, "new": "/" + slug(key + ".html" if key.lower().endswith(".csv") else key)}
            for key in sorted(assets)
        ],
    }
    (ROOT / ".twiki/migration-report.json").write_text(json.dumps(report, indent=2) + "\n")
    print(f"Prepared {len(notes)} notes and {len(assets)} checksum-verified attachments; {len(changed)} compatibility conversions.")


if __name__ == "__main__":
    prepare()
