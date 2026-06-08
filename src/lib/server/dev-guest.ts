// Dev-only guest bypass.
//
// This lets you click past the auth gate during local development WITHOUT
// creating a real better-auth session (no DB writes, no OAuth round-trip). It
// works by setting a cookie that `hooks.server.ts` recognises — but ONLY when
// `dev` is true. Every consumer guards on `dev` from `$app/environment`, which
// is statically `false` in production builds, so all of this is tree-shaken out
// of the deployed Worker and the cookie is inert in prod.
import type { UserWithRole } from 'better-auth/plugins/admin';

export const DEV_GUEST_COOKIE = 'dev-guest';

// A synthetic, non-persisted user. Role is 'member' so the guest can browse
// gated content but the /admin gate still blocks them (flip to 'admin' here if
// you need to dev the admin UI without a real account).
export function devGuestUser(): UserWithRole {
	const now = new Date();
	return {
		id: 'dev-guest',
		name: 'Guest (dev)',
		email: 'guest@dev.local',
		emailVerified: true,
		image: null,
		createdAt: now,
		updatedAt: now,
		role: 'member',
		banned: false,
		banReason: null,
		banExpires: null
	};
}
