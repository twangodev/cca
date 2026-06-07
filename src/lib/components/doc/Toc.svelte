<script lang="ts">
	import { tocState } from './toc.svelte';

	const items = $derived(tocState.items);
</script>

{#if items.length > 0}
	<nav class="toc" aria-label="On this page">
		<p class="toc-title">On this page</p>
		<ul class="toc-list">
			{#each items as item (item.id)}
				<li class="toc-item" style:--level={item.level - 2}>
					<a href={`#${item.id}`}>{item.text}</a>
				</li>
			{/each}
		</ul>
	</nav>
{/if}

<style>
	.toc {
		position: sticky;
		top: 5rem;
		font-size: 0.8125rem;
	}
	.toc-title {
		margin: 0 0 0.5rem;
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--color-fg-muted, #9ca3af);
	}
	.toc-list {
		margin: 0;
		padding: 0;
		list-style: none;
		border-left: 1px solid var(--color-border, #e5e7eb);
	}
	.toc-item {
		padding-left: calc(0.75rem + var(--level) * 0.75rem);
	}
	.toc-item a {
		display: block;
		padding: 0.2rem 0;
		color: var(--color-fg-muted, #6b7280);
		text-decoration: none;
		line-height: 1.35;
	}
	.toc-item a:hover {
		color: var(--color-accent, #167bff);
	}
</style>
