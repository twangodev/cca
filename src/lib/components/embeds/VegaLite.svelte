<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { decodeBase64 } from './decode';

	interface Props {
		/** Base64-encoded Vega-Lite (or Vega) JSON spec from the markdown highlighter. */
		encoded?: string;
		/** Or a spec object / JSON string, if used directly. */
		spec?: unknown;
	}

	const { encoded, spec }: Props = $props();

	const resolvedSpec = $derived.by(() => {
		try {
			if (spec && typeof spec === 'object') return spec;
			const raw = typeof spec === 'string' ? spec : encoded ? decodeBase64(encoded) : '';
			return raw ? JSON.parse(raw) : undefined;
		} catch {
			return undefined;
		}
	});

	// vega-embed auto-detects Vega vs Vega-Lite. Browser-only; runs in the
	// attachment effect and re-runs when the spec changes.
	function renderChart(s: unknown): Attachment<HTMLDivElement> {
		return (el) => {
			el.dataset.state = 'loading';
			if (!s) {
				el.dataset.state = 'error';
				el.textContent = 'Invalid chart specification.';
				return;
			}
			let cancelled = false;
			let view: { finalize?: () => void } | undefined;

			(async () => {
				try {
					const { default: embed } = await import('vega-embed');
					const result = await embed(el, s as never, { actions: false, renderer: 'svg' });
					if (cancelled) {
						result.finalize();
						return;
					}
					view = result;
					el.dataset.state = 'ready';
				} catch (e) {
					if (!cancelled) {
						el.dataset.state = 'error';
						el.textContent = `Failed to render chart: ${e instanceof Error ? e.message : String(e)}`;
					}
				}
			})();

			return () => {
				cancelled = true;
				view?.finalize?.();
			};
		};
	}
</script>

<div
	class="my-6 overflow-x-auto data-[state=error]:rounded-lg data-[state=error]:border data-[state=error]:border-border data-[state=error]:p-4 data-[state=error]:text-sm"
	{@attach renderChart(resolvedSpec)}
></div>
