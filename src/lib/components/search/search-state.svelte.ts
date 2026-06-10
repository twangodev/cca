import { ensureIndex } from './search-client.svelte';

/**
 * Shared palette open state, mirroring the `toc.svelte.ts` pattern: triggers
 * (sidebar button, mobile header button, Cmd/Ctrl+K) live in different layout
 * regions from the palette itself.
 */
export const searchState = $state({ open: false });

export function openSearch(): void {
	searchState.open = true;
	void ensureIndex();
}

export function closeSearch(): void {
	searchState.open = false;
}

export function toggleSearch(): void {
	if (searchState.open) closeSearch();
	else openSearch();
}
