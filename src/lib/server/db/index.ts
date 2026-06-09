import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import * as schema from './schema';
import { requiredPrivateEnv } from '$lib/server/env';

const databaseUrl = requiredPrivateEnv(
	'DATABASE_URL',
	'postgres://user:password@localhost:5432/build'
);

const client = neon(databaseUrl);

export const db = drizzle(client, { schema });
