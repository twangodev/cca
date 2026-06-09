import { error } from '@sveltejs/kit';
import { dev } from '$app/environment';
import { privateEnv } from '$lib/server/env';
import type { RequestHandler } from './$types';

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

interface DevR2Config {
	accessKeyId: string;
	secretAccessKey: string;
	bucket: string;
	endpoint: string;
}

export const GET: RequestHandler = async ({ params, request, platform }) => {
	const key = params.key;
	if (!key) error(404, 'Not found');

	// Dev-only: `vite dev` has no populated R2 binding. Keep requests same-origin
	// by fetching R2 through its S3-compatible API instead of redirecting to prod.
	if (dev) {
		return getDevR2Object(key, request);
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

async function getDevR2Object(key: string, request: Request): Promise<Response> {
	const config = devR2Config();
	const url = devR2Url(config, key);
	const requestHeaders = await signedDevR2Headers(config, url, request);
	const upstream = await fetch(url, {
		headers: requestHeaders,
		signal: request.signal
	});

	if (upstream.status === 404) error(404, 'Not found');
	if (upstream.status >= 400) {
		error(upstream.status, `Dev R2 fetch failed: ${upstream.status} ${upstream.statusText}`);
	}

	const headers = new Headers();
	copyHeader(upstream.headers, headers, 'accept-ranges');
	copyHeader(upstream.headers, headers, 'content-disposition');
	copyHeader(upstream.headers, headers, 'content-encoding');
	copyHeader(upstream.headers, headers, 'content-length');
	copyHeader(upstream.headers, headers, 'content-range');
	copyHeader(upstream.headers, headers, 'content-type');
	copyHeader(upstream.headers, headers, 'etag');
	copyHeader(upstream.headers, headers, 'last-modified');
	headers.set('cache-control', CACHE_CONTROL);

	return new Response(upstream.status === 304 ? null : upstream.body, {
		status: upstream.status,
		statusText: upstream.statusText,
		headers
	});
}

function devR2Config(): DevR2Config {
	const accountId = privateEnv('R2_ACCOUNT_ID');
	const accessKeyId = privateEnv('R2_ACCESS_KEY_ID');
	const secretAccessKey = privateEnv('R2_SECRET_ACCESS_KEY');
	const bucket = privateEnv('R2_BUCKET') || 'cca';
	const explicitEndpoint = privateEnv('R2_ENDPOINT');
	const endpoint =
		explicitEndpoint || (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : undefined);

	const missing = [
		['R2_ACCESS_KEY_ID', accessKeyId],
		['R2_SECRET_ACCESS_KEY', secretAccessKey],
		['R2_BUCKET', bucket],
		['R2_ENDPOINT or R2_ACCOUNT_ID', endpoint]
	]
		.filter(([, value]) => !value)
		.map(([name]) => name);

	if (missing.length > 0 || !accessKeyId || !secretAccessKey || !endpoint) {
		error(500, `Dev R2 fetch requires ${missing.join(', ')} in .env`);
	}

	return {
		accessKeyId,
		secretAccessKey,
		bucket,
		endpoint: endpoint.replace(/\/+$/, '')
	};
}

function devR2Url(config: DevR2Config, key: string): URL {
	const bucket = encodeURIComponent(config.bucket);
	const encodedKey = key.split('/').map(encodeURIComponent).join('/');
	return new URL(`${config.endpoint}/${bucket}/${encodedKey}`);
}

async function signedDevR2Headers(
	config: DevR2Config,
	url: URL,
	request: Request
): Promise<Headers> {
	const headers = new Headers();
	const range = request.headers.get('range');
	const ifNoneMatch = request.headers.get('if-none-match');
	if (range) headers.set('range', range);
	if (ifNoneMatch) headers.set('if-none-match', ifNoneMatch);

	const now = new Date();
	const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
	const dateStamp = amzDate.slice(0, 8);
	const credentialScope = `${dateStamp}/auto/s3/aws4_request`;

	headers.set('x-amz-content-sha256', 'UNSIGNED-PAYLOAD');
	headers.set('x-amz-date', amzDate);

	const signedHeaders = new Headers(headers);
	signedHeaders.set('host', url.host);

	const headerEntries = Array.from(signedHeaders.entries())
		.map(([name, value]) => [name.toLowerCase(), value.trim().replace(/\s+/g, ' ')] as const)
		.sort(([a], [b]) => a.localeCompare(b));
	const canonicalHeaders = headerEntries.map(([name, value]) => `${name}:${value}\n`).join('');
	const signedHeaderNames = headerEntries.map(([name]) => name).join(';');
	const canonicalRequest = [
		'GET',
		url.pathname,
		'',
		canonicalHeaders,
		'',
		signedHeaderNames,
		'UNSIGNED-PAYLOAD'
	].join('\n');
	const stringToSign = [
		'AWS4-HMAC-SHA256',
		amzDate,
		credentialScope,
		await sha256Hex(canonicalRequest)
	].join('\n');
	const signingKey = await sigV4SigningKey(config.secretAccessKey, dateStamp);
	const signature = toHex(await hmac(signingKey, stringToSign));

	headers.set(
		'authorization',
		`AWS4-HMAC-SHA256 Credential=${config.accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaderNames}, Signature=${signature}`
	);
	return headers;
}

async function sigV4SigningKey(secretAccessKey: string, dateStamp: string): Promise<ArrayBuffer> {
	const dateKey = await hmac(`AWS4${secretAccessKey}`, dateStamp);
	const regionKey = await hmac(dateKey, 'auto');
	const serviceKey = await hmac(regionKey, 's3');
	return hmac(serviceKey, 'aws4_request');
}

async function sha256Hex(value: string): Promise<string> {
	return toHex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)));
}

async function hmac(key: string | ArrayBuffer, value: string): Promise<ArrayBuffer> {
	const rawKey = typeof key === 'string' ? new TextEncoder().encode(key) : key;
	const cryptoKey = await crypto.subtle.importKey(
		'raw',
		rawKey,
		{ name: 'HMAC', hash: 'SHA-256' },
		false,
		['sign']
	);
	return crypto.subtle.sign('HMAC', cryptoKey, new TextEncoder().encode(value));
}

function toHex(value: ArrayBuffer): string {
	return Array.from(new Uint8Array(value))
		.map((byte) => byte.toString(16).padStart(2, '0'))
		.join('');
}

function copyHeader(source: Headers, target: Headers, name: string) {
	const value = source.get(name);
	if (value) target.set(name, value);
}
