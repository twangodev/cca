<script lang="ts">
	import { cn } from '$lib/utils';
	import type { ClassValue } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	interface Props {
		class?: ClassValue;
		children: Snippet;
	}

	let { class: className, children }: Props = $props();
</script>

<dl class={cn('space-y-2.5 text-[15px]', className)}>
	{@render children()}
</dl>
