<script lang="ts">
	import { cn, type WithElementRef } from '$lib/utils';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';
	import TableCell from './TableCell.svelte';
	import TableRow from './TableRow.svelte';

	type Props = WithElementRef<HTMLAttributes<HTMLTableRowElement>, HTMLTableRowElement> & {
		colspan: number;
		cellClass?: ClassValue;
		children: Snippet;
	};

	let {
		colspan,
		cellClass,
		class: className,
		ref = $bindable(null),
		children,
		...rest
	}: Props = $props();
</script>

<TableRow bind:ref class={className} {...rest}>
	<TableCell {colspan} class={cn('py-4 text-center text-muted-foreground', cellClass)}>
		{@render children()}
	</TableCell>
</TableRow>
