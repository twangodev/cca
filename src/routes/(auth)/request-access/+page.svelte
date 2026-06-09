<script lang="ts">
	import AuthShell from '$lib/components/AuthShell.svelte';
	import { Button, Heading, Text } from '$lib/components/ui';
</script>

<svelte:head><title>Request access · CCA</title></svelte:head>

<AuthShell class="w-full max-w-md text-center">
	<Heading level={3} as="h1">You're not on the list yet</Heading>
	<Text size="sm" class="mt-3 text-muted-foreground">
		This site is invite-only. Your email isn't on the invite list. Ask an admin to add you, then
		come back and sign up with that email.
	</Text>
	<Button href="/login" size="lg" class="mt-6">Back to sign in</Button>
</AuthShell>
