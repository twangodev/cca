<script lang="ts">
	import './layout.css';
	import 'katex/dist/katex.min.css';
	import favicon from '$lib/assets/favicon.svg';
	import type { Snippet } from 'svelte';
	import { ModeWatcher } from 'mode-watcher';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import Sidebar from '$lib/components/doc/Sidebar.svelte';
	import Toc from '$lib/components/doc/Toc.svelte';
	import SEO from '$lib/components/SEO.svelte';
	import { ThemeToggle } from '$lib/components/ui';

	interface Props {
		data: { nav: import('$lib/content/types').NavNode[] };
		children: Snippet;
	}

	const { data, children }: Props = $props();

	let mobileNavOpen = $state(false);

	// Auth/admin routes render bare (no docs sidebar/topbar/toc chrome).
	const bareLayout = $derived.by(() => {
		const p: string = page.url.pathname.replace(/\/+$/, '') || '/';
		return p === '/login' || p === '/request-access' || p.startsWith('/admin');
	});

	// Close the mobile drawer after any navigation completes.
	afterNavigate(() => {
		mobileNavOpen = false;
	});
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
<SEO />
<ModeWatcher defaultMode="dark" />

{#if bareLayout}
	{@render children()}
{:else}
	<div class="shell">
		<header class="topbar">
			<button
				class="menu-toggle"
				type="button"
				aria-label="Toggle navigation"
				aria-expanded={mobileNavOpen}
				onclick={() => (mobileNavOpen = !mobileNavOpen)}
			>
				<svg
					width="20"
					height="20"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
				>
					<line x1="3" y1="6" x2="21" y2="6" />
					<line x1="3" y1="12" x2="21" y2="12" />
					<line x1="3" y1="18" x2="21" y2="18" />
				</svg>
			</button>
			<a class="topbar-title" href="/">CCA Guide</a>
			<div class="topbar-actions">
				<ThemeToggle class="size-8" />
			</div>
		</header>

		<aside class="sidebar" class:open={mobileNavOpen}>
			<Sidebar nav={data.nav} />
		</aside>

		{#if mobileNavOpen}
			<button
				class="scrim"
				type="button"
				aria-label="Close navigation"
				onclick={() => (mobileNavOpen = false)}
			></button>
		{/if}

		<main class="content">
			<div class="content-inner">
				{@render children()}
			</div>
		</main>

		<aside class="toc-rail">
			<Toc />
		</aside>
	</div>
{/if}

<style>
	.shell {
		display: grid;
		grid-template-columns: 16rem minmax(0, 1fr) 14rem;
		grid-template-areas: 'sidebar content toc';
		min-height: 100vh;
		max-width: 90rem;
		margin: 0 auto;
	}
	.topbar {
		display: none;
	}
	.topbar-actions {
		margin-left: auto;
	}
	/* Base: hidden on desktop. The max-width:768px media query below (later in
	   source order) flips this to inline-flex so the hamburger shows on mobile. */
	.menu-toggle {
		display: none;
	}
	.sidebar {
		grid-area: sidebar;
		position: sticky;
		top: 0;
		height: 100vh;
		border-right: 1px solid var(--color-border, #e5e7eb);
		background-color: var(--color-bg, #fff);
	}
	.content {
		grid-area: content;
		min-width: 0;
		padding: 2rem 2.5rem 4rem;
	}
	.content-inner {
		max-width: 48rem;
		margin: 0 auto;
	}
	.toc-rail {
		grid-area: toc;
		padding: 2rem 1rem;
	}
	.scrim {
		display: none;
	}

	/* Tablet: drop the right-hand TOC rail. */
	@media (max-width: 1100px) {
		.shell {
			grid-template-columns: 16rem minmax(0, 1fr);
			grid-template-areas: 'sidebar content';
		}
		.toc-rail {
			display: none;
		}
	}

	/* Mobile: collapse the sidebar into a drawer with a top bar toggle. */
	@media (max-width: 768px) {
		.shell {
			grid-template-columns: minmax(0, 1fr);
			/* `auto 1fr` pins the topbar to its content height and lets the content
			   row absorb any leftover viewport space. Without explicit rows, the
			   grid's default align-content (stretch) inflates the topbar row on
			   pages shorter than the viewport. */
			grid-template-rows: auto 1fr;
			grid-template-areas: 'topbar' 'content';
		}
		.topbar {
			grid-area: topbar;
			display: flex;
			align-items: center;
			gap: 0.75rem;
			padding: 0.5rem 1rem;
			border-bottom: 1px solid var(--color-border, #e5e7eb);
			position: sticky;
			top: 0;
			z-index: 30;
			background-color: var(--color-bg, #fff);
		}
		.topbar-title {
			font-weight: 700;
			color: var(--color-fg, #111827);
			text-decoration: none;
		}
		.menu-toggle {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			padding: 0.35rem;
			border: 1px solid var(--color-border, #e5e7eb);
			border-radius: 0.375rem;
			background: transparent;
			cursor: pointer;
			color: inherit;
		}
		.sidebar {
			position: fixed;
			top: 0;
			left: 0;
			z-index: 50;
			width: 17rem;
			max-width: 85vw;
			transform: translateX(-100%);
			transition: transform 200ms ease;
		}
		.sidebar.open {
			transform: translateX(0);
		}
		.scrim {
			display: block;
			position: fixed;
			inset: 0;
			z-index: 40;
			border: 0;
			background-color: rgb(0 0 0 / 0.4);
			cursor: pointer;
		}
		.content {
			padding: 1.5rem 1.25rem 3rem;
		}
	}
</style>
