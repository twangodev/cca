import type { TocItem } from './enhancements';

/**
 * Shared reactive table-of-contents state. `DocLayout` (the mdsvex layout that
 * wraps each page) populates this from the rendered article headings; the route
 * layout's right-hand TOC reads it. Using a module-level rune store keeps the
 * sidebar/TOC shell in the persistent route layout while still reacting to
 * per-page content.
 */
export const tocState = $state<{ items: TocItem[] }>({ items: [] });

export function setToc(items: TocItem[]): void {
	tocState.items = items;
}

export function clearToc(): void {
	tocState.items = [];
}
