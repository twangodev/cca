<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { decodeBase64 } from './decode';

	interface Props {
		/** Base64-encoded Mermaid source (emitted by the markdown highlighter). */
		encoded?: string;
		/** Or raw source, if used directly in a component context. */
		code?: string;
	}

	const { encoded, code }: Props = $props();

	const source = $derived(code ?? (encoded ? decodeBase64(encoded) : ''));

	// Render mermaid into the element via an attachment. The attachment re-runs
	// whenever `source` changes; mermaid is browser-only so this only runs client
	// side. Errors fall back to showing the raw source.
	function renderMermaid(src: string): Attachment<HTMLDivElement> {
		return (el) => {
			if (!src) return;
			let cancelled = false;
			const id = `mermaid-${Math.random().toString(36).slice(2)}`;
			el.dataset.state = 'loading';

			(async () => {
				try {
					const { default: mermaid } = await import('mermaid');
					mermaid.initialize({ startOnLoad: false, theme: 'default', securityLevel: 'strict' });
					const { svg } = await mermaid.render(id, src);
					if (!cancelled) {
						el.innerHTML = svg;
						el.dataset.state = 'ready';
					}
				} catch (e) {
					if (!cancelled) {
						el.dataset.state = 'error';
						el.textContent = `Failed to render diagram: ${e instanceof Error ? e.message : String(e)}`;
					}
				}
			})();

			return () => {
				cancelled = true;
			};
		};
	}
</script>

<div class="mermaid-diagram" {@attach renderMermaid(source)}>
	<pre class="mermaid-source">{source}</pre>
</div>

<style>
	.mermaid-diagram {
		display: flex;
		justify-content: center;
		margin: 1.5rem 0;
	}
	/* data-state is set imperatively by the attachment, so scope with :global. */
	.mermaid-diagram:global([data-state='loading']) .mermaid-source {
		opacity: 0.5;
	}
	.mermaid-diagram:global([data-state='error']) {
		display: block;
		border: 1px solid var(--color-border, #e5e5e5);
		border-radius: 0.5rem;
		padding: 1rem;
		font-size: 0.875rem;
	}
	.mermaid-source {
		overflow-x: auto;
		white-space: pre;
	}
</style>
