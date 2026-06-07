<script lang="ts">
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';

	const { data }: { data: PageData } = $props();

	// The compiled markdown component is already wrapped in DocLayout (the default
	// mdsvex layout), so we render it directly.
	const Doc = $derived(data.component);
</script>

<SEO title={data.title} description={data.description} canonical={data.route} />

<Doc />
