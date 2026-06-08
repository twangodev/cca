import { auth } from '$lib/server/auth';
import type { RequestHandler } from './$types';

// better-auth's endpoints must be served as a real route and must NOT inherit the
// content routes' `trailingSlash: 'always'` — otherwise SvelteKit 308s
// /api/auth/callback/google -> /api/auth/callback/google/ and the OAuth flow 404s.
export const trailingSlash = 'ignore';

const handler: RequestHandler = ({ request }) => auth.handler(request);

export const GET = handler;
export const POST = handler;
