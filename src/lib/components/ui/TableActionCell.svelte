<script lang="ts">
	import { cn, type WithElementRef } from '$lib/utils';
	import type { HTMLTdAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';
	import TableCell from './TableCell.svelte';

	type Props = WithElementRef<HTMLTdAttributes, HTMLTableCellElement> & {
		children: Snippet;
	};

	let { class: className, ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<TableCell bind:ref class={cn('text-right', className)} {...rest}>
	{@render children()}
</TableCell>
