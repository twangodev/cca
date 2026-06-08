import { dev } from '$app/environment';
import { error, redirect } from '@sveltejs/kit';
import { DEV_GUEST_COOKIE } from '$lib/server/dev-guest';
import type { RequestHandler } from './$types';

// Don't let trailingSlash:'always' (set for content routes) 308 this endpoint.
export const trailingSlash = 'ignore';

// GET /dev/guest         -> set the guest cookie, redirect to ?redirectTo (or /)
// GET /dev/guest?clear=1 -> clear the guest cookie, redirect to /login
// 404 in production: `dev` is statically false there, so this whole handler
// becomes `if (true) throw error(404)`.
export const GET: RequestHandler = ({ cookies, url }) => {
	if (!dev) throw error(404);

	if (url.searchParams.get('clear')) {
		cookies.delete(DEV_GUEST_COOKIE, { path: '/' });
		throw redirect(303, '/login');
	}

	cookies.set(DEV_GUEST_COOKIE, '1', {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: false
	});
	throw redirect(303, url.searchParams.get('redirectTo') || '/');
};
