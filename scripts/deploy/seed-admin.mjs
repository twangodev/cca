// Seed (or promote) an allowlist entry to role=admin so a first user can
// bootstrap by signing in with Google.
//   DATABASE_URL=... bun scripts/deploy/seed-admin.mjs <email>
import { neon } from '@neondatabase/serverless';

const email = (process.argv[2] || '').trim().toLowerCase();
if (!email) {
	console.error('usage: bun scripts/deploy/seed-admin.mjs <email>');
	process.exit(1);
}
if (!process.env.DATABASE_URL) {
	console.error('DATABASE_URL is not set');
	process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);
await sql`
	INSERT INTO allowlist (email, role, created_at)
	VALUES (${email}, 'admin', now())
	ON CONFLICT (email) DO UPDATE SET role = 'admin'
`;
const rows = await sql`SELECT email, role FROM allowlist ORDER BY created_at`;
console.log('allowlist now:', rows);
