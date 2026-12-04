# CCA

California Crosspoint Academy course archive, published with the shared Twiki
engine. This repository owns content and site configuration, not a Svelte app.

- Academic files live under `content/<course>/`. `content/index.md` is the homepage;
  the root README links to it.
- School-year membership is explicit in `twiki.config.json`. Preserve course
  folder names and URLs when changing navigation groups.
- Convert documents using the Wisconsin workflow below. Preserve personal work,
  remarks, citations, and original attachments while reviewing conversions.
- Use ordinary Markdown, Obsidian callouts, and local attachment links. Keep
  folder index pages useful and connect related notes with links.
- Publishing code belongs in `twangodev/twiki`, locally at `../twiki`. Follow its
  AGENTS.md when changing the engine. Never patch installed/generated sources.
- `build/twiki/`, legacy `.twiki/`, and `node_modules/` are generated and must not be committed.
- Run `bun run check` and `bun run build` before committing publishing changes.
- Use incremental Conventional Commits. Do not push unless explicitly requested.

## Document conversion

- Text-dense handouts, worksheets, and exams: extract with MinerU, then review
  against every source page and file readable Markdown with useful headings.
- Handwriting, slides, and visual pages: read the original directly. MinerU can
  supply figure crops, but do not file its raw OCR or invent missing text.
- Audio: use `uvx --from cohere-transcribe-cli cohere recording.m4a -o /tmp/recording.txt`;
  turn the transcript into notes rather than publishing the raw transcript.
- Reuse the existing Wisconsin MinerU environment at `../wisconsin/.venv/bin/`.
  Keep extraction output, manifests, debug files, and temporary scripts in `/tmp/`;
  conversion tooling is independent of the Twiki publishing package.
- For batches, share one local MinerU vLLM model across document jobs. Start with
  two workers, validate expected page counts and nonempty output, and stop only
  the services this task started when finished.
- Place new material in `homework/`, `exams/`, or a descriptive subject folder.
  Keep existing course paths stable. Separate assignment questions from student
  solutions; preserve original answers and label substantive corrections.
- Write readable problem text, tables, equations, and solution steps directly in
  Markdown and LaTeX. Reconstruct graphs and mathematical diagrams as linked SVGs
  from stated functions, exact source data, or clearly labeled qualitative
  schematics; preserve labels, units, marked points, and original answer errors.
  Label corrections explicitly. Keep generators and preview renders in `/tmp/`.
  Use source crops only when their information cannot be recovered faithfully or
  the original image itself matters, such as photographs and artwork.
- Name referenced figures descriptively under the note's `assets/`.
  Use Obsidian wikilinks, link from the course README and the relevant hub, and
  connect related notes. Merge with existing material instead of duplicating it.
- Do not delete originals during extraction. Review content and all links before
  any later removal; preserve printable PDFs and functional datasets.
