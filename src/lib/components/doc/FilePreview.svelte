<script lang="ts">
	import { Download, ExternalLink, X } from '@lucide/svelte';
	import { buttonClass } from '$lib/components/ui';
	import { cn } from '$lib/utils';
	import { closeFilePreview, filePreviewState } from './file-preview.svelte';
	import PdfPreview from './PdfPreview.svelte';

	interface Props {
		variant?: 'rail' | 'drawer';
	}

	const { variant = 'rail' }: Props = $props();

	const item = $derived(filePreviewState.item);
	const title = $derived(item?.title ?? 'File preview');
	const framed = $derived(variant === 'drawer');
	const typeLabel = $derived(item?.kind === 'pdf' ? 'PDF' : 'Image');
</script>

{#if item}
	<section
		class={cn(
			'flex h-full min-h-0 flex-col overflow-hidden bg-bg',
			framed && 'rounded-lg border border-border shadow-sm'
		)}
		aria-label="File preview"
	>
		<header class="flex min-h-12 items-center gap-3 border-b border-border px-4 py-2">
			<div class="min-w-0 flex-1">
				<h2 class="m-0 truncate text-sm leading-tight font-semibold text-text" {title}>
					{title}
				</h2>
				<p class="m-0 mt-0.5 text-xs leading-tight text-muted">{typeLabel}</p>
			</div>
			<div class="ml-auto flex items-center gap-1">
				<a
					class={buttonClass('ghost', 'icon', 'size-8')}
					href={item.href}
					target="_blank"
					rel="noreferrer"
					aria-label="Open file in new tab"
					title="Open file in new tab"
				>
					<ExternalLink class="size-4" />
				</a>
				<a
					class={buttonClass('ghost', 'icon', 'size-8')}
					href={item.href}
					download
					aria-label="Download file"
					title="Download file"
				>
					<Download class="size-4" />
				</a>
				<button
					class={buttonClass('ghost', 'icon', 'size-8')}
					type="button"
					aria-label="Close preview"
					title="Close preview"
					onclick={closeFilePreview}
				>
					<X class="size-4" />
				</button>
			</div>
		</header>

		<div class="min-h-0 flex-1 bg-surface">
			{#if item.kind === 'image'}
				<div class="flex h-full items-center justify-center overflow-auto p-3">
					<img class="max-h-full max-w-full object-contain" src={item.href} alt={title} />
				</div>
			{:else}
				<PdfPreview src={item.href} />
			{/if}
		</div>
	</section>
{/if}
