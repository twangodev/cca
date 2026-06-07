import type { Handle } from '@sveltejs/kit';
import { building } from '$app/environment';
import { auth } from '$lib/server/auth';
import { svelteKitHandler } from 'better-auth/svelte-kit';

const handleBetterAuth: Handle = async ({ event, resolve }) => {
	const session = await auth.api.getSession({ headers: event.request.headers });

	if (session) {
		event.locals.session = session.session;
		event.locals.user = session.user;
	}

	// TODO(auth-gating): central access control goes here. Once the allowlist +
	// role schema is live, gate protected routes (and the `/files/*` R2 route)
	// by checking `event.locals.user` / the user's allowlist role and redirecting
	// or 403-ing unauthenticated/unauthorized requests. Keep auth API routes
	// (handled by svelteKitHandler below) and public docs reachable.

	return svelteKitHandler({ event, resolve, auth, building });
};

export const handle: Handle = handleBetterAuth;
