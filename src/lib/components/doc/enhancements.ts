import type { Attachment } from 'svelte/attachments';
import { openFilePreview, type FilePreviewKind } from './file-preview.svelte';

/**
 * Client-side enhancements applied to rendered markdown content. Each is an
 * attachment that runs after the article element is in the DOM and re-runs when
 * its keyed dependency (the current route key) changes.
 */

const COPY_ICON =
	'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>';
const CHECK_ICON =
	'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';

/**
 * Adds a copy-to-clipboard button to every Shiki code block. Keyed on `dep` so
 * it re-runs when navigating between docs.
 */
export function copyButtons(_dep: unknown): Attachment<HTMLElement> {
	return (node) => {
		const blocks = Array.from(node.querySelectorAll('pre.shiki'));
		const cleanups = blocks.map((pre) => {
			// Skip kotlin blocks that will be replaced by the playground.
			if (pre.getAttribute('data-kotlin-playground') === 'true') return () => {};

			const wrapper = document.createElement('div');
			wrapper.className = 'code-block';
			pre.replaceWith(wrapper);
			wrapper.appendChild(pre);

			const button = document.createElement('button');
			button.type = 'button';
			button.className = 'copy-button';
			button.setAttribute('aria-label', 'Copy code');
			button.innerHTML = COPY_ICON;
			wrapper.appendChild(button);

			let timer: ReturnType<typeof setTimeout>;
			const onClick = async () => {
				try {
					await navigator.clipboard.writeText(pre.querySelector('code')?.textContent ?? '');
					button.classList.add('copied');
					button.innerHTML = CHECK_ICON;
					clearTimeout(timer);
					timer = setTimeout(() => {
						button.classList.remove('copied');
						button.innerHTML = COPY_ICON;
					}, 1600);
				} catch {
					button.setAttribute('aria-label', 'Copy failed');
				}
			};
			button.addEventListener('click', onClick);

			return () => {
				clearTimeout(timer);
				button.removeEventListener('click', onClick);
			};
		});

		return () => cleanups.forEach((fn) => fn());
	};
}

/**
 * Adds anchor links to headings (h2–h4) so sections are linkable, and assigns
 * stable ids derived from the heading text when one is missing.
 */
export function headingAnchors(_dep: unknown): Attachment<HTMLElement> {
	return (node) => {
		const headings = Array.from(node.querySelectorAll('h2, h3, h4'));
		const used = new Set<string>();
		for (const h of headings) {
			if (!h.id) h.id = uniqueSlug(h.textContent ?? '', used);
			else used.add(h.id);
		}
	};
}

/**
 * Upgrades tagged Kotlin code blocks into runnable editors via the Kotlin
 * Playground script. The script is loaded lazily on first use. This is a
 * progressive enhancement: without JS the highlighted code remains as fallback.
 */
export function kotlinPlayground(_dep: unknown): Attachment<HTMLElement> {
	return (node) => {
		const blocks = Array.from(
			node.querySelectorAll('pre[data-kotlin-playground="true"]')
		) as HTMLElement[];
		if (blocks.length === 0) return;

		// Replace each highlighted <pre> with a <code> element the playground
		// script understands (it scans for elements matching its selector).
		const targets = blocks.map((pre) => {
			const code = document.createElement('code');
			code.className = 'cca-kotlin-playground';
			code.textContent = pre.querySelector('code')?.textContent ?? pre.textContent ?? '';
			pre.replaceWith(code);
			return code;
		});

		let cancelled = false;
		loadPlaygroundScript()
			.then((playground) => {
				if (cancelled || typeof playground !== 'function') return;
				playground('code.cca-kotlin-playground');
			})
			.catch(() => {
				/* leave fallback code in place */
			});

		return () => {
			cancelled = true;
			for (const t of targets) t.remove();
		};
	};
}

const IMAGE_EXTENSIONS = new Set([
	'.avif',
	'.bmp',
	'.gif',
	'.ico',
	'.jpg',
	'.jpeg',
	'.png',
	'.svg',
	'.webp'
]);

/** Opens PDFs/images from `/files/*` in the docs preview rail and keeps all
 * other asset links out of SvelteKit's page router. */
