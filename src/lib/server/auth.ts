import { betterAuth } from 'better-auth/minimal';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { admin as adminPlugin } from 'better-auth/plugins/admin';
import { APIError } from 'better-auth/api';
import { env } from '$env/dynamic/private';
import { getRequestEvent } from '$app/server';
import { eq } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { allowlist } from '$lib/server/db/schema';

export const auth = betterAuth({
	baseURL: env.ORIGIN,
	secret: env.BETTER_AUTH_SECRET,
	database: drizzleAdapter(db, { provider: 'pg' }),
	socialProviders: {
		google: {
			clientId: env.GOOGLE_CLIENT_ID!,
			clientSecret: env.GOOGLE_CLIENT_SECRET!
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
