<script lang="ts">
	import { cn, type WithElementRef } from '$lib/utils';
	import type { HTMLAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';
	import Heading from './Heading.svelte';

	type Props = WithElementRef<HTMLAttributes<HTMLElement>, HTMLElement> & {
		title?: string;
		heading?: Snippet;
		children: Snippet;
	};

	let {
		title,
		heading,
		class: className,
		ref = $bindable(null),
		children,
		...rest
	}: Props = $props();
</script>

<section bind:this={ref} class={cn('space-y-3', className)} {...rest}>
	{#if heading}
		{@render heading()}
	{:else if title}
		<Heading level={5} as="h2">{title}</Heading>
	{/if}
	{@render children()}
</section>
