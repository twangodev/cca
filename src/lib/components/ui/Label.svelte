<script lang="ts">
	import { cn, type WithElementRef } from '$lib/utils';
	import type { HTMLLabelAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	type Props = WithElementRef<HTMLLabelAttributes, HTMLLabelElement> & {
		children: Snippet;
	};

	let { class: className, ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<label bind:this={ref} class={cn('text-sm font-medium text-text select-none', className)} {...rest}>
	{@render children()}
</label>
