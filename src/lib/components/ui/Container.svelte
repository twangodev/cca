<script lang="ts" module>
	export type ContainerSize = 'sm' | 'md' | 'lg' | 'xl';
</script>

<script lang="ts">
	import { cn, type WithElementRef } from '$lib/utils';
	import type { HTMLAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	type Props = WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement> & {
		size?: ContainerSize;
		children: Snippet;
	};

	const sizes: Record<ContainerSize, string> = {
		sm: 'max-w-sm',
		md: 'max-w-xl',
		lg: 'max-w-3xl',
		xl: 'max-w-5xl'
	};

	let { size = 'lg', class: className, ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<div bind:this={ref} class={cn('mx-auto w-full px-4', sizes[size], className)} {...rest}>
	{@render children()}
</div>
