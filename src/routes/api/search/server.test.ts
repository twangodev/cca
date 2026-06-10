import { describe, expect, it, vi } from 'vitest';
import { GET } from './+server';

vi.mock('$lib/server/search', () => ({
	getSearchIndexPayload: () => ({ body: '{"docs":[]}', etag: '"abc123"' })
}));

type EventOverrides = { user?: { id: string }; headers?: Record<string, string> };

function event(overrides: EventOverrides) {
	return {
		locals: { user: overrides.user },
		request: new Request('http://localhost/api/search', { headers: overrides.headers })
	} as never;
}

describe('GET /api/search', () => {
	it('rejects anonymous requests', () => {
		expect(() => GET(event({}))).toThrow();
	});

	it('serves the index with an etag for authenticated users', async () => {
		const res = GET(event({ user: { id: 'u1' } })) as Response;
		expect(res.status).toBe(200);
		expect(res.headers.get('etag')).toBe('"abc123"');
		expect(res.headers.get('cache-control')).toContain('private');
		expect(await res.json()).toEqual({ docs: [] });
	});

	it('returns 304 when If-None-Match matches', () => {
		const res = GET(
			event({ user: { id: 'u1' }, headers: { 'if-none-match': '"abc123"' } })
		) as Response;
		expect(res.status).toBe(304);
	});

	it('serves the full body when If-None-Match is stale', async () => {
		const res = GET(
			event({ user: { id: 'u1' }, headers: { 'if-none-match': '"old"' } })
		) as Response;
		expect(res.status).toBe(200);
		expect(await res.json()).toEqual({ docs: [] });
	});
});
