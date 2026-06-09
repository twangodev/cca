import { error, fail } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { allowlist } from '$lib/server/db/schema';
import { auth } from '$lib/server/auth';
import type { Actions, PageServerLoad } from './$types';

function isAdmin(role: string | null | undefined): boolean {
	return !!role && role.split(',').includes('admin');
}

const VALID_ROLES = new Set(['admin', 'member']);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const load: PageServerLoad = async ({ locals, request }) => {
	// Defense in depth: hooks.server.ts already gates /admin, but never trust that
	// alone for a server load that exposes user data.
	if (!isAdmin(locals.user?.role)) {
		throw error(403, 'Admins only');
	}

	const invites = await db.select().from(allowlist);

	let users: Awaited<ReturnType<typeof auth.api.listUsers>>['users'] = [];
	try {
		const result = await auth.api.listUsers({ query: {}, headers: request.headers });
		users = result.users;
	} catch {
		// listUsers can fail if the session can't be re-derived from headers; render
		// the page with an empty user list rather than 500-ing the whole admin view.
		users = [];
	}

	return { invites, users };
};

export const actions: Actions = {
	addInvite: async ({ request, locals }) => {
		// Never trust a client-sent role — re-check the caller is an admin.
		if (!isAdmin(locals.user?.role)) {
			throw error(403, 'Admins only');
		}

		const data = await request.formData();
		const email = String(data.get('email') ?? '')
			.trim()
			.toLowerCase();
		const role = String(data.get('role') ?? 'member');

		if (!EMAIL_RE.test(email)) {
			return fail(400, { action: 'addInvite', message: 'Enter a valid email address.' });
		}
		if (!VALID_ROLES.has(role)) {
			return fail(400, { action: 'addInvite', message: 'Invalid role.' });
		}

		await db
			.insert(allowlist)
			.values({ email, role, invitedBy: locals.user?.id })
			.onConflictDoUpdate({
				target: allowlist.email,
				set: { role, invitedBy: locals.user?.id }
			});

		return { action: 'addInvite', success: true, email };
	},

	removeInvite: async ({ request, locals }) => {
		if (!isAdmin(locals.user?.role)) {
			throw error(403, 'Admins only');
		}

		const data = await request.formData();
		const email = String(data.get('email') ?? '')
			.trim()
			.toLowerCase();

		if (!email) {
			return fail(400, { action: 'removeInvite', message: 'Missing email.' });
		}

		await db.delete(allowlist).where(eq(allowlist.email, email));
		return { action: 'removeInvite', success: true, email };
	},

	setUserRole: async ({ request, locals }) => {
		if (!isAdmin(locals.user?.role)) {
			throw error(403, 'Admins only');
		}

		const data = await request.formData();
		const userId = String(data.get('userId') ?? '');
		const role = String(data.get('role') ?? '');

		if (!userId) {
			return fail(400, { action: 'setUserRole', message: 'Missing user id.' });
		}
		if (!VALID_ROLES.has(role)) {
			return fail(400, { action: 'setUserRole', message: 'Invalid role.' });
		}

		try {
			// setRole's role type is narrowed to the plugin's built-in 'user' | 'admin';
			// our custom 'member' is accepted at runtime (no custom `roles` registry
			// configured → no validation), so cast to satisfy the type.
			await auth.api.setRole({
				body: { userId, role: role as 'admin' | 'user' },
				headers: request.headers
			});
		} catch {
			return fail(500, { action: 'setUserRole', message: 'Failed to update user role.' });
		}

		return { action: 'setUserRole', success: true, userId, role };
	}
};
