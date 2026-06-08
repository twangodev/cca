# Content port scripts (`scripts/port/`)

Reusable Python scripts that port the MkDocs/Material site at
`/home/jding/PycharmProjects/cca` into this SvelteKit repo.

These scripts only ever **read** the source repo; they never mutate it.

- **Source**: `/home/jding/PycharmProjects/cca` (markdown + assets under `docs/`)
- **Destination content**: `src/content/cca/<docs-relative-path>` (markdown only)
- **Assets**: every non-markdown file goes to Cloudflare R2; references in the
  markdown are rewritten to `/files/<docs-relative-key>`.

No third-party packages are required for the content port, the manifest, or the
history replay (stdlib + `git` only). `boto3` is needed **only** to run the R2
upload (`pip install boto3`). Python 3.11+ is required (the markdown link parser
uses possessive quantifiers).

## Files

| File                   | What it does                                                                          |
| ---------------------- | ------------------------------------------------------------------------------------- |
| `port_lib.py`          | Shared transform: `.md`-only relocation + asset-link rewrite. Imported by the others. |
| `port_content.py`      | Ports the current `docs/` tree into `src/content/cca/`.                               |
| `build_r2_manifest.py` | Walks `docs/` for non-`.md` assets, writes `r2_manifest.json`.                        |
| `upload_r2.py`         | Uploads manifest assets to R2 (S3 API via boto3). Not run here.                       |
| `replay_history.py`    | Recreates the authoring git history in a target repo.                                 |
| `r2_manifest.json`     | Generated manifest (committed).                                                       |

## The transform (contract)

Implemented once in `port_lib.transform_markdown`:

- **Only `.md` files** are copied; directory structure + casing are preserved
  1:1 (`docs/AP-Calculus-AB/limits.md` → `src/content/cca/AP-Calculus-AB/limits.md`).
- Every reference to a **local non-`.md` asset** (pdf/jpg/png/gif/webp/svg/csv/
  zip/ico/mp4/mov/… — anything that isn't `.md`/external/anchor/mailto) is
  rewritten to `/files/<docs-relative-key>`. The key is the asset path resolved
  against the markdown file's own directory, then expressed relative to `docs/`.
  - Example: in `Precalculus-Honors/ch1.md`, `assets/ws1.jpg` →
    `/files/Precalculus-Honors/assets/ws1.jpg`.
  - `../assets/x.png` resolves up one directory before becoming a key.
- Rewrites apply to markdown `![..](..)` / `[..](..)` **and** raw-HTML
  `src=`/`href=`/`data=` (covers `<img>`, `<a>`, `<embed>`, `<object>`,
  `<source>`, `<video>`, `<audio>`, …).
- **Left untouched**: external URLs (`http`/`https`/`//`), anchors (`#…`),
  `mailto:`/`tel:`/`data:`, links to other `.md` pages (slug resolution is a
  later step), and all MkDocs/Material syntax (admonitions, `$…$`/`$$`,
  `attr_list`, fenced code, mermaid/vegalite/kotlin, Desmos `<iframe>`, the 3
  YAML-frontmatter files). Everything except rewritten targets is byte-for-byte
  identical to the source.

## Usage

### 1. Port content

```sh
python3 scripts/port/port_content.py
# options:
#   --source /home/jding/PycharmProjects/cca   (source repo root)
#   --dest   <repo>/src/content/cca            (destination)
#   --no-clean                                  (keep existing .md files)
#   --quiet
```

Idempotent. By default it removes existing `.md` files under the destination
first so source deletions propagate.

### 2. Build the R2 manifest

```sh
python3 scripts/port/build_r2_manifest.py
# -> writes scripts/port/r2_manifest.json and prints count/size/by-extension
```

Each entry: `{ local_path, key, size, content_type }`. Pure site-config/nav
files (`docs/.pages`, `docs/CNAME`) are excluded; everything else non-`.md`
(including the theme `javascripts/*.js` and `stylesheets/*.css`) is included.

### 3. Upload to R2 (requires boto3; not run here)

```sh
pip install boto3
export R2_ACCOUNT_ID=...        R2_ACCESS_KEY_ID=...
export R2_SECRET_ACCESS_KEY=... R2_BUCKET=cca-files
# optional: R2_ENDPOINT, R2_KEY_PREFIX

python3 scripts/port/upload_r2.py --dry-run     # preview
python3 scripts/port/upload_r2.py               # upload (skips same-size existing)
python3 scripts/port/upload_r2.py --overwrite   # force re-upload
```

Each object is stored under its manifest `key` with the correct `Content-Type`
(PDFs/images serve inline), so `/files/<key>` resolves when the bucket is served
from that route.

### 4. Replay the authoring history (dry-run by default target is scratch)

```sh
# Dry run — computes the plan, creates NO commits:
python3 scripts/port/replay_history.py --dry-run --fresh-clone

# Materialize into a scratch target repo:
python3 scripts/port/replay_history.py --fresh-target
# options:
#   --source-url   /home/jding/PycharmProjects/cca   (cloned, never mutated)
#   --source-clone /tmp/cca-src
#   --target       /tmp/cca-replay-test
#   --fresh-clone / --fresh-target / --limit N
```

It clones the source with `git clone --no-local`, enumerates non-merge commits
oldest→newest that touched at least one `docs/**/*.md` file (excluding
`dependabot[bot]` and config-only commits), re-applies the port transform per
commit, and creates a clean single-root linear history attributed to each
commit's original author **and** committer identities + dates (both set
explicitly so nothing stamps as "now"). No-op commits are skipped.

> Do **not** point `--target` at this repo's real history; it is meant to build
> a fresh content history in a separate location.
