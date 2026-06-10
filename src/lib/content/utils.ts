/**
 * Natural ("human") comparison so "Chapter 2" sorts before "Chapter 10".
 * Uses Intl.Collator with numeric collation, case-insensitive, then a stable
 * tiebreak on the raw strings.
 */
const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

export function naturalCompare(a: string, b: string): number {
	const byName = collator.compare(a, b);
	if (byName !== 0) return byName;
	return a < b ? -1 : a > b ? 1 : 0;
}

/**
 * Prettify a path segment into a human title (fallback when no frontmatter /
 * H1). Replaces separators with spaces and title-cases words, but preserves
 * tokens that already look intentional (e.g. acronyms, "AP", numbers).
 *   `ap-gov-score-calculator` -> `Ap Gov Score Calculator`
 *   `AP-United-States`        -> `AP United States`
 */
export function prettifySegment(segment: string): string {
	return segment
		.replace(/[-_]+/g, ' ')
		.replace(/\s+/g, ' ')
		.trim()
		.split(' ')
		.map((word) => {
			if (word.length === 0) return word;
			// Keep already-uppercase tokens (acronyms) and mixed-case tokens as-is.
			if (word === word.toUpperCase()) return word;
			if (word !== word.toLowerCase()) return word;
			return word.charAt(0).toUpperCase() + word.slice(1);
		})
		.join(' ');
}

/**
 * Derive a display title from raw markdown source.
 * Priority: frontmatter `title` -> first ATX H1 (`# ...`) -> prettified filename.
 *
 * @param raw   raw markdown file source
 * @param name  filename without extension (last path segment)
 */
export function deriveTitle(raw: string, name: string): string {
	const fromFrontmatter = extractFrontmatterTitle(raw);
	if (fromFrontmatter) return fromFrontmatter;

	const fromHeading = extractFirstH1(stripFrontmatter(raw));
	if (fromHeading) return fromHeading;

	if (name === 'index') return 'Overview';
	return prettifySegment(name);
}

/** Pull a `title:` value out of YAML frontmatter (simple, quote-aware). */
function extractFrontmatterTitle(raw: string): string | undefined {
	const fm = raw.match(/^---\n([\s\S]*?)\n---/);
	if (!fm) return undefined;
	const line = fm[1].split('\n').find((l) => /^title\s*:/.test(l));
	if (!line) return undefined;
	let value = line.replace(/^title\s*:/, '').trim();
	// Strip surrounding quotes.
	if (
		(value.startsWith('"') && value.endsWith('"')) ||
		(value.startsWith("'") && value.endsWith("'"))
	) {
		value = value.slice(1, -1);
	}
	return value || undefined;
}

function stripFrontmatter(raw: string): string {
	return raw.replace(/^---\n[\s\S]*?\n---\n?/, '');
}

/** First ATX H1, with inline markdown emphasis/links stripped to plain text. */
function extractFirstH1(body: string): string | undefined {
	const lines = body.split('\n');
	let inFence = false;
	for (const line of lines) {
		if (/^\s*(```|~~~)/.test(line)) {
			inFence = !inFence;
			continue;
		}
		if (inFence) continue;
		const m = line.match(/^#\s+(.+?)\s*#*\s*$/);
		if (m) return stripInlineMarkdown(m[1]);
	}
	return undefined;
}

function stripInlineMarkdown(text: string): string {
	return text
		.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1') // images -> alt
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // links -> text
		.replace(/[*_~`]+/g, '') // emphasis / code ticks
		.trim();
}

/**
 * Root prefix for content source paths. `import.meta.glob` in
 * `src/lib/content/index.ts` and `src/lib/server/search/index.ts` must use
 * this value as a string literal; this constant only drives prefix stripping.
 */
export const CONTENT_ROOT = '/src/content/cca/';

/**
 * Map a source path to its docs-relative key.
 * `/src/content/cca/AP-Foo/bar.md` -> `AP-Foo/bar`
 */
export function keyFromPath(path: string): string {
	return path.slice(CONTENT_ROOT.length).replace(/\.md$/, '');
}

/**
 * Map a docs-relative key to its public route (directory-style, trailing slash,
 * casing preserved). `index` files map to their folder.
 *   `AP-Foo/bar`   -> `/AP-Foo/bar/`
 *   `AP-Foo/index` -> `/AP-Foo/`
 *   `index`        -> `/`
 */
export function routeFromKey(key: string): string {
	if (key === 'index') return '/';
	if (key.endsWith('/index')) return `/${key.slice(0, -'/index'.length)}/`;
	return `/${key}/`;
}
