<script lang="ts" module>
	export type CardVariant = 'default' | 'glass';

	export const cardVariants: Record<CardVariant, string> = {
		default: 'rounded-xl border border-subtle bg-surface p-6',
		glass: 'rounded-2xl border border-border bg-background/80 p-8 shadow-xl backdrop-blur-md'
	};
</script>

<script lang="ts">
	import { cn, type WithElementRef } from '$lib/utils';
	import type { HTMLAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	type Props = WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement> & {
		variant?: CardVariant;
		children: Snippet;
	};

	let {
		variant = 'default',
		class: className,
		ref = $bindable(null),
		children,
		...rest
	}: Props = $props();
</script>

<div bind:this={ref} class={cn(cardVariants[variant], className)} {...rest}>
	{@render children()}
</div>
