<script lang="ts">
	import { cn, type WithElementRef } from '$lib/utils';
	import type { HTMLAttributes, ClassValue } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	type Props = WithElementRef<HTMLAttributes<HTMLTableElement>, HTMLTableElement> & {
		wrapperClass?: ClassValue;
		children: Snippet;
	};

	let {
		class: className,
		wrapperClass,
		ref = $bindable(null),
		children,
		...rest
	}: Props = $props();
</script>

<div class={cn('overflow-hidden rounded-lg border border-subtle', wrapperClass)}>
	<table bind:this={ref} class={cn('w-full text-sm', className)} {...rest}>
		{@render children()}
	</table>
</div>
