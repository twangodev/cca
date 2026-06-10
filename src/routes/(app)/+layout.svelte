<script lang="ts">
	import type { Snippet } from 'svelte';
	import SearchPalette from '$lib/components/search/SearchPalette.svelte';
	import { toggleSearch } from '$lib/components/search/search-state.svelte';

	interface Props {
		children: Snippet;
	}

	const { children }: Props = $props();

	function onKeydown(event: KeyboardEvent) {
		if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
			event.preventDefault();
			toggleSearch();
		}
	}
</script>

<svelte:window onkeydown={onKeydown} />
<SearchPalette />
{@render children()}
