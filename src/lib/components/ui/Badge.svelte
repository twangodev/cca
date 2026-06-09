<script lang="ts" module>
	import { cn } from '$lib/utils';
	import type { ClassValue } from 'svelte/elements';

	export type BadgeVariant = 'default' | 'muted' | 'destructive';

	const base = 'inline-flex items-center whitespace-nowrap font-sans text-sm';

	const badgeVariants: Record<BadgeVariant, string> = {
		default: 'font-medium text-text',
		muted: 'text-text',
		destructive: 'font-medium text-red-600'
	};

	export function badgeClass(variant: BadgeVariant, className?: ClassValue | null) {
		return cn(base, badgeVariants[variant], className);
	}
</script>

<script lang="ts">
	import type { WithElementRef } from '$lib/utils';
	import type { HTMLAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	type Props = WithElementRef<HTMLAttributes<HTMLSpanElement>, HTMLSpanElement> & {
		variant?: BadgeVariant;
		children: Snippet;
	};

	let {
		variant = 'muted',
		class: className,
		ref = $bindable(null),
		children,
		...rest
	}: Props = $props();
</script>

<span bind:this={ref} class={badgeClass(variant, className)} {...rest}>
	{@render children()}
</span>
