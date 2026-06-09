<script lang="ts">
	import './layout.css';
	import 'katex/dist/katex.min.css';
	import favicon from '$lib/assets/favicon.svg';
	import type { Snippet } from 'svelte';
	import { ModeWatcher } from 'mode-watcher';
	import SEO from '$lib/components/SEO.svelte';

	interface Props {
		children: Snippet;
	}

	const { children }: Props = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
<SEO />
<ModeWatcher defaultMode="dark" />

{@render children()}
