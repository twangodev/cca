<script lang="ts">
	import type { NavNode } from '$lib/content/types';
	import { site } from '$lib/config';
	import { LogoutButton, ThemeToggle } from '$lib/components/ui';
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
	<div class="sidebar-footer">
		<ThemeToggle />
		<LogoutButton />
	</div>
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
	.sidebar-footer {
		border-top: 1px solid var(--color-border, #e5e7eb);
		padding-top: 0.75rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
</style>
