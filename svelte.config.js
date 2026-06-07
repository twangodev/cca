import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-cloudflare';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import remarkMath from 'remark-math';
import rehypeKatexSvelte from 'rehype-katex-svelte';
import { highlighter } from './src/lib/markdown/highlight.js';
import { remarkAdmonitions } from './src/lib/markdown/remark-admonitions.js';
import { rehypeAttrList } from './src/lib/markdown/rehype-attr-list.js';
import { rehypeEscapeSvelte } from './src/lib/markdown/rehype-escape-svelte.js';
import { docMarkdownPreprocess } from './src/lib/markdown/preprocess.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('mdsvex').MdsvexOptions} */
const mdsvexOptions = {
	extensions: ['.svx', '.md'],
	// Disable smartypants: it rewrites straight quotes to curly quotes, which
	// corrupts our admonition markers (kind="note") and attr_list styles
	// (style="...") embedded in the markdown.
	smartypants: false,
	// Raw MkDocs/Material markdown is rendered as-is. Embedded raw HTML (e.g.
	// Desmos <iframe> blocks) must pass through untouched.
	highlight: { highlighter },
	remarkPlugins: [remarkAdmonitions, remarkMath],
	rehypePlugins: [
		rehypeAttrList,
		// Render KaTeX. `throwOnError: false` makes a single malformed LaTeX
		// expression degrade to a visible inline error (as MkDocs + MathJax do)
		// instead of aborting the whole build; `strict: false` silences benign
		// LaTeX-compat warnings (e.g. `\\` in display mode).
		[rehypeKatexSvelte, { throwOnError: false, strict: false }],
		// MUST be last: escape stray `<` / `{` / `}` left in prose TEXT nodes so
		// the Svelte compiler treats them literally. Runs after KaTeX + Shiki so
		// their output (already inert HTML / raw nodes) is never touched.
		rehypeEscapeSvelte
	],
	layout: {
		// Default layout applied to every doc page.
		_: join(__dirname, 'src/lib/components/doc/DocLayout.svelte')
	}
};

/** @type {import('@sveltejs/kit').Config} */
const config = {
	compilerOptions: {
		// Force runes mode for the project, except for libraries (node_modules) and
		// mdsvex-compiled markdown. mdsvex still emits legacy `$$props` when applying
		// layouts, which is invalid under forced runes mode, so let .md/.svx compile
		// in auto mode. Can be revisited in Svelte 6 / when mdsvex emits runes.
		runes: ({ filename }) => {
			const parts = filename.split(/[/\\]/);
			if (parts.includes('node_modules')) return undefined;
			if (/\.(md|svx)$/.test(filename)) return undefined;
			return true;
		}
	},
	kit: {
		adapter: adapter(),
		typescript: {
			config: (config) => ({
				...config,
				include: [...config.include, '../drizzle.config.ts']
			})
		}
	},
	// docMarkdownPreprocess MUST run before mdsvex so admonitions are rewritten
	// before the markdown is parsed.
	preprocess: [docMarkdownPreprocess(), mdsvex(mdsvexOptions)],
	extensions: ['.svelte', '.svx', '.md']
};

export default config;
