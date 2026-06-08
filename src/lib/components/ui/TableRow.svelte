<script lang="ts">
	import { cn, type WithElementRef } from '$lib/utils';
	import type { HTMLAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	type Props = WithElementRef<HTMLAttributes<HTMLTableRowElement>, HTMLTableRowElement> & {
		children: Snippet;
	};

	let { class: className, ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<tr bind:this={ref} class={cn('transition-colors', className)} {...rest}>
	{@render children()}
</tr>
