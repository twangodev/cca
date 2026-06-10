import { error } from '@sveltejs/kit';
import { getSearchIndexPayload } from '$lib/server/search';
import type { RequestHandler } from './$types';

// Serve both /api/search and /api/search/ without a 308, matching the other
// /api endpoints.
export const trailingSlash = 'ignore';

export const GET: RequestHandler = ({ locals, request }) => {
	// Defense in depth: hooks.server.ts already redirects anonymous requests
	// and the crawler bypass excludes /api/*.
	if (!locals.user) error(401, 'Unauthorized');

	const { body, etag } = getSearchIndexPayload();
	if (request.headers.get('if-none-match') === etag) {
		return new Response(null, { status: 304, headers: { etag } });
	}
	return new Response(body, {
		headers: {
			'content-type': 'application/json',
			etag,
			'cache-control': 'private, max-age=0, must-revalidate'
		}
	});
};
