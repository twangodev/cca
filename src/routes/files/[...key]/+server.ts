import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

/**
 * Asset delivery route (STUB).
 *
 * All asset references in the ported markdown point at `/files/<docs-relative-key>`.
 * These will eventually be served from a Cloudflare R2 bucket, gated behind auth
 * (see the allowlist/role schema and the TODO in `hooks.server.ts`).
 *
 * TODO(r2):
 *   1. Add an R2 bucket binding to `wrangler.jsonc`, e.g.
 *        "r2_buckets": [{ "binding": "FILES", "bucket_name": "cca-files" }]
 *      and surface it on `App.Platform.env` (worker-configuration.d.ts).
 *   2. Gate access: reject unauthenticated/unauthorized requests
 *      (`event.locals.user` + allowlist role) before streaming.
 *   3. Fetch the object: `const obj = await platform.env.FILES.get(params.key)`,
 *      stream `obj.body` with proper `Content-Type` / caching / range support.
 *
 * For now this returns 501 so the build/types are valid and the contract URL
 * shape exists, without 404-ing the markdown that links to `/files/...`.
 */
export const GET: RequestHandler = async ({ params }) => {
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const key = params.key;
	error(501, 'Asset delivery (R2) is not implemented yet.');
};
