# Local Twiki migration

`local.ts` prepares a disposable vault and runs the pinned Twiki CLI. The root
configuration points to authored notes; the wrapper overrides the engine's
content directory with `.twiki/content/`. Public publication and the absence of
a `DB` binding disable authentication locally.

## Compatibility conversions

- MkDocs `!!!`, `???`, and `???+` blocks become Obsidian callouts, preserving
  nesting and expanded/collapsed state.
- Markdown and HTML links to `/files/...` become relative attachment links.
  Site-root page links resolve to source Markdown files.
- Malformed three-backslash display-math line breaks become valid two-backslash
  breaks in the generated copy.
- PDFs and images use native Twiki attachments. The pinned release excludes CSV
  files, so three datasets get HTML table pages with downloads containing the
  exact original CSV bytes.

Generated notes preserve existing folders, filenames, prose, and external embeds.
The vault has an empty Git repository because Twiki's offline target checker uses
Git discovery even in filesystem mode. Files remain untracked there; no content
history or Git objects are created.

`.twiki/migration-report.json` records note routes, attachment routes, source
hashes, compatibility conversions, and interactive-feature locations. Note routes
retain casing and generally lose their trailing slash. Attachment routes lose
`/files/`; CSV links end in `.csv.html`. These mappings are local, not production
redirects.

## Remaining gaps

- Four Vega-Lite charts across two Economics notes render as source code in
  Twiki 0.1.1. Their specifications remain intact.
- Two Kotlin examples render as highlighted code, without executable playgrounds.
- The local asset server returns a complete PDF with HTTP 200 for a byte-range
  request. Full downloads are checksum-verified; partial-transfer parity is
  deferred until the production serving design is chosen.
- The homepage's production `print_page.html` link has no Twiki equivalent; its
  external URL remains for review.
- Legacy theme JavaScript, CSS, and favicon files are restored for inventory
  verification but excluded from Twiki's published attachments.
- Navigation uses the pinned release's Wisconsin-style course switcher. More
  general navigation settings exist in the newer local Twiki checkout but are
  unavailable in the published 0.1.1 package.

Google auth, manually re-adding the allowlist, and production cutover are deferred.
