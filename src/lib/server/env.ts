import { building } from '$app/environment';
import { env } from '$env/dynamic/private';

export function privateEnv(name: string, buildFallback?: string): string | undefined {
	return env[name] ?? (building ? buildFallback : undefined);
}

export function requiredPrivateEnv(name: string, buildFallback?: string): string {
	const value = privateEnv(name, buildFallback);

	if (!value) throw new Error(`${name} is not set`);

	return value;
}
