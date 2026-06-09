<script lang="ts">
	import { Shield } from '@lucide/svelte';
	import { cn } from '$lib/utils';
	import type { ClassValue } from 'svelte/elements';
	import { buttonClass } from './Button.svelte';

	let { class: className }: { class?: ClassValue } = $props();
</script>

<a
	href="/admin"
	aria-label="Admin"
	title="Admin"
	class={buttonClass('ghost', 'icon', cn('text-muted hover:text-text', className))}
>
	<Shield class="size-4" />
</a>
