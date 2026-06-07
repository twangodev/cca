import { transformAdmonitions } from './admonitions.js';

/**
 * A Svelte preprocessor that runs *before* mdsvex on `.md` / `.svx` files.
 *
 * Responsibilities:
 *   1. Rewrite MkDocs/Material admonitions into marked blockquotes (so they
 *      survive CommonMark parsing — see `admonitions.js`).
 *   2. Auto-inject component imports for embeds the highlighter emits
 *      (`<Mermaid />`, `<VegaLite />`), so authored content doesn't need to
 *      import them manually. Imports are only added when the corresponding fence
 *      is present, keeping bundles lean.
 *
 * It is intentionally scoped to markdown extensions so it never touches real
 * `.svelte` components.
 *
 * @returns {import('svelte/compiler').PreprocessorGroup}
 */
export function docMarkdownPreprocess() {
	return {
		name: 'cca-doc-markdown',
		markup({ content, filename }) {
			if (!filename || !/\.(md|svx)$/.test(filename)) return;

			let code = transformAdmonitions(content);

			/** @type {string[]} */
			const imports = [];
			if (/```\s*mermaid/.test(content)) {
				imports.push(`import Mermaid from '$lib/components/embeds/Mermaid.svelte';`);
			}
			if (/```\s*(vegalite|vega-lite|vega)\b/.test(content)) {
				imports.push(`import VegaLite from '$lib/components/embeds/VegaLite.svelte';`);
			}

			if (imports.length > 0) {
				// Place imports after any frontmatter so mdsvex still parses it.
				const fm = code.match(/^---\n[\s\S]*?\n---\n?/);
				const block = `\n<script>\n\t${imports.join('\n\t')}\n</script>\n\n`;
				if (fm) {
					code = code.slice(0, fm[0].length) + block + code.slice(fm[0].length);
				} else {
					code = block + code;
				}
			}

			return { code };
		}
	};
}
