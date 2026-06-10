<script lang="ts">
	import type { NavNode } from '$lib/content/types';
	import { site } from '$lib/config';
	import { AdminButton, LogoutButton, ThemeToggle } from '$lib/components/ui';
	import NavTree from './NavTree.svelte';
	import SearchButton from '$lib/components/search/SearchButton.svelte';

	interface Props {
		nav: NavNode[];
		isAdmin?: boolean;
	}

	const { nav, isAdmin = false }: Props = $props();
</script>

<div class="flex h-full flex-col gap-4 overflow-y-auto px-4 py-5">
	<a
		class="text-[1.05rem] font-bold tracking-[-0.01em] text-[color:var(--color-fg,#111827)] no-underline"
		href="/">{site.name}</a
	>
	<SearchButton />
	<nav class="flex-1" aria-label="Documentation">
		<NavTree nodes={nav} />
	</nav>
	<div
		class="flex items-center justify-between border-t [border-top-color:var(--color-border,#e5e7eb)] pt-3"
	>
		<ThemeToggle />
		<div class="flex items-center gap-1">
			{#if isAdmin}
				<AdminButton />
			{/if}
			<LogoutButton />
		</div>
	</div>
</div>
