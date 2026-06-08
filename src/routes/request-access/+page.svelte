<script lang="ts">
	import AuthBackground from '$lib/components/AuthBackground.svelte';
</script>

<svelte:head><title>Request access · CCA</title></svelte:head>

<AuthBackground class="pointer-events-none fixed inset-0 -z-10" />

<div class="relative z-10 flex min-h-screen items-center justify-center px-4 py-12">
	<div
		class="border-border/60 bg-background/80 w-full max-w-md rounded-2xl border p-8 text-center shadow-xl backdrop-blur-md"
	>
		<h1 class="text-foreground text-2xl font-semibold tracking-tight">You're not on the list yet</h1>
		<p class="text-muted-foreground mt-3 text-sm leading-relaxed">
			This site is invite-only. Your email isn't on the invite list. Ask an admin to add you, then
			come back and sign up with that email.
		</p>
		<a
			href="/login"
			class="bg-primary text-primary-foreground hover:bg-primary/90 mt-6 inline-block rounded-lg px-4 py-2 text-sm font-semibold transition-colors"
		>
			Back to sign in
		</a>
	</div>
</div>
