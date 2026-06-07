/**
 * MkDocs / Material for MkDocs admonition + collapsible-details preprocessor.
 *
 * Material's admonition syntax is indentation-delimited and does NOT survive a
 * raw CommonMark parse (the marker line lazily merges into the first body
 * paragraph, and subsequent indented blocks degrade into code blocks). So we
 * rewrite admonition blocks into GitHub-style blockquotes *before* mdsvex parses
 * the markdown — blockquote bodies are parsed as real markdown, which preserves
 * nested lists, emphasis, code, math, etc. A companion remark plugin
 * (`remark-admonitions.js`) then turns the marked blockquotes into callout /
 * <details> markup.
 *
 *   !!! note "Title"        ->  > [!ADMONITION kind="note" title="Title"]
 *       body...             ->  > body...
 *
 *   ??? note "Title"        ->  collapsible (details, closed)
 *   ???+ note "Title"       ->  collapsible (details, open)
 *
 * The marker on the first blockquote line carries the kind, the title (if any),
 * and whether the block is collapsible / open.
 *
 * @param {string} src raw markdown source
 * @returns {string} markdown with admonitions rewritten to marked blockquotes
 */
export function transformAdmonitions(src) {
	const lines = src.split('\n');
	/** @type {string[]} */
	const out = [];

	// `!!!` = static admonition, `???` = collapsible, `???+` = collapsible open.
	// Capture: markers, optional kind word(s), optional quoted title.
	const markerRe = /^(?<indent>\s*)(?<marker>!!!|\?\?\?\+|\?\?\?)\s+(?<rest>.*)$/;

	let i = 0;
	while (i < lines.length) {
		const line = lines[i];
		const m = line.match(markerRe);
		if (!m || !m.groups) {
			out.push(line);
			i++;
			continue;
		}

		const baseIndent = m.groups.indent.length;
		const marker = m.groups.marker;
		const rest = m.groups.rest.trim();

		// Parse "<kind...> \"Title\"" — kind is the leading word(s), title is the
		// trailing quoted string (Material allows an empty title: `!!! note ""`).
		const titleMatch = rest.match(/^(?<kind>[^"]*?)\s*"(?<title>.*)"\s*$/);
		let kind = '';
		/** @type {string | null} */
		let title = null;
		if (titleMatch && titleMatch.groups) {
			kind = titleMatch.groups.kind.trim();
			title = titleMatch.groups.title;
		} else {
			kind = rest.trim();
		}
		if (!kind) kind = 'note';
		// Material allows multiple space-separated qualifiers (e.g. `note inline`);
		// the first token is the semantic kind, the rest are style qualifiers.
		const kindToken = kind.split(/\s+/)[0].toLowerCase();

		const collapsible = marker.startsWith('???');
		const open = marker === '???+';

		// Collect the indented body. A body line belongs to this admonition if it
		// is blank or indented deeper than the marker.
		/** @type {string[]} */
		const body = [];
		let j = i + 1;
		for (; j < lines.length; j++) {
			const bl = lines[j];
			if (bl.trim() === '') {
				body.push('');
				continue;
			}
			const indent = bl.length - bl.trimStart().length;
			if (indent > baseIndent) {
				body.push(bl);
			} else {
				break;
			}
		}

		// Drop trailing blank lines inside the captured body.
		while (body.length && body[body.length - 1] === '') body.pop();

		// Dedent the body by the common minimum indent (Material uses 4 spaces, but
		// be lenient).
		const minIndent = body
			.filter((l) => l.trim() !== '')
			.reduce((min, l) => Math.min(min, l.length - l.trimStart().length), Infinity);
		const dedent = Number.isFinite(minIndent) ? minIndent : 0;
		const dedented = body.map((l) => (l.trim() === '' ? '' : l.slice(dedent)));

		// Emit the marked blockquote.
		const attrs = [`kind="${escapeAttr(kindToken)}"`];
		if (title !== null) attrs.push(`title="${escapeAttr(title)}"`);
		if (collapsible) attrs.push('collapsible="true"');
		if (open) attrs.push('open="true"');

		const pad = ' '.repeat(baseIndent);
		out.push(`${pad}> [!ADMONITION ${attrs.join(' ')}]`);
		for (const bl of dedented) {
			out.push(bl === '' ? `${pad}>` : `${pad}> ${bl}`);
		}
		// Ensure a blank line terminates the blockquote so following content is
		// not lazily absorbed.
		out.push('');

		i = j;
	}

	return out.join('\n');
}

/**
 * @param {string} value
 * @returns {string}
 */
function escapeAttr(value) {
	return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}
