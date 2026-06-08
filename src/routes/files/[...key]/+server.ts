import { error, redirect } from '@sveltejs/kit';
import { dev } from '$app/environment';
import type { RequestHandler } from './$types';

// Deployed origin assets are streamed from. In dev, the local R2 binding is
// empty, so we bounce asset requests here (the browser follows with the prod
// session). Hardcoded (not ORIGIN) so it can't accidentally point at localhost.
const PROD_ORIGIN = 'https://cca.twango.dev';

/**
 * Asset delivery from the R2 bucket bound as `FILES` (see wrangler.jsonc).
 *
 * All ported markdown references assets as `/files/<docs-relative-key>`; this
 * streams them from R2 with:
 *   - edge caching via the Cloudflare Cache API (full GETs only),
 *   - strong ETag + If-None-Match -> 304,
 *   - Range -> 206 (matters for PDFs / large files).
 *
 * Access: currently allow-all. Gating is centralized in `hooks.server.ts`
 * (TODO(auth-gating)) — once the allowlist/role check lands there, every route
 * including `/files/*` is gated, so no per-route auth is needed here.
 *
 * Cache-Control is long/immutable: an asset's key is its docs path, so content
 * at a given key is stable. If an asset is re-uploaded under the same key, purge
 * the cache (or version the path).
 */
const CACHE_CONTROL = 'public, max-age=31536000, immutable';

/**
 * Parse an HTTP `Range` header into an R2Range POJO (single range only).
 * We must pass a plain object (not the raw `Headers`) to `bucket.get()` — the
 * local miniflare R2 proxy cannot serialize a `Headers` instance.
 */
function parseRange(header: string | null): R2Range | undefined {
	if (!header) return undefined;
	const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
	if (!m) return undefined;
	const [, startStr, endStr] = m;
	if (startStr === '' && endStr === '') return undefined;
	if (startStr === '') return { suffix: Number(endStr) }; // bytes=-N (last N bytes)
	const offset = Number(startStr);
	if (endStr === '') return { offset }; // bytes=N- (offset to end)
	return { offset, length: Number(endStr) - offset + 1 }; // bytes=N-M
}

export const GET: RequestHandler = async ({ params, request, platform }) => {
	const key = params.key;
	if (!key) error(404, 'Not found');

	// Dev-only: `vite dev` binds an EMPTY local R2. Redirect to the deployed
	// (gated) /files endpoint — the browser follows it with the prod session
	// (dev access == prod admin), so assets resolve. Statically `dev === false`
	// in the built Worker, so DCE removes this branch entirely.
	if (dev) {
		const encoded = key.split('/').map(encodeURIComponent).join('/');
		redirect(307, `${PROD_ORIGIN}/files/${encoded}`);
	}

	const bucket = platform?.env?.FILES;
	if (!bucket) error(500, 'R2 binding (FILES) is unavailable');

	// `caches.default` is a Cloudflare extension not present on the DOM CacheStorage type.
	const cache = (platform?.caches as { default?: Cache } | undefined)?.default;
	const hasRange = request.headers.has('range');
	const ifNoneMatch = request.headers.get('if-none-match');

	// Normalized cache key: drop query + conditional/range headers so every full
	// GET for a key shares one cache entry.
	const cacheUrl = new URL(request.url);
	cacheUrl.search = '';
	const cacheKey = new Request(cacheUrl.toString(), { method: 'GET' });

	// 1) Edge cache (full GETs only).
	if (cache && !hasRange) {
		const hit = await cache.match(cacheKey);
		if (hit) {
			if (ifNoneMatch && hit.headers.get('etag') === ifNoneMatch) {
				const h = new Headers();
				const etag = hit.headers.get('etag');
				if (etag) h.set('etag', etag);
				h.set('cache-control', CACHE_CONTROL);
				return new Response(null, { status: 304, headers: h });
			}
			return hit;
		}
	}

	// 2) Fetch from R2. Pass a parsed R2Range POJO (never the raw Headers).
	const range = parseRange(request.headers.get('range'));
	const object = await bucket.get(key, range ? { range } : undefined);

	if (object === null) error(404, 'Not found');

	const headers = new Headers();
	object.writeHttpMetadata(headers);
	headers.set('etag', object.httpEtag);
	headers.set('cache-control', CACHE_CONTROL);
	headers.set('accept-ranges', 'bytes');
	if (object.uploaded) headers.set('last-modified', object.uploaded.toUTCString());

	// If-None-Match -> 304 (we hold the body but discard it; revalidation is rare
	// and R2 egress is free).
	if (ifNoneMatch && ifNoneMatch === object.httpEtag) {
		return new Response(null, { status: 304, headers });
	}

	// Range request -> 206 Partial Content (not edge-cached here).
	if (range && object.range) {
		const r = object.range as { offset?: number; length?: number };
		const offset = r.offset ?? 0;
		const length = r.length ?? object.size - offset;
		const end = offset + length - 1;
		headers.set('content-range', `bytes ${offset}-${end}/${object.size}`);
		headers.set('content-length', String(length));
		return new Response(object.body, { status: 206, headers });
	}

	headers.set('content-length', String(object.size));
	const response = new Response(object.body, { status: 200, headers });

	// 3) Populate the edge cache without blocking the response.
	if (cache && !hasRange) {
		platform?.ctx?.waitUntil(cache.put(cacheKey, response.clone()));
	}

	return response;
};
