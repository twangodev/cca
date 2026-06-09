<script lang="ts">
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import { site } from '$lib/config';

	const { data }: { data: PageData } = $props();

	const Doc = $derived(data.hasIndex ? data.component : undefined);
</script>

<SEO title={data.title} description={data.description} canonical="/" />

{#if data.hasIndex && Doc}
	<Doc />
{:else if !data.hasIndex}
	<div class="prose max-w-none dark:prose-invert">
		<h1>{site.name}</h1>
		<p>{site.description}</p>
		<ul>
			{#each data.nav as section (section.segment)}
				<li>
					{#if section.route}
						<a href={section.route}>{section.title}</a>
					{:else}
						{section.title}
					{/if}
				</li>
			{/each}
		</ul>
	</div>
{/if}
