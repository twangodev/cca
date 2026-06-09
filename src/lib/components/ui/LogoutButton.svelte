<script lang="ts">
	import { dev } from '$app/environment';
	import { LogOut } from '@lucide/svelte';
	import { signOut } from '$lib/auth-client';
	import { cn } from '$lib/utils';
	import type { ClassValue } from 'svelte/elements';
	import { buttonClass } from './Button.svelte';

	let { class: className }: { class?: ClassValue } = $props();

	let pending = $state(false);
	let failed = $state(false);

	async function handleLogout() {
		if (pending) return;

		pending = true;
		failed = false;

		try {
			const result = await signOut();
			if (result?.error && !dev) throw result.error;

			window.location.href = dev ? '/dev/guest?clear=1' : '/login';
		} catch {
			if (dev) {
				window.location.href = '/dev/guest?clear=1';
				return;
			}

			failed = true;
			pending = false;
		}
	}
</script>

<button
	type="button"
	onclick={handleLogout}
	disabled={pending}
	aria-busy={pending}
	aria-label={failed ? 'Logout failed. Try again' : pending ? 'Signing out' : 'Log out'}
	title={failed ? 'Logout failed' : pending ? 'Signing out' : 'Log out'}
	class={buttonClass('ghost', 'icon', cn('text-muted hover:text-text', className))}
>
	<LogOut class="size-4" />
</button>
