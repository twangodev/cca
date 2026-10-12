# CCA Guide

Course notes, calculators, and reference material for California Crosspoint Academy.
The local preview uses the shared Twiki checkout at `../twiki`, including
configurable school-year grouping. Authored Markdown and course organization
remain in `src/content/cca/`.

## Local Twiki preview

Requires Bun 1.4+, Node 22.12+, Python 3.11+, and Git.

```sh
bun install --cwd ../twiki --frozen-lockfile
bun install --frozen-lockfile
bun run dev
```

Set `CCA_TWIKI_ENGINE` if the Twiki checkout is elsewhere. CCA's existing registry
dependency remains pinned to `@twango/twiki@0.1.1` for the production workflow;
the local wrapper uses the shared checkout until this feature is released.

`twiki.config.json` assigns all 23 courses to Senior, Junior, Sophomore, Freshman,
Grade 8, Grade 7, and Grade 6 groups. Edit the ordered `site.navigation.grouping`
rules to change group labels or membership; no folder renaming is needed.

Development binds to `127.0.0.1:5173` and requires no login. To test the Cloudflare
build and search index:

```sh
bun run build
bun run preview
# http://127.0.0.1:4175
```

Preview uses local Workers only. Override its port with
`bun run preview -- --port 4180`.

Before each command, `scripts/twiki/prepare.py` generates compatible notes and
restores attachments under `.twiki/content/`. Source notes, the legacy repository,
and R2 remain untouched. Everything under `.twiki/` is disposable.

The attachment source defaults to `/home/jding/PycharmProjects/cca/docs`. On
another machine, set `CCA_LEGACY_DOCS` to a copy of that directory. Assets must
match their manifest sizes; restored copies are SHA-256 verified. Missing assets
stop preparation rather than producing a partial site.

## Validation

```sh
bun run test:twiki
bun run check
bun run test
# While bun run preview is running:
bun run test:twiki:browser
```

Twiki's complete check needs Lychee 0.24.2 on `PATH` (or the `LYCHEE` environment
variable) and Playwright Chromium. After preparing the engine, install Chromium
with `bun run twiki exec -- x playwright install chromium`.

See [migration notes](scripts/twiki/README.md) for compatibility details and
remaining gaps. `.twiki/migration-report.json` records routes and asset hashes.

## Existing production application

The existing production workflow still builds and deploys the legacy SvelteKit
application. Its code and dependencies remain available during this local-only
migration: `bun run legacy:dev`, `bun run legacy:check`, and
`bun run legacy:build`. Twiki has no auth database or production Cloudflare
configuration; the local wrapper has no deploy command.

Google auth, manually rebuilding the small allowlist, content reorganization,
and production cutover follow after reviewing the local preview.
