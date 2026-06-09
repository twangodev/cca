<script lang="ts">
	import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from '@lucide/svelte';
	import type { PDFDocumentLoadingTask, PDFDocumentProxy, RenderTask } from 'pdfjs-dist';
	import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.mjs?url';
	import { buttonClass } from '$lib/components/ui';

	interface Props {
		src: string;
	}

	const { src }: Props = $props();

	let canvas = $state<HTMLCanvasElement>();
	let documentProxy = $state<PDFDocumentProxy | null>(null);
	let pageNumber = $state(1);
	let pageCount = $state(0);
	let scale = $state(1);
	let loading = $state(false);
	let rendering = $state(false);
	let error = $state('');

	let pdfjsPromise: Promise<typeof import('pdfjs-dist')> | undefined;
	let loadTask: PDFDocumentLoadingTask | undefined;
	let activeDocument: PDFDocumentProxy | undefined;
	let renderTask: RenderTask | undefined;
	let renderVersion = 0;

	const canGoBack = $derived(pageNumber > 1);
	const canGoForward = $derived(pageCount > 0 && pageNumber < pageCount);
	const zoomLabel = $derived(`${Math.round(scale * 100)}%`);

	$effect(() => {
		const href = src;
		let cancelled = false;

		resetDocument();
		if (!href) return;

		loading = true;

		void loadPdfjs()
			.then((pdfjs) => {
				if (cancelled) return undefined;

				loadTask = pdfjs.getDocument({ url: href, withCredentials: true });
				return loadTask.promise;
			})
			.then((pdf) => {
				if (!pdf) return;

				if (cancelled) {
					void pdf.cleanup();
					return;
				}

				activeDocument = pdf;
				documentProxy = pdf;
				pageCount = pdf.numPages;
				pageNumber = 1;
				error = '';
			})
			.catch((err: unknown) => {
				if (!cancelled) error = messageFromError(err) || 'Unable to load PDF.';
			})
			.finally(() => {
				if (!cancelled) loading = false;
			});

		return () => {
			cancelled = true;
			void loadTask?.destroy();
			loadTask = undefined;
		};
	});

	$effect(() => {
		const pdf = documentProxy;
		const target = canvas;
		const page = pageNumber;
		const zoom = scale;

		if (!pdf || !target) return;

		const version = ++renderVersion;
		void renderCurrentPage(pdf, target, page, zoom, version);

		return () => {
			renderTask?.cancel();
		};
	});

	function previousPage() {
		if (canGoBack) pageNumber -= 1;
	}

	function nextPage() {
		if (canGoForward) pageNumber += 1;
	}

	function zoomOut() {
		scale = Math.max(0.5, Number((scale - 0.15).toFixed(2)));
	}

	function zoomIn() {
		scale = Math.min(2.5, Number((scale + 0.15).toFixed(2)));
	}

	async function loadPdfjs() {
		pdfjsPromise ??= import('pdfjs-dist').then((pdfjs) => {
			pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
			return pdfjs;
		});
		return pdfjsPromise;
	}

	function resetDocument() {
		renderTask?.cancel();
		renderTask = undefined;
		renderVersion += 1;

		void loadTask?.destroy();
		loadTask = undefined;

		void activeDocument?.cleanup();
		activeDocument = undefined;

		documentProxy = null;
		pageCount = 0;
		pageNumber = 1;
		error = '';
	}

	async function renderCurrentPage(
		pdf: PDFDocumentProxy,
		target: HTMLCanvasElement,
		page: number,
		zoom: number,
		version: number
	) {
		renderTask?.cancel();
		rendering = true;
		error = '';

		try {
			const pdfPage = await pdf.getPage(page);
			if (version !== renderVersion) return;

			const viewport = pdfPage.getViewport({ scale: zoom });
			const pixelRatio = window.devicePixelRatio || 1;
			target.width = Math.floor(viewport.width * pixelRatio);
			target.height = Math.floor(viewport.height * pixelRatio);
			target.style.width = `${Math.floor(viewport.width)}px`;
			target.style.height = `${Math.floor(viewport.height)}px`;

			const context = target.getContext('2d');
			if (!context) throw new Error('Canvas rendering is unavailable.');
			context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

			renderTask = pdfPage.render({ canvas: target, viewport });
			await renderTask.promise;
		} catch (err) {
			if (isRenderCancellation(err)) return;
			error = messageFromError(err) || 'Unable to render this page.';
		} finally {
			if (version === renderVersion) rendering = false;
		}
	}

	function isRenderCancellation(err: unknown) {
		return err instanceof Error && err.name === 'RenderingCancelledException';
	}

	function messageFromError(err: unknown) {
		return err instanceof Error ? err.message : '';
	}
</script>

<div class="flex h-full min-h-0 flex-col">
	<div class="flex min-h-11 items-center justify-between gap-2 border-b border-border px-3 py-2">
		<div class="flex items-center gap-1">
			<button
				class={buttonClass('ghost', 'icon', 'size-8')}
				type="button"
				disabled={!canGoBack}
				aria-label="Previous page"
				title="Previous page"
				onclick={previousPage}
			>
				<ChevronLeft class="size-4" />
			</button>
			<p class="m-0 min-w-16 text-center text-xs font-medium text-muted">
				{pageCount > 0 ? `${pageNumber} / ${pageCount}` : '- / -'}
			</p>
			<button
				class={buttonClass('ghost', 'icon', 'size-8')}
				type="button"
				disabled={!canGoForward}
				aria-label="Next page"
				title="Next page"
				onclick={nextPage}
			>
				<ChevronRight class="size-4" />
			</button>
		</div>

		<div class="flex items-center gap-1">
			<button
				class={buttonClass('ghost', 'icon', 'size-8')}
				type="button"
				disabled={scale <= 0.5}
				aria-label="Zoom out"
				title="Zoom out"
				onclick={zoomOut}
			>
				<ZoomOut class="size-4" />
			</button>
			<p class="m-0 min-w-12 text-center text-xs font-medium text-muted">{zoomLabel}</p>
			<button
				class={buttonClass('ghost', 'icon', 'size-8')}
				type="button"
				disabled={scale >= 2.5}
				aria-label="Zoom in"
				title="Zoom in"
				onclick={zoomIn}
			>
				<ZoomIn class="size-4" />
			</button>
		</div>
	</div>

	<div class="relative min-h-0 flex-1 overflow-auto bg-surface p-3">
		{#if loading}
			<div class="flex h-full items-center justify-center text-sm text-muted">Loading PDF...</div>
		{:else if error}
			<div class="flex h-full items-center justify-center px-4 text-center text-sm text-muted">
				{error}
			</div>
		{:else}
			<canvas
				bind:this={canvas}
				class="mx-auto block max-w-full rounded-sm bg-white shadow-sm"
				aria-label="PDF page"
			></canvas>
			{#if rendering}
				<div
					class="pointer-events-none absolute top-3 right-3 rounded border border-border bg-bg px-2 py-1 text-xs text-muted shadow-sm"
				>
					Rendering...
				</div>
			{/if}
		{/if}
	</div>
</div>
