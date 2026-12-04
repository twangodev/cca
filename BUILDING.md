# Publishing the archive

CCA is a content repository. Notes, PDFs, photos, and datasets live under
`content/`; `twiki.config.json` owns branding and school-year navigation. The
publishing application comes from the exact Twiki release pinned in `package.json`.

## Local development

```sh
bun install --frozen-lockfile
bun run dev
bun run check
bun run build
bun run preview
```

Use Bun 1.4+ and Node 22.12+. Development binds to localhost. The Cloudflare
preview serves the build at `http://127.0.0.1:4175`. Twiki discovers content
through Git, so stage new notes and attachments to include them in local builds.

The checks use Lychee 0.24.2 on PATH or via `LYCHEE`. The full `bun run check`
also uses Playwright Chromium. Twiki generates its runtime and output under
`build/twiki/`.

## Production

The archive is configured for public access at `https://cca.twango.dev`. The
`cca` Worker serves notes and attachments using Cloudflare Workers Static Assets.
The full archive build with Twiki 0.11.1 exceeds the 20,000-file Workers Free
limit. See [Cloudflare's Workers limits](https://developers.cloudflare.com/workers/platform/limits/#static-assets).

The GitHub Actions workflow checks links, builds the archive, and deploys from
`main`. It reads `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` from the
`production` environment. It confirms the custom domain points to the `cca`
Worker and disables alternate `workers.dev` and preview URLs before the upload.

For a manual deployment, provide those variables in the shell environment and
match the Cloudflare routing settings in `twiki.config.json`.

```sh
bun run check:links
bun run build
bun run deploy
```

## Archive content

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
