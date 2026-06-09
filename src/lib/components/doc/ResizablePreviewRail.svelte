<script lang="ts">
	import { GripVertical } from '@lucide/svelte';
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';

	interface Props {
		children: Snippet;
	}

	const MIN_WIDTH = 280;
	const DEFAULT_WIDTH = 520;
	const MAX_WIDTH = 960;
	const MAX_VIEWPORT_FRACTION = 0.68;
	const SIDEBAR_WIDTH = 256;
	const MIN_CONTENT_WIDTH = 360;
	const RESIZE_STEP = 32;

	const { children }: Props = $props();

	let width = $state(DEFAULT_WIDTH);
	let resizeStartX = 0;
	let resizeStartWidth = DEFAULT_WIDTH;
	let resizing = $state(false);

	const panelStyle = $derived(`width: ${width}px;`);

	$effect(() => {
		if (typeof window === 'undefined') return;

		const clamp = () => {
			width = clampWidth(width);
		};

		clamp();
		window.addEventListener('resize', clamp);
		return () => window.removeEventListener('resize', clamp);
	});

	$effect(() => {
		if (!resizing || typeof document === 'undefined') return;

		const previousCursor = document.body.style.cursor;
		const previousUserSelect = document.body.style.userSelect;
		document.body.style.cursor = 'col-resize';
		document.body.style.userSelect = 'none';

		return () => {
			document.body.style.cursor = previousCursor;
			document.body.style.userSelect = previousUserSelect;
		};
	});

	function beginResize(event: PointerEvent) {
		if (typeof window === 'undefined' || window.innerWidth <= 1100) return;

		event.preventDefault();
		resizing = true;
		resizeStartX = event.clientX;
		resizeStartWidth = width;
		(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
	}

	function resize(event: PointerEvent) {
		if (!resizing) return;

		const delta = resizeStartX - event.clientX;
		width = clampWidth(resizeStartWidth + delta);
	}

	function endResize(event: PointerEvent) {
		if (!resizing) return;

		resizing = false;
		const target = event.currentTarget as HTMLElement;
		if (target.hasPointerCapture(event.pointerId)) target.releasePointerCapture(event.pointerId);
	}

	function resizeWithKeyboard(event: KeyboardEvent) {
		const step = event.shiftKey ? RESIZE_STEP * 2 : RESIZE_STEP;

		if (event.key === 'ArrowLeft') {
			event.preventDefault();
			width = clampWidth(width + step);
		} else if (event.key === 'ArrowRight') {
			event.preventDefault();
			width = clampWidth(width - step);
		} else if (event.key === 'Home') {
			event.preventDefault();
			width = MIN_WIDTH;
		} else if (event.key === 'End') {
			event.preventDefault();
			width = maxPanelWidth();
		}
	}

	function clampWidth(value: number): number {
		return Math.min(Math.max(value, MIN_WIDTH), maxPanelWidth());
	}

	function maxPanelWidth(): number {
		if (typeof window === 'undefined') return MAX_WIDTH;

		const contentBounded = window.innerWidth - SIDEBAR_WIDTH - MIN_CONTENT_WIDTH;
		const viewportBounded = window.innerWidth * MAX_VIEWPORT_FRACTION;
		return Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, contentBounded, viewportBounded));
	}
</script>

<aside
	class={cn(
		'relative sticky top-0 h-screen min-w-0 border-l border-border bg-bg max-[1100px]:hidden',
		resizing && 'cursor-col-resize select-none'
	)}
	style={panelStyle}
>
	<button
		class={cn(
			'group absolute top-0 bottom-0 left-0 z-10 flex w-4 -translate-x-1/2 cursor-col-resize items-center justify-center border-0 bg-transparent p-0 outline-none',
			resizing && 'cursor-col-resize'
		)}
		type="button"
		aria-label="Resize preview panel"
		title="Resize preview panel"
		onpointerdown={beginResize}
		onpointermove={resize}
		onpointerup={endResize}
		onpointercancel={endResize}
		onkeydown={resizeWithKeyboard}
	>
		<div
			class={cn(
				'flex h-14 w-4 items-center justify-center rounded-full border border-border bg-bg text-muted shadow-sm transition-colors group-hover:border-accent group-hover:text-accent group-focus-visible:border-accent group-focus-visible:text-accent group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-bg',
				resizing && 'border-accent text-accent'
			)}
		>
			<GripVertical class="size-4" />
		</div>
	</button>

	{@render children()}
</aside>
