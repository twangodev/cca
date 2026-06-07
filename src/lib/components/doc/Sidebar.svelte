<script lang="ts">
	import type { NavNode } from '$lib/content/types';
	import { site } from '$lib/config';
	import NavTree from './NavTree.svelte';

	interface Props {
		nav: NavNode[];
	}

	const { nav }: Props = $props();
</script>

<div class="sidebar-inner">
	<a class="site-title" href="/">{site.name}</a>
	<nav class="sidebar-nav" aria-label="Documentation">
		<NavTree nodes={nav} />
	</nav>
</div>

<style>
	.sidebar-inner {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		height: 100%;
		padding: 1.25rem 1rem;
		overflow-y: auto;
	}
	.site-title {
		font-size: 1.05rem;
		font-weight: 700;
		letter-spacing: -0.01em;
		color: var(--color-fg, #111827);
		text-decoration: none;
	}
	.sidebar-nav {
		flex: 1;
	}
</style>
