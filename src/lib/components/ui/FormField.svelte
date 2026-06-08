<script lang="ts">
	import { cn } from '$lib/utils';
	import type { ClassValue } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	interface Props {
		label: string;
		class?: ClassValue;
		children: Snippet;
	}

	let { label, class: className, children }: Props = $props();
</script>

<label class={cn('block', className)}>
	<span class="mb-1 block text-sm font-medium text-text">{label}</span>
	{@render children()}
</label>
