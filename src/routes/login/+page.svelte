<script lang="ts">
	import { page } from '$app/state';
	import { authClient } from '$lib/auth-client';
	import AuthBackground from '$lib/components/AuthBackground.svelte';
	import GoogleLogo from '$lib/components/GoogleLogo.svelte';
	import { Button, Alert } from '$lib/components/ui';

	let loading = $state(false);

	const redirectTo = $derived(page.url.searchParams.get('redirectTo') || '/');
	const hasError = $derived(page.url.searchParams.has('error'));

	async function signInWithGoogle() {
		if (loading) return;
		loading = true;
		// Redirects the browser to Google. On allowlist rejection (the
		// user.create.before hook throws), better-auth redirects to errorCallbackURL.
		await authClient.signIn.social({
			provider: 'google',
			callbackURL: redirectTo,
			errorCallbackURL: '/request-access'
		});
		loading = false;
	}
</script>

<svelte:head><title>Sign in · CCA Guide</title></svelte:head>

<AuthBackground class="pointer-events-none fixed inset-0 -z-10" />

<div class="relative z-10 flex min-h-screen items-center justify-center px-4 py-12">
	<div
		class="w-full max-w-sm rounded-2xl border border-border bg-background/80 p-8 shadow-xl backdrop-blur-md"
	>
		<h1 class="text-2xl font-semibold tracking-tight text-foreground">CCA Guide</h1>
		<p class="mt-1 text-sm text-muted-foreground">Sign in to continue.</p>

		{#if hasError}
			<Alert variant="destructive" class="mt-4">
				That Google account isn't on the invite list.
				<a href="/request-access" class="font-medium underline">Request access</a>.
			</Alert>
		{/if}

		<Button
			variant="outline"
			size="lg"
			onclick={signInWithGoogle}
			disabled={loading}
			class="mt-6 w-full gap-3 border-border bg-white py-2.5 font-semibold text-[#1a1916] shadow-sm hover:border-border hover:bg-[#f6f7f9] disabled:cursor-not-allowed disabled:opacity-60"
		>
			<GoogleLogo class="h-5 w-5" />
			{loading ? 'Redirecting…' : 'Continue with Google'}
		</Button>

		<p class="mt-6 text-center text-xs text-muted-foreground">
			Access is invite-only.
			<a href="/request-access" class="underline">Request access</a>
		</p>
	</div>
</div>
