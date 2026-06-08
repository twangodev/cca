<script lang="ts">
	import { cn, type WithElementRef } from '$lib/utils';
	import type { HTMLTdAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	type Props = WithElementRef<HTMLTdAttributes, HTMLTableCellElement> & {
		children?: Snippet;
	};

	let { class: className, ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<td bind:this={ref} class={cn('px-3 py-2', className)} {...rest}>
	{#if children}{@render children()}{/if}
</td>