export function filePreviews(_dep: unknown): Attachment<HTMLElement> {
	return (node) => {
		const anchors = Array.from(node.querySelectorAll('a[href]')) as HTMLAnchorElement[];
		const cleanups = anchors.map((anchor) => {
			const url = fileUrl(anchor);
			if (!url) return () => {};

			const kind = previewKind(url.pathname);
			if (!kind) {
				anchor.setAttribute('data-sveltekit-reload', '');
				return () => anchor.removeAttribute('data-sveltekit-reload');
			}

			anchor.dataset.filePreview = kind;
			const onClick = (event: MouseEvent) => {
				if (shouldUseBrowserNavigation(event, anchor)) return;

				event.preventDefault();
				openFilePreview({
					href: normalizedFileHref(url),
					kind,
					title: anchor.textContent?.trim() || filenameFromPath(url.pathname)
				});
			};

			anchor.addEventListener('click', onClick);
			return () => {
				anchor.removeEventListener('click', onClick);
				delete anchor.dataset.filePreview;
			};
		});

		return () => cleanups.forEach((fn) => fn());
	};
}

let playgroundPromise: Promise<unknown> | undefined;
function loadPlaygroundScript(): Promise<unknown> {
	if (playgroundPromise) return playgroundPromise;
	playgroundPromise = new Promise((resolve, reject) => {
		const w = window as unknown as { KotlinPlayground?: unknown };
		if (w.KotlinPlayground) {
			resolve(w.KotlinPlayground);
			return;
		}
		const script = document.createElement('script');
		script.src = 'https://unpkg.com/kotlin-playground@1';
		script.dataset.selector = 'none'; // we drive it manually
		script.onload = () => resolve(w.KotlinPlayground);
		script.onerror = reject;
		document.head.appendChild(script);
	});
	return playgroundPromise;
}

function uniqueSlug(text: string, used: Set<string>): string {
	const base =
		text
			.toLowerCase()
			.trim()
			.replace(/[^\w\s-]/g, '')
			.replace(/\s+/g, '-')
			.replace(/-+/g, '-') || 'section';
	let slug = base;
	let n = 1;
	while (used.has(slug)) slug = `${base}-${n++}`;
	used.add(slug);
	return slug;
}

function fileUrl(anchor: HTMLAnchorElement): URL | undefined {
	try {
		const url = new URL(anchor.href, document.baseURI);
		if (url.origin !== location.origin || !url.pathname.startsWith('/files/')) return undefined;
		return url;
	} catch {
		return undefined;
	}
}

function previewKind(pathname: string): FilePreviewKind | undefined {
	const normalized = pathname.replace(/\/+$/, '').toLowerCase();
	if (normalized.endsWith('.pdf')) return 'pdf';
	const dot = normalized.lastIndexOf('.');
	if (dot === -1) return undefined;
	return IMAGE_EXTENSIONS.has(normalized.slice(dot)) ? 'image' : undefined;
}

function normalizedFileHref(url: URL): string {
	return `${url.pathname.replace(/\/+$/, '')}${url.search}${url.hash}`;
}

function filenameFromPath(pathname: string): string {
	const name = pathname.replace(/\/+$/, '').split('/').pop() || 'File';
	try {
		return decodeURIComponent(name);
	} catch {
		return name;
	}
}

function shouldUseBrowserNavigation(event: MouseEvent, anchor: HTMLAnchorElement): boolean {
	return (
		event.defaultPrevented ||
		event.button !== 0 ||
		event.metaKey ||
		event.ctrlKey ||
		event.shiftKey ||
		event.altKey ||
		anchor.hasAttribute('download') ||
		(anchor.target !== '' && anchor.target !== '_self')
	);
}

/** Extract a flat table-of-contents from headings in the rendered article. */
export interface TocItem {
	id: string;
	text: string;
	level: number;
}

export function extractToc(node: HTMLElement): TocItem[] {
	const headings = Array.from(node.querySelectorAll('h2, h3, h4')) as HTMLElement[];
	const used = new Set<string>();
	return headings.map((h) => {
		if (!h.id) h.id = uniqueSlug(h.textContent ?? '', used);
		else used.add(h.id);
		return {
			id: h.id,
			text: h.textContent ?? '',
			level: Number(h.tagName.slice(1))
		};
	});
}
