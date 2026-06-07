<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import type { Snippet } from 'svelte';
	import { copyButtons, headingAnchors, kotlinPlayground, extractToc } from './enhancements';
	import { setToc, clearToc } from './toc.svelte';

	interface Props {
		// Frontmatter is forwarded here by mdsvex but the page's own `# H1` is the
		// canonical visible title for docs, so we don't re-render it. Kept optional
		// for completeness / future use.
		title?: string;
		description?: string;
		children: Snippet;
	}

	const { children }: Props = $props();

	// Combined content enhancement: heading ids/anchors, code copy buttons, kotlin
	// playground upgrade, and TOC extraction. Runs once per mount (content is
	// static per page; navigation remounts the layout).
	const enhance: Attachment<HTMLElement> = (node) => {
		const items = extractToc(node);
		setToc(items);

		const cleanups = [
			headingAnchors(null)(node),
			copyButtons(null)(node),
			kotlinPlayground(null)(node)
		];

		return () => {
			clearToc();
			for (const c of cleanups) c?.();
		};
	};
</script>

<article class="doc-article">
	<div class="prose max-w-none dark:prose-invert" {@attach enhance}>
		{@render children()}
	</div>
</article>

<style>
	.doc-article {
		width: 100%;
	}
</style>
