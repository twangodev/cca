<script lang="ts">
	import { Download, ExternalLink, FileText, ImageIcon, X } from '@lucide/svelte';
	import { buttonClass } from '$lib/components/ui';
	import { closeFilePreview, filePreviewState } from './file-preview.svelte';
	import PdfPreview from './PdfPreview.svelte';

	const item = $derived(filePreviewState.item);
	const title = $derived(item?.title ?? 'File preview');
</script>

{#if item}
	<section
		class="flex h-full min-h-0 flex-col overflow-hidden rounded-lg border border-border bg-bg shadow-sm"
		aria-label="File preview"
	>
		<header class="flex min-h-14 items-center gap-3 border-b border-border px-3 py-2">
			<div
				class="flex size-8 shrink-0 items-center justify-center rounded-md bg-surface text-muted"
				aria-hidden="true"
			>
				{#if item.kind === 'image'}
					<ImageIcon class="size-4" />
				{:else}
					<FileText class="size-4" />
				{/if}
			</div>
			<div class="min-w-0 flex-1">
				<p class="m-0 text-[0.65rem] font-bold tracking-[0.08em] text-muted uppercase">Preview</p>
				<h2 class="m-0 truncate text-sm leading-tight font-semibold text-text" {title}>
					{title}
				</h2>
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
