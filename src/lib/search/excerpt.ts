export type ExcerptSegment = { text: string; match: boolean };

const EXCERPT_WIDTH = 160;

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Cut a window of `width` chars around the first matched term and split it
 * into plain/match segments. Matching is word-prefix-based to mirror
 * MiniSearch's `prefix: true` queries. Falls back to the start of the body
 * when nothing matches.
 */
export function excerptSegments(
	body: string,
	terms: string[],
	width = EXCERPT_WIDTH
): ExcerptSegment[] {
	const valid = terms.filter((t) => /\w/.test(t));
	const alts = valid.map(escapeRegExp).join('|');

	let start = 0;
	if (alts) {
		const first = new RegExp(`\\b(?:${alts})\\w*`, 'i').exec(body);
		if (first && first.index > width / 2) start = first.index - Math.floor(width / 3);
	}

	let window = body.slice(start, start + width);
	if (start > 0) window = `…${window}`;
	if (start + width < body.length) window = `${window}…`;

	if (!alts) return [{ text: window, match: false }];

	const matchRe = new RegExp(`^(?:${alts})\\w*$`, 'i');
	return window
		.split(new RegExp(`\\b((?:${alts})\\w*)`, 'gi'))
		.filter((part) => part.length > 0)
		.map((part) => ({ text: part, match: matchRe.test(part) }));
}
