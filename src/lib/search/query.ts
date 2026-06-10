import MiniSearch from 'minisearch';
import type { SearchDoc } from './types';

export type SearchHit = { doc: SearchDoc; terms: string[]; score: number };
export type PageGroup = { route: string; page: string; hits: SearchHit[] };

const MAX_HITS = 15;
const MAX_HITS_PER_PAGE = 3;

export function createMini(docs: SearchDoc[]): MiniSearch<SearchDoc> {
	const mini = new MiniSearch<SearchDoc>({ fields: ['page', 'heading', 'body'] });
	mini.addAll(docs);
	return mini;
}

/** Query the index, grouping hits by page and capping list size. */
export function queryDocs(
	mini: MiniSearch<SearchDoc>,
	docs: SearchDoc[],
	query: string
): PageGroup[] {
	const results = mini.search(query, {
		prefix: true,
		fuzzy: 0.2,
		combineWith: 'AND',
		boost: { page: 3, heading: 2 }
	});

	const groups: PageGroup[] = [];
	let total = 0;
	for (const result of results) {
		if (total >= MAX_HITS) break;
		// SearchDoc.id === array index, guaranteed by buildSearchDocs.
		const doc = docs[result.id];
		let group = groups.find((g) => g.route === doc.route);
		if (!group) {
			group = { route: doc.route, page: doc.page, hits: [] };
			groups.push(group);
		}
		if (group.hits.length >= MAX_HITS_PER_PAGE) continue;
		group.hits.push({ doc, terms: result.terms, score: result.score });
		total++;
	}
	return groups;
}
