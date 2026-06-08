<script lang="ts" module>
	export type SelectItemData = { value: string; label: string; disabled?: boolean };
</script>

<script lang="ts">
	import { Select } from 'bits-ui';
	import { Check, ChevronsUpDown } from '@lucide/svelte';
	import { cn } from '$lib/utils';
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		items: SelectItemData[];
		value?: string;
		name?: string;
		placeholder?: string;
		disabled?: boolean;
		class?: ClassValue;
		contentClass?: ClassValue;
		onValueChange?: (value: string) => void;
	}

	let {
		items,
		value = $bindable(''),
		name,
		placeholder = 'Select…',
		disabled = false,
		class: className,
		contentClass,
		onValueChange
	}: Props = $props();

	const selectedLabel = $derived(items.find((i) => i.value === value)?.label);
</script>

<Select.Root type="single" {items} {name} {disabled} bind:value {onValueChange}>
	<Select.Trigger
		class={cn(
			'flex h-9 w-full items-center justify-between gap-2 rounded-lg border border-subtle bg-bg px-3 py-2 text-sm text-text shadow-sm transition-colors hover:border-muted focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/30 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 data-[placeholder]:text-muted',
			className
		)}
	>
		<span class="truncate">{selectedLabel ?? placeholder}</span>
		<ChevronsUpDown class="size-4 shrink-0 text-muted" />
	</Select.Trigger>
	<Select.Portal>
		<Select.Content
			sideOffset={4}
			class={cn(
				'z-50 max-h-72 w-[var(--bits-floating-anchor-width)] min-w-[8rem] overflow-hidden rounded-lg border border-subtle bg-bg p-1 shadow-lg duration-150 animate-in fade-in-0',
				contentClass
			)}
		>
			<Select.Viewport>
				{#each items as item (item.value)}
					<Select.Item
						value={item.value}
						label={item.label}
						disabled={item.disabled}
						class="flex cursor-pointer items-center justify-between rounded-md px-2 py-1.5 text-sm text-text outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-surface"
					>
						{#snippet children({ selected })}
							{item.label}
							{#if selected}
								<Check class="size-4 text-accent" />
							{/if}
						{/snippet}
					</Select.Item>
				{/each}
			</Select.Viewport>
		</Select.Content>
	</Select.Portal>
</Select.Root>
