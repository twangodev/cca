<script lang="ts">
	import { cn, type WithElementRef } from '$lib/utils';
	import type { HTMLAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	type Props = WithElementRef<HTMLAttributes<HTMLTableSectionElement>, HTMLTableSectionElement> & {
		children: Snippet;
	};

	let { class: className, ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<tbody bind:this={ref} class={cn('[&>tr]:border-t [&>tr]:border-subtle', className)} {...rest}>
	{@render children()}
</tbody>
