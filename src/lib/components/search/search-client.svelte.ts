import { createMini, queryDocs, type PageGroup } from '$lib/search/query';
import type { SearchDoc } from '$lib/search/types';
import type MiniSearch from 'minisearch';

/**
 * Module-level search client state. The index is fetched once per session on
 * first palette open (see `ensureIndex`) and queried synchronously after that.
 */
export const searchClient = $state<{ status: 'idle' | 'loading' | 'ready' | 'error' }>({
	status: 'idle'
});

let docs: SearchDoc[] = [];
let mini: MiniSearch<SearchDoc> | undefined;

export async function ensureIndex(): Promise<void> {
	if (searchClient.status === 'ready' || searchClient.status === 'loading') return;
	searchClient.status = 'loading';
	try {
		const res = await fetch('/api/search');
		if (!res.ok) throw new Error(`search index fetch failed: ${res.status}`);
		const payload = (await res.json()) as { docs: SearchDoc[] };
		docs = payload.docs;
		mini = createMini(docs);
		searchClient.status = 'ready';
	} catch {
		searchClient.status = 'error';
	}
}

export function searchDocs(query: string): PageGroup[] {
	if (!mini) return [];
	return queryDocs(mini, docs, query);
}
