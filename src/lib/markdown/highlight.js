import { escapeSvelte } from 'mdsvex';
import { createHighlighter } from 'shiki';

/**
 * Shiki syntax highlighting for mdsvex code fences.
 *
 * A few languages are deliberately *not* highlighted but instead emitted as
 * structured markers so that client components can take over:
 *   - ```mermaid  -> a placeholder consumed by the Mermaid attachment
 *   - ```vegalite / ```vega-lite -> consumed by the VegaLite component
 *   - ```kotlin   -> highlighted normally, but tagged so the Kotlin Playground
 *     enhancement can upgrade it into a runnable editor.
 */

const shikiThemes = { light: 'github-light', dark: 'github-dark' };

// Languages the docs are known to use (APCSA = Java/Kotlin, others Python, etc.).
const langs = [
	'java',
	'kotlin',
	'python',
	'javascript',
	'typescript',
	'bash',
	'shell',
	'json',
	'yaml',
	'html',
	'css',
	'sql',
	'c',
	'cpp',
	'csharp',
	'go',
	'rust',
	'markdown',
	'diff',
	'xml',
	'plaintext'
];

/** @type {Promise<import('shiki').Highlighter> | undefined} */
let highlighterPromise;

const getHighlighter = () =>
	(highlighterPromise ??= createHighlighter({
		themes: Object.values(shikiThemes),
		langs
	}));

/**
 * Languages that should be passed through untouched for client-side rendering.
 * @type {Set<string>}
 */
const passthrough = new Set(['mermaid', 'vegalite', 'vega-lite', 'vega']);

/**
 * mdsvex `highlight.highlighter` implementation.
 *
 * @param {string} code
 * @param {string | undefined} lang
 * @returns {Promise<string>}
 */
export async function highlighter(code, lang) {
	const language = (lang || 'text').toLowerCase();

	// Pass diagram / chart sources straight to a Svelte component. We base64 the
	// payload to avoid any mdsvex/Svelte interpretation of braces, backticks,
	// etc. inside the spec, and let the client component decode + render it.
	if (passthrough.has(language)) {
		const componentName =
			language === 'mermaid' ? 'Mermaid' : language === 'vega' ? 'VegaLite' : 'VegaLite';
		const encoded = encodeBase64(code);
		return `<${componentName} encoded="${encoded}" />`;
	}

	const hl = await getHighlighter();
	const resolved = hl.getLoadedLanguages().includes(language) ? language : 'plaintext';
	const html = hl.codeToHtml(code, {
		lang: resolved,
		themes: shikiThemes,
		defaultColor: false
	});

	// Tag Kotlin blocks so the client enhancement can find + upgrade them, while
	// still showing highlighted code as the no-JS fallback.
	const tagged =
		language === 'kotlin'
			? html.replace('<pre class="shiki', '<pre data-kotlin-playground="true" class="shiki')
			: html;

	return escapeSvelte(tagged);
}

/**
 * UTF-8 safe base64 encode that works in both Node (build) and the browser.
 * @param {string} str
 * @returns {string}
 */
function encodeBase64(str) {
	if (typeof Buffer !== 'undefined') {
		return Buffer.from(str, 'utf-8').toString('base64');
	}
	// eslint-disable-next-line no-undef
	const bytes = new TextEncoder().encode(str);
	let bin = '';
	for (const b of bytes) bin += String.fromCharCode(b);
	// eslint-disable-next-line no-undef
	return btoa(bin);
}
