import type { UserWithRole } from 'better-auth/plugins/admin';
import type { Session } from 'better-auth';

// The admin-plugin columns are nullable in the DB, so getSession returns them as
// `T | null | undefined`. Widen UserWithRole's narrower types to match.
type AppUser = Omit<UserWithRole, 'role' | 'banned' | 'banReason' | 'banExpires'> & {
	role?: string | null;
	banned?: boolean | null;
	banReason?: string | null;
	banExpires?: Date | null;
};

// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		interface Platform {
			env: Env;
			ctx: ExecutionContext;
			caches: CacheStorage;
			cf?: IncomingRequestCfProperties;
		}

		interface Locals {
			user?: AppUser;
			session?: Session;
		}

		// interface Error {}
		// interface PageData {}
		// interface PageState {}
	}
}

export {};
