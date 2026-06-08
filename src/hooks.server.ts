import { redirect, type Handle } from '@sveltejs/kit';
import { building, dev } from '$app/environment';
import { eq } from 'drizzle-orm';
import { auth } from '$lib/server/auth';
import { db } from '$lib/server/db';
import { allowlist } from '$lib/server/db/schema';
import { DEV_GUEST_COOKIE, devGuestUser } from '$lib/server/dev-guest';
import { svelteKitHandler } from 'better-auth/svelte-kit';

const PUBLIC_EXACT = new Set(['/login', '/request-access', '/favicon.ico']);
function isPublic(p: string): boolean {
	return (
		PUBLIC_EXACT.has(p) ||
		(dev && p === '/dev/guest') || // dev-only guest-bypass endpoint (no-op in prod)
		p.startsWith('/api/auth/') || // better-auth endpoints — gating these breaks login
		p.startsWith('/_app/') || // client JS/CSS so /login can hydrate
		p.startsWith('/fonts/') // web fonts referenced by layout.css
	);
}
const isAdminPath = (p: string) => p === '/admin' || p.startsWith('/admin/');

export const handle: Handle = async ({ event, resolve }) => {
	const session = await auth.api.getSession({ headers: event.request.headers });
	if (session) {
		event.locals.session = session.session;
		event.locals.user = session.user;
	}

	// Dev-only guest bypass: a real session always wins; otherwise, if the guest
	// cookie is set, inject a synthetic user (no DB session is created). The whole
	// block is tree-shaken out of production builds since `dev` is statically false.
	let isGuest = false;
	if (dev && !event.locals.user && event.cookies.get(DEV_GUEST_COOKIE) === '1') {
		event.locals.user = devGuestUser();
		isGuest = true;
	}

	// trailingSlash is 'always', so canonical paths end in '/'. Normalize before
	// matching the public/admin lists (otherwise '/login/' wouldn't match '/login'
	// and the gate would loop-redirect the login page).
	const path = event.url.pathname.replace(/\/+$/, '') || '/';
	if (!isPublic(path)) {
		const user = event.locals.user;
		if (!user) throw redirect(302, `/login?redirectTo=${encodeURIComponent(path)}`);

		// Live membership: signup is already blocked for non-allowlisted emails
		// (databaseHooks.user.create.before), but a live lookup means removing
		// someone from the allowlist revokes their access on the next navigation.
		// Skip on /files/* so asset-heavy pages don't issue a DB query per asset
		// (those still require a valid session via the !user check above).
		// The dev guest isn't on the allowlist by design, so skip the lookup for it.
		if (!isGuest && !path.startsWith('/files/')) {
			const entry = await db.query.allowlist.findFirst({
				where: eq(allowlist.email, user.email.toLowerCase())
			});
			if (!entry) throw redirect(302, '/request-access');
		}

		if (isAdminPath(path) && !user.role?.split(',').includes('admin')) {
			throw redirect(302, '/');
		}
	}

	return svelteKitHandler({ event, resolve, auth, building });
};
