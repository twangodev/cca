<script lang="ts">
	import { Command, Dialog } from 'bits-ui';
	import { goto } from '$app/navigation';
	import { Search } from '@lucide/svelte';
	import { excerptSegments } from '$lib/search/excerpt';
	import type { SearchHit } from '$lib/search/query';
	import { ensureIndex, searchClient, searchDocs } from './search-client.svelte';
	import { closeSearch, searchState } from './search-state.svelte';

	let query = $state('');

	const groups = $derived.by(() => {
		const q = query.trim();
		if (searchClient.status !== 'ready' || q.length < 2) return [];
		return searchDocs(q);
	});

	async function navigate(hit: SearchHit) {
		closeSearch();
		const { route, anchor } = hit.doc;
		await goto(anchor ? `${route}#${anchor}` : route);
		if (!anchor) return;
		// Heading ids are assigned post-mount by enhancements; retry briefly.
		for (let i = 0; i < 10; i++) {
			const el = document.getElementById(anchor);
			if (el) {
				el.scrollIntoView();
				return;
			}
			await new Promise(requestAnimationFrame);
		}
	}
</script>

<Dialog.Root bind:open={searchState.open}>
	<Dialog.Portal>
		<Dialog.Overlay class="fixed inset-0 z-50 bg-black/40" />
		<Dialog.Content
			class="fixed top-[15vh] left-1/2 z-50 w-full max-w-xl -translate-x-1/2 overflow-hidden rounded-lg border border-border bg-bg shadow-2xl"
		>
			<Dialog.Title class="sr-only">Search</Dialog.Title>
			<Command.Root shouldFilter={false} label="Search docs">
				<div class="flex items-center gap-2 border-b border-border px-3">
					<Search class="size-4 shrink-0 text-text/60" />
					<Command.Input
						bind:value={query}
						placeholder="Search docs…"
						class="h-11 w-full bg-transparent text-sm text-text outline-none placeholder:text-text/50"
					/>
				</div>
				<Command.List class="max-h-[60vh] overflow-y-auto p-2">
					{#if searchClient.status === 'loading' || searchClient.status === 'idle'}
						<Command.Loading class="block px-3 py-6 text-center text-sm text-text/60">
							Loading index…
						</Command.Loading>
					{:else if searchClient.status === 'error'}
						<div class="flex flex-col items-center gap-2 px-3 py-6 text-sm text-text/60">
							<span>Couldn't load the search index.</span>
							<button
								type="button"
								class="cursor-pointer rounded-md border border-border px-2.5 py-1 text-text transition-colors hover:bg-surface"
								onclick={() => ensureIndex()}
							>
								Retry
							</button>
						</div>
					{:else}
						<Command.Empty class="block px-3 py-6 text-center text-sm text-text/60">
							{query.trim().length < 2 ? 'Type at least 2 characters…' : 'No results'}
						</Command.Empty>
						{#each groups as group (group.route)}
							<Command.Group value={group.route}>
								<Command.GroupHeading class="px-3 pt-3 pb-1 text-xs font-semibold text-text/60">
									{group.page}
								</Command.GroupHeading>
								<Command.GroupItems>
									{#each group.hits as hit (hit.doc.id)}
										<Command.Item
											value={String(hit.doc.id)}
											onSelect={() => navigate(hit)}
											class="flex cursor-pointer flex-col gap-0.5 rounded-md px-3 py-2 data-selected:bg-surface"
										>
											<span class="text-sm text-text">{hit.doc.heading ?? hit.doc.page}</span>
											<span class="truncate text-xs text-text/60">
												{#each excerptSegments(hit.doc.body, hit.terms) as segment, i (i)}
													{#if segment.match}<mark class="rounded-sm bg-accent/20 text-text"
															>{segment.text}</mark
														>{:else}{segment.text}{/if}
												{/each}
											</span>
										</Command.Item>
									{/each}
								</Command.GroupItems>
							</Command.Group>
						{/each}
					{/if}
				</Command.List>
			</Command.Root>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
