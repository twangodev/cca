<script lang="ts">
	import { cn, type WithElementRef } from '$lib/utils';
	import type { HTMLAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	type Props = WithElementRef<HTMLAttributes<HTMLTableSectionElement>, HTMLTableSectionElement> & {
		children: Snippet;
	};

	let { class: className, ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<thead bind:this={ref} class={cn('bg-surface text-left text-muted', className)} {...rest}>
	{@render children()}
</thead>
