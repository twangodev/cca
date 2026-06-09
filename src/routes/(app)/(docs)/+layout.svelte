<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { LayoutData } from './$types';
	import DocShell from '$lib/components/doc/DocShell.svelte';

	interface Props {
		data: LayoutData;
		children: Snippet;
	}

	const { data, children }: Props = $props();
</script>

<DocShell nav={data.nav} isAdmin={data.isAdmin}>
	{@render children()}
</DocShell>
