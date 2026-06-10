import { uniqueSlug } from '$lib/content/slug';
import { deriveTitle, keyFromPath, naturalCompare, routeFromKey } from '$lib/content/utils';
import type { SearchDoc } from '$lib/search/types';

export type Section = { heading?: string; anchor?: string; lines: string[] };

const FENCE_RE = /^\s*(```|~~~)/;
const HEADING_RE = /^(#{2,4})\s+(.+?)\s*#*\s*$/;

/** Build section-level search documents for every raw markdown module. */
export function buildSearchDocs(rawModules: Record<string, string>): SearchDoc[] {
	const sourcePaths = Object.keys(rawModules).sort(naturalCompare);
	const docs: SearchDoc[] = [];
	for (const sourcePath of sourcePaths) {
		const raw = rawModules[sourcePath];
		const key = keyFromPath(sourcePath);
		const name = key.split('/').pop() ?? key;
		const route = routeFromKey(key);
		const page = deriveTitle(raw, name);
		for (const section of splitSections(raw)) {
			const body = stripMarkdown(section.lines.join('\n'));
			if (!body && !section.heading) continue; // empty preamble
			docs.push({
				id: docs.length,
				route,
				page,
				heading: section.heading,
				anchor: section.anchor,
				body
			});
		}
	}
	return docs;
}

/**
 * Split a raw markdown file into a preamble plus one section per h2/h3.
 * h4 headings stay inside their parent section but still consume a slug, so
 * per-page de-duplication matches the runtime `headingAnchors` enhancement
 * (which slugs h2–h4 in document order). Fenced code and `$$` display-math
 * blocks are dropped entirely.
 */
export function splitSections(raw: string): Section[] {
	const body = raw.replace(/^---\n[\s\S]*?\n---\n?/, '');
	const used = new Set<string>();
	const sections: Section[] = [{ lines: [] }];
	let inFence = false;
	let inMath = false;

	for (const line of body.split('\n')) {
		if (FENCE_RE.test(line)) {
			inFence = !inFence;
			continue;
		}
		if (inFence) continue;

		const trimmed = line.trim();
		// Multi-line $$ blocks toggle; self-contained `$$…$$` lines are left for
		// stripMarkdown's regex instead.
		if (trimmed.startsWith('$$') && !(trimmed.length > 2 && trimmed.endsWith('$$'))) {
			inMath = !inMath;
			continue;
		}
		if (inMath) continue;

		const m = line.match(HEADING_RE);
		if (m) {
			const text = stripHeadingText(m[2]);
			const anchor = uniqueSlug(text, used);
			if (m[1].length <= 3) {
				sections.push({ heading: text, anchor, lines: [] });
			} else {
				// h4: indexed as part of the current section's body.
				sections[sections.length - 1].lines.push(text);
			}
			continue;
		}
		sections[sections.length - 1].lines.push(line);
	}
	return sections;
}

/** Heading text as the browser would render it (slug input must match). */
function stripHeadingText(text: string): string {
	return text
		.replace(/\{:[^}]*\}\s*$/, '')
		.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/[*_~`]+/g, '')
		.trim();
}

/**
 * Reduce markdown to plain text for indexing. Regex-based and total: malformed
 * input degrades to leftover syntax noise, never a throw. Fenced code and
 * multi-line math never reach here (dropped by splitSections).
 */
export function stripMarkdown(text: string): string {
	return text
		.replace(/<!--[\s\S]*?-->/g, ' ')
		.replace(/\$\$.*?\$\$/g, ' ')
		.replace(/\$[^$\n]+\$/g, ' ')
		.replace(/^[ \t]*(?:!!!|\?\?\?\+?|===)[ \t]*[\w-]*[ \t]*/gm, '')
		.replace(/\{:[^}]*\}/g, ' ')
		.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/<[^>\n]+>/g, ' ')
		.replace(/^[ \t]{0,3}#{1,6}[ \t]+/gm, ' ')
		.replace(/^[ \t]*>[ \t]?/gm, ' ')
		.replace(/^[ \t]*[-*+][ \t]+/gm, ' ')
		.replace(/^[ \t]*\d+\.[ \t]+/gm, ' ')
		.replace(/^[ \t]*\|?[ \t:|-]+\|[ \t:|-]*$/gm, ' ')
		.replace(/\|/g, ' ')
		.replace(/[*_~`]+/g, '')
		.replace(/\s+/g, ' ')
		.trim();
}
