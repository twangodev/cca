import { describe, expect, it } from 'vitest';
import { createMini, queryDocs } from './query';
import type { SearchDoc } from './types';

function doc(partial: Partial<SearchDoc> & { id: number }): SearchDoc {
	return { route: '/a/', page: 'A', body: '', ...partial };
}

describe('queryDocs', () => {
	it('groups hits by page', () => {
		const docs = [
			doc({ id: 0, route: '/limits/', page: 'Limits', body: 'limit definition epsilon delta' }),
			doc({
				id: 1,
				route: '/limits/',
				page: 'Limits',
				heading: 'One-Sided',
				anchor: 'one-sided',
				body: 'limit from the left'
			}),
			doc({ id: 2, route: '/series/', page: 'Series', body: 'limit comparison test' })
		];
		const groups = queryDocs(createMini(docs), docs, 'limit');
		expect(groups.map((g) => g.route).sort()).toEqual(['/limits/', '/series/']);
		expect(groups.find((g) => g.route === '/limits/')?.hits).toHaveLength(2);
	});

	it('caps hits per page at 3', () => {
		const docs = Array.from({ length: 6 }, (_, i) =>
			doc({
				id: i,
				route: '/big/',
				page: 'Big',
				heading: `H${i}`,
				anchor: `h${i}`,
				body: 'calculus content here'
			})
		);
		const groups = queryDocs(createMini(docs), docs, 'calculus');
		expect(groups[0].hits).toHaveLength(3);
	});

	it('returns empty for no matches', () => {
		const docs = [doc({ id: 0, body: 'nothing relevant' })];
		expect(queryDocs(createMini(docs), docs, 'qqqq')).toEqual([]);
	});
});
