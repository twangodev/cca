import { fnv1a } from './hash';
import { buildSearchDocs } from './markdown-to-docs';

// Same literal glob as `src/lib/content/index.ts` (import.meta.glob requires a
// string literal; see CONTENT_ROOT in `src/lib/content/utils.ts`). Living under
// `src/lib/server/` keeps the raw corpus out of client bundles.
const rawModules = import.meta.glob('/src/content/cca/**/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;

export type SearchIndexPayload = { body: string; etag: string };

let cache: SearchIndexPayload | undefined;

/** Serialized search index + ETag, built once per isolate. */
export function getSearchIndexPayload(): SearchIndexPayload {
	if (!cache) {
		const body = JSON.stringify({ docs: buildSearchDocs(rawModules) });
		cache = { body, etag: `"${fnv1a(body)}"` };
	}
	return cache;
}
