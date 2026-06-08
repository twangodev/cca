import { pgTable, text, timestamp } from 'drizzle-orm/pg-core';

// Re-export the Better Auth core tables (user/session/account/verification).
export * from './auth.schema';

export const allowlist = pgTable('allowlist', {
	email: text('email').primaryKey(), // always stored lowercase
	role: text('role').notNull().default('member'), // 'admin' | 'member' — role granted at signup
	invitedBy: text('invited_by'),
	createdAt: timestamp('created_at')
		.$defaultFn(() => new Date())
		.notNull()
});
