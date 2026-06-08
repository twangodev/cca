<script lang="ts">
	import { cn, type WithElementRef } from '$lib/utils';
	import type { HTMLThAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	type Props = WithElementRef<HTMLThAttributes, HTMLTableCellElement> & {
		children?: Snippet;
	};

	let { class: className, ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<th bind:this={ref} class={cn('px-3 py-2 font-medium', className)} {...rest}>
	{#if children}{@render children()}{/if}
</th>
