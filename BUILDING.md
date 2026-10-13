# Publishing the archive

CCA is a content repository. Notes, PDFs, photos, and datasets live under
`content/`; `twiki.config.json` owns branding and school-year navigation. The
publishing application lives in the shared Twiki repository.

```sh
bun install --frozen-lockfile
bun run dev
bun run check
bun run build
bun run preview
```

Use Bun 1.4+ and Node 22.12+. Development binds to localhost; the Cloudflare
preview is at `http://127.0.0.1:4175` and requires no login.

The dependency uses a standard `file:../twiki` local dependency while school-year
grouping is local to the shared engine. Run
`bun install --cwd ../twiki --frozen-lockfile` if its dependencies are missing. Once grouping is published,
replace the local dependency with an exact registry version and regenerate `bun.lock`.

Twiki checks need Lychee 0.24.2 on PATH or the `LYCHEE` environment variable, and
Playwright Chromium. Generated engine, caches, and builds belong under `.twiki/`
and are disposable. Edit source content directly; no CCA preparation scripts are
required. The former SvelteKit app and deployment workflow have been removed.
Production authentication and deployment remain a later step.

Original PDFs and handwritten scans remain linked for printing and provenance.
Reviewed documents become Markdown and linked figure crops; their original files
remain recoverable in Git history and the legacy archive. Useful print artifacts
and functional datasets are retained and labeled. The three CSVs
also have HTML table/download pages because the current engine does not publish
standalone CSV attachments. Their original CSV files remain beside those pages.

Document conversion follows the Wisconsin approach: MinerU extraction and figure
crops, followed by review, Markdown cleanup, and links from course READMEs and
subject hubs. Read handwriting directly when OCR mixes columns or invents text.
The existing Wisconsin Python environment supplies MinerU; extraction tools are
not CCA publishing dependencies. See `AGENTS.md` for routing and filing rules.

Vega-Lite specifications remain available as source, with static diagrams for the
Economics assignments. Kotlin examples remain source code pending shared
interactive-rendering support. Local PDF range requests currently return the
complete file. External Desmos embeds remain intact.
