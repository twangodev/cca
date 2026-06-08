<script lang="ts">
	import AuthBackground from './AuthBackground.svelte';
	import { Card, ThemeToggle } from './ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	// Full-screen auth chrome: the WebGL bloom backdrop, a corner theme toggle, and
	// a centered glass card. Pages pass only their content; all styling lives here.
	let { class: cardClass, children }: { class?: ClassValue; children: Snippet } = $props();
</script>

<AuthBackground class="pointer-events-none fixed inset-0 -z-10" />

<div class="fixed top-4 right-4 z-20">
	<ThemeToggle />
</div>

<div class="relative z-10 flex min-h-screen items-center justify-center px-4 py-12">
	<Card variant="glass" class={cardClass}>
		{@render children()}
	</Card>
</div>
