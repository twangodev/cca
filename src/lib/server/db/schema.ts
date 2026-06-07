import { pgTable, text, timestamp } from 'drizzle-orm/pg-core';

// Re-export the Better Auth core tables (user/session/account/verification).
export * from './auth.schema';

// ---------------------------------------------------------------------------
// TODO(auth-gating): Allowlist + role schema (stub).
//
// The site will be gated behind an email allowlist with simple roles. This is a
// placeholder shape so the porter/orchestrator can build on it; the full
// gating logic (hooks.server.ts) and admin UI are NOT implemented yet.
//
//   - `allowlist`: emails permitted to sign up / access gated content.
//   - role is stored per entry (e.g. 'admin' | 'member').
//
// Flesh this out and wire it into `auth` (e.g. a databaseHook on signUp) and
// `hooks.server.ts` when implementing access control.
// ---------------------------------------------------------------------------
export const allowlist = pgTable('allowlist', {
	email: text('email').primaryKey(),
	role: text('role').notNull().default('member'), // TODO: enum 'admin' | 'member'
	invitedBy: text('invited_by'),
	createdAt: timestamp('created_at')
		.$defaultFn(() => new Date())
		.notNull()
});
