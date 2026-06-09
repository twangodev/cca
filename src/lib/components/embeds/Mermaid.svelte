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

<div
	class="group/mermaid my-6 flex justify-center data-[state=error]:block data-[state=error]:rounded-lg data-[state=error]:border data-[state=error]:border-border data-[state=error]:p-4 data-[state=error]:text-sm"
	{@attach renderMermaid(source)}
>
	<pre
		class="overflow-x-auto whitespace-pre group-data-[state=loading]/mermaid:opacity-50">{source}</pre>
</div>
