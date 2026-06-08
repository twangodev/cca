<script lang="ts" module>
	export type AlertVariant = 'default' | 'destructive';

	export const alertVariants: Record<AlertVariant, string> = {
		default: 'border-subtle bg-surface text-text',
		destructive: 'border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400'
	};
</script>

<script lang="ts">
	import { cn, type WithElementRef } from '$lib/utils';
	import type { HTMLAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	type Props = WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement> & {
		variant?: AlertVariant;
		children: Snippet;
	};

	let {
		variant = 'default',
		class: className,
		ref = $bindable(null),
		role = 'alert',
		children,
		...rest
	}: Props = $props();
</script>

<div
	bind:this={ref}
	{role}
	class={cn('rounded-lg border px-3 py-2 text-sm', alertVariants[variant], className)}
	{...rest}
>
	{@render children()}
</div>
