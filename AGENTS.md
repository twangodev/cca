# CCA

California Crosspoint Academy course archive, published with the shared Twiki
engine. This repository owns content and site configuration, not a Svelte app.

- Academic files live under `content/<course>/`. `content/index.md` is the homepage;
  the root README links to it.
- School-year membership is explicit in `twiki.config.json`. Preserve course
  folder names and URLs when changing navigation groups.
- Preserve original handwritten work, PDFs, photos, and datasets. Conversion to
  Markdown is selective; do not bulk-rewrite or delete originals unless asked.
- Use ordinary Markdown, Obsidian callouts, and local attachment links. Keep
  folder index pages useful and connect related notes with links.
- Publishing code belongs in `twangodev/twiki`, locally at `../twiki`. Follow its
  AGENTS.md when changing the engine. Never patch installed/generated sources.
- `.twiki/` and `node_modules/` are generated and must not be committed.
- Run `bun run check` and `bun run build` before committing publishing changes.
- Use incremental Conventional Commits. Do not push unless explicitly requested.
