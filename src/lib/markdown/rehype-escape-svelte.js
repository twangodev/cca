/**
 * rehype plugin — escape Svelte-significant characters left in prose text.
 *
 * mdsvex stringifies the hast tree into Svelte source and then hands it to the
 * Svelte compiler. The compiler treats three characters in template text as
 * special:
 *
 *   - `<`  begins an element/component tag. Bare `<` in prose (`weigh <5 ounces`,
 *          `p < 0.001`) makes Svelte demand a tag name → `tag_invalid_name`.
 *   - `{`  begins an expression. A stray `{` in prose is parsed as `{expr}`.
 *   - `}`  closes an expression and is equally illegal on its own.
 *
 * By the time this plugin runs (it MUST be the LAST rehype plugin, after
 * `rehype-katex-svelte` and the Shiki highlighter), everything that legitimately
 * contains those characters lives in nodes this plugin does NOT touch:
 *
 *   - Rendered KaTeX is emitted by `rehype-katex-svelte` as a `text` node holding
 *     a `{@html "…katex…"}` payload inside an element with the
 *     `math-inline` / `math-display` class. We skip any text node that has such a
 *     `math` ancestor (and, as a belt-and-braces guard, any text node that is
 *     itself a `{@html …}` payload).
 *   - Raw HTML passthrough (`<iframe>`, `<div>` admonitions, `<details>`,
 *     `<sub>/<sup>/<br>/<table>`, `<img>`) and Shiki code blocks are `raw` nodes,
 *     not `text` nodes, so they are never escaped.
 *   - Auto-injected embed components (`<Mermaid />`, `<VegaLite />`) are emitted
 *     by the highlighter as raw HTML too.
 *
 * That leaves only genuine prose text, where these characters must render
 * literally. We replace them with HTML entities, which Svelte decodes back to the
 * literal characters in the rendered DOM. Existing entities (`&…;`) are left
 * intact so we never double-escape.
 *
 * @returns {(tree: import('hast').Root) => void}
 */
export function rehypeEscapeSvelte() {
	return (tree) => walk(tree, false);
}

/**
 * Depth-first walk that tracks whether we are inside a KaTeX `math` container so
 * those (and only those) text nodes are skipped.
 *
 * @param {any} node
 * @param {boolean} insideMath
 */
function walk(node, insideMath) {
	if (!node) return;

	if (node.type === 'text') {
		if (!insideMath && !isHtmlPayload(node.value)) escapeTextNode(node);
		return;
	}

	// `raw` nodes (passthrough HTML, Shiki code, embed components) are emitted
	// verbatim by mdsvex — never escape them.
	if (node.type === 'raw') return;

	const nowInsideMath = insideMath || hasMathClass(node);
	if (Array.isArray(node.children)) {
		for (const child of node.children) walk(child, nowInsideMath);
	}
}

/**
 * @param {any} node
 * @returns {boolean}
 */
function hasMathClass(node) {
	if (node.type !== 'element' || !node.properties) return false;
	const cls = node.properties.className;
	if (Array.isArray(cls)) return cls.some((c) => c === 'math-inline' || c === 'math-display');
	if (typeof cls === 'string') return /\bmath-(inline|display)\b/.test(cls);
	return false;
}

/**
 * A `{@html "…"}` / `{@html `…`}` payload (rendered KaTeX) must pass through
 * untouched.
 * @param {string} value
 * @returns {boolean}
 */
function isHtmlPayload(value) {
	return typeof value === 'string' && /^\s*\{@html\s/.test(value);
}

/**
 * Replace bare `<`, `{`, `}` with HTML entities. We do NOT touch `&` so existing
 * entities are preserved (avoiding double-escaping).
 * @param {any} node
 */
function escapeTextNode(node) {
	const v = node.value;
	if (typeof v !== 'string' || !/[<{}]/.test(v)) return;
	node.value = v.replace(/</g, '&lt;').replace(/\{/g, '&lbrace;').replace(/\}/g, '&rbrace;');
}
