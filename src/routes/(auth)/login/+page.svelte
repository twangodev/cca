<script lang="ts">
	import { page } from '$app/state';
	import { dev } from '$app/environment';
	import { authClient } from '$lib/auth-client';
	import AuthShell from '$lib/components/AuthShell.svelte';
	import GoogleButton from '$lib/components/GoogleButton.svelte';
	import { Alert, Button, Heading, Link, Text } from '$lib/components/ui';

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

<AuthShell class="w-full max-w-sm">
	<Heading level={3} as="h1">CCA Guide</Heading>
	<Text size="sm" class="mt-1 text-muted-foreground">Sign in to continue.</Text>

	{#if hasError}
		<Alert variant="destructive" class="mt-4">
			That Google account isn't on the invite list.
			<Link href="/request-access" underline>Request access</Link>.
		</Alert>
	{/if}

	<div class="mt-6">
		<GoogleButton {loading} onclick={signInWithGoogle} />
	</div>

	{#if dev}
		<Button
			href="/dev/guest?redirectTo={encodeURIComponent(redirectTo)}"
			variant="ghost"
			size="sm"
			class="mt-3 w-full border border-dashed border-subtle"
			data-sveltekit-reload
		>
			Continue as guest (dev only)
		</Button>
	{/if}

	<Text size="xs" class="mt-6 text-center text-muted-foreground">
		Access is invite-only.
		<Link href="/request-access" underline>Request access</Link>
	</Text>
</AuthShell>
