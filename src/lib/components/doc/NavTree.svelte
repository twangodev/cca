<script lang="ts">
	import type { NavNode } from '$lib/content/types';
	import Self from './NavTree.svelte';
	import { page } from '$app/state';
	import { ChevronRight } from '@lucide/svelte';

	interface Props {
		nodes: NavNode[];
		/** Nesting depth, used for indentation. */
		depth?: number;
	}

	const { nodes, depth = 0 }: Props = $props();

	const currentPath = $derived(normalize(page.url.pathname));

	function normalize(p: string): string {
		if (!p.endsWith('/')) p += '/';
		return p;
	}

	function isActive(route: string | undefined): boolean {
		return !!route && normalize(route) === currentPath;
	}

	/** A section is "open" if it contains the active route (or its own route). */
	function containsActive(node: NavNode): boolean {
		if (isActive(node.route)) return true;
		return node.children.some(containsActive);
	}
</script>

<ul class="nav-list" style:--depth={depth}>
	{#each nodes as node (node.segment)}
		<li class="nav-item">
			{#if node.children.length > 0}
				<details open={containsActive(node)}>
					<summary class="nav-summary" class:active={isActive(node.route)}>
						<ChevronRight class="nav-chevron" size={16} strokeWidth={2.5} aria-hidden="true" />
						{#if node.route}
							<a class="nav-link" href={node.route} class:active={isActive(node.route)}
								>{node.title}</a
							>
						{:else}
							<span class="nav-section-label">{node.title}</span>
						{/if}
					</summary>
					<Self nodes={node.children} depth={depth + 1} />
				</details>
			{:else if node.route}
				<a class="nav-link" href={node.route} class:active={isActive(node.route)}>{node.title}</a>
			{:else}
				<span class="nav-section-label">{node.title}</span>
			{/if}
		</li>
	{/each}
</ul>

<style>
	.nav-list {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.nav-item {
		margin: 0;
	}
	.nav-link,
	.nav-section-label,
	.nav-summary {
		display: block;
		padding: 0.3rem 0.5rem;
		border-radius: 0.375rem;
		font-size: 0.875rem;
		line-height: 1.35;
		color: var(--color-fg-muted, #4b5563);
		text-decoration: none;
	}
	.nav-link:hover {
		background-color: var(--color-surface, #f3f4f6);
		color: var(--color-fg, #111827);
	}
	.nav-link.active {
		background-color: var(--color-accent-soft, #e0edff);
		color: var(--color-accent, #167bff);
		font-weight: 600;
	}
	.nav-section-label {
		font-weight: 600;
		color: var(--color-fg, #111827);
	}
	.nav-summary {
		display: flex;
		align-items: center;
		gap: 0.375rem;
		cursor: pointer;
		font-weight: 600;
		color: var(--color-fg, #111827);
		list-style: none;
	}
	.nav-summary:hover {
		background-color: var(--color-surface, #f3f4f6);
	}
	.nav-summary::-webkit-details-marker {
		display: none;
	}
	/* Expand/collapse chevron (lucide). Rotates when the section is open. */
	.nav-summary :global(.nav-chevron) {
		flex-shrink: 0;
		color: var(--color-fg-muted, #9ca3af);
		transition: transform 150ms ease;
	}
	details[open] > .nav-summary :global(.nav-chevron) {
		transform: rotate(90deg);
	}
	.nav-summary .nav-link,
	.nav-summary .nav-section-label {
		display: inline;
		padding: 0;
		font-weight: 600;
	}
	/* Indent nested levels. */
	:global(details) .nav-list {
		margin-left: 0.75rem;
		border-left: 1px solid var(--color-border, #e5e7eb);
		padding-left: 0.25rem;
	}
</style>
