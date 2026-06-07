/**
 * String-level normalizer for MkDocs/Material-style display math.
 *
 * The docs use Python-Markdown + pymdownx.arithmatex, which is liberal about
 * where `$$…$$` may appear: on its own line, as a whole paragraph, at the end of
 * a sentence, or mid-paragraph. Our build uses `remark-math@3`, whose tokenizers
 * are stricter:
 *
 *   - The BLOCK tokenizer only recognizes a `$$` fence when the fence sits on its
 *     own line (content on the following lines, a closing `$$` line). A
 *     single-line `$$ … $$` bails because it hits a `$` before the first newline.
 *   - The INLINE tokenizer bails as soon as the opening `$$` is followed by a
 *     space (`$$ x $$`), and even when it doesn't bail it never emits *display*
 *     math (mdsvex doesn't enable `inlineMathDouble`).
 *
 * The result is that any single-line `$$…$$` leaks through un-tokenized: its
 * LaTeX (`_k` → `<em>`, `\`, `{`, `}`) then reaches the Svelte compiler and
 * crashes the build.
 *
 * This pass finds every COMPLETE single-line `$$…$$` span (outside fenced code)
 * and rewrites it into the canonical block form remark-math handles reliably:
 *
 *     text $$ E_k = … $$ more     ->     text
 *                                        <blank>
 *                                        $$
 *                                        E_k = …
 *                                        $$
 *                                        <blank>
 *                                        more
 *
 * `$$` that already sits on its own line (the common multi-line block form) is
 * left untouched, as is inline `$…$` math and anything inside ``` / ~~~ fences.
 *
 * @param {string} src raw markdown source
 * @returns {string} markdown with single-line `$$…$$` rewritten to block math
 */
export function normalizeDisplayMath(src) {
	const lines = src.split('\n');
	/** @type {string[]} */
	const out = [];

	let inFence = false;
	let fenceMarker = '';

	for (const line of lines) {
		// Track fenced code blocks (``` or ~~~) so we never rewrite `$$` that is
		// actually code/text inside a fence.
		const fenceMatch = line.match(/^(\s*)(`{3,}|~{3,})/);
		if (fenceMatch) {
			const marker = fenceMatch[2][0];
			if (!inFence) {
				inFence = true;
				fenceMarker = marker;
			} else if (marker === fenceMarker) {
				inFence = false;
			}
			out.push(line);
			continue;
		}
		if (inFence) {
			out.push(line);
			continue;
		}

		// A line whose only non-space content is a `$$` fence is already a block
		// fence — leave it (and everything between fences) alone.
		if (/^\s*\$\$\s*$/.test(line)) {
			out.push(line);
			continue;
		}

		// Match complete single-line `$$…$$` spans. The inner part may contain a
		// lone `$` (e.g. `\$`) but not a `$$` pair.
		const spanRe = /\$\$([^$]+(?:\$(?!\$)[^$]*)*)\$\$/g;
		if (!spanRe.test(line)) {
			out.push(line);
			continue;
		}
		spanRe.lastIndex = 0;

		const indent = (line.match(/^(\s*)/) || ['', ''])[1];

		let last = 0;
		/** @type {RegExpExecArray | null} */
		let m;
		/** @type {Array<{ type: 'text' | 'math'; value: string }>} */
		const pieces = [];
		while ((m = spanRe.exec(line)) !== null) {
			if (m.index > last) pieces.push({ type: 'text', value: line.slice(last, m.index) });
			pieces.push({ type: 'math', value: m[1].trim() });
			last = m.index + m[0].length;
		}
		if (last < line.length) pieces.push({ type: 'text', value: line.slice(last) });

		for (const p of pieces) {
			if (p.type === 'text') {
				// Drop now-empty text fragments; trim trailing space left by the split.
				if (p.value.trim() !== '') out.push(p.value.replace(/\s+$/, ''));
			} else {
				out.push('');
				out.push(`${indent}$$`);
				out.push(`${indent}${p.value}`);
				out.push(`${indent}$$`);
				out.push('');
			}
		}
	}

	return out.join('\n');
}
