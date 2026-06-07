---
title: Sample Docs Home
description: Landing page for the sample content used to exercise the render pipeline.
---

# Sample Documentation

This folder exercises every part of the MkDocs/Material markdown render pipeline.
It is **not** production content — the real ~569 pages land under
`src/content/cca/` (produced by a sibling porter). The production glob targets
`cca`; flip `CONTENT_ROOT` and the globs in `src/lib/content/index.ts` to
`_samples` to preview these.

## Sections

- [Getting Started](/getting-started/) — admonitions, math, code, images, Mermaid.
- [Embeds](/embeds/) — Mermaid, Vega-Lite, Desmos, Kotlin Playground.

!!! note "Heads up"
    The links above only resolve when the glob points at `_samples`.
