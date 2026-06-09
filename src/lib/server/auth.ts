import { betterAuth } from 'better-auth/minimal';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { admin as adminPlugin } from 'better-auth/plugins/admin';
import { APIError } from 'better-auth/api';
import { getRequestEvent } from '$app/server';
import { eq } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { allowlist } from '$lib/server/db/schema';
import { privateEnv, requiredPrivateEnv } from '$lib/server/env';

const authSecret = requiredPrivateEnv(
	'BETTER_AUTH_SECRET',
	'build-only-better-auth-secret-at-least-32-characters'
);
const googleClientId = requiredPrivateEnv('GOOGLE_CLIENT_ID', 'build-only-google-client-id');
const googleClientSecret = requiredPrivateEnv(
	'GOOGLE_CLIENT_SECRET',
	'build-only-google-client-secret'
);

export const auth = betterAuth({
	baseURL: privateEnv('ORIGIN', 'http://localhost:4173'),
	secret: authSecret,
	database: drizzleAdapter(db, { provider: 'pg' }),
	socialProviders: {
		google: {
			clientId: googleClientId,
			clientSecret: googleClientSecret
		}
	},
	databaseHooks: {
		user: {
			create: {
				before: async (user) => {
					const email = user.email.toLowerCase();
					const entry = await db.query.allowlist.findFirst({
						where: eq(allowlist.email, email)
					});
					if (!entry) {
						throw new APIError('FORBIDDEN', {
							message: 'This email is not on the invite list. Request access first.'
						});
					}
					return { data: { ...user, email, role: entry.role } };
				}
			}
		}
	},
	plugins: [
		adminPlugin({ defaultRole: 'member', adminRoles: ['admin'] }),
		sveltekitCookies(getRequestEvent) // MUST stay last
	]
});
