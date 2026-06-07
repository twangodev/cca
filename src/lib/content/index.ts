import type { Component } from 'svelte';
import type { DocEntry, DocModule, NavNode } from './types';
import { naturalCompare, prettifySegment, deriveTitle } from './utils';

/**
 * Content source of truth.
 *
 * Real content is produced by a sibling porter at `src/content/cca/**` (original
 * MkDocs directory structure + casing preserved). The globs below MUST point at
 * `cca` for production. During development of this pipeline the samples under
 * `src/content/_samples/**` were used to exercise rendering; flip the
 * `CONTENT_ROOT` below to `_samples` to preview them.
 *
 * NOTE: `import.meta.glob` requires a *string literal* pattern, so we cannot
 * interpolate `CONTENT_ROOT` into the glob. The two glob sets are declared
 * literally; `CONTENT_ROOT` only selects which prefix we strip when building
 * routes/keys.
 */
const CONTENT_ROOT = '/src/content/cca/';

// Raw source (eager, cheap strings) — used to derive titles for the nav tree
// without compiling/rendering every page.
const rawModules = import.meta.glob('/src/content/cca/**/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;

// Lazy component loaders — only the requested page is compiled/imported.
const componentLoaders = import.meta.glob('/src/content/cca/**/*.md') as Record<
	string,
	() => Promise<DocModule>
>;

/**
 * Map a source path to its docs-relative key.
 * `/src/content/cca/AP-Foo/bar.md` -> `AP-Foo/bar`
 */
function keyFromPath(path: string): string {
	return path.slice(CONTENT_ROOT.length).replace(/\.md$/, '');
}

/**
 * Map a docs-relative key to its public route (directory-style, trailing slash,
 * casing preserved). `index` files map to their folder.
 *   `AP-Foo/bar`   -> `/AP-Foo/bar/`
 *   `AP-Foo/index` -> `/AP-Foo/`
 *   `index`        -> `/`
 */
function routeFromKey(key: string): string {
	if (key === 'index') return '/';
	if (key.endsWith('/index')) return `/${key.slice(0, -'/index'.length)}/`;
	return `/${key}/`;
}

/** Build the flat list of all doc entries, sorted naturally by key. */
function buildEntries(): DocEntry[] {
	const entries: DocEntry[] = Object.entries(rawModules).map(([sourcePath, raw]) => {
		const key = keyFromPath(sourcePath);
		const segments = key.split('/');
		const name = segments[segments.length - 1];
		const isIndex = name === 'index';
		return {
			sourcePath,
			key,
			route: routeFromKey(key),
			title: deriveTitle(raw, name),
			isIndex
		};
	});

	entries.sort((a, b) => naturalCompare(a.key, b.key));
	return entries;
}

let entriesCache: DocEntry[] | undefined;
function getEntries(): DocEntry[] {
	return (entriesCache ??= buildEntries());
}

/** Lookup table: route -> DocEntry. */
let routeMapCache: Map<string, DocEntry> | undefined;
function getRouteMap(): Map<string, DocEntry> {
	if (!routeMapCache) {
		routeMapCache = new Map();
		for (const entry of getEntries()) routeMapCache.set(entry.route, entry);
	}
	return routeMapCache;
}

/**
 * Normalize a request path to a canonical directory-style route with leading and
 * trailing slashes. `/AP-Foo/bar` and `/AP-Foo/bar/` both -> `/AP-Foo/bar/`.
 */
export function normalizeRoute(path: string): string {
	let p = path.startsWith('/') ? path : `/${path}`;
	if (!p.endsWith('/')) p += '/';
	return p;
}

/** Resolve a request path to its entry (or undefined for a 404). */
export function resolveEntry(path: string): DocEntry | undefined {
	return getRouteMap().get(normalizeRoute(path));
}

/** Lazily load the compiled component + metadata for an entry. */
export async function loadDoc(
	entry: DocEntry
): Promise<{ component: Component; metadata?: DocModule['metadata'] }> {
	const loader = componentLoaders[entry.sourcePath];
	if (!loader) throw new Error(`No component loader for ${entry.sourcePath}`);
	const mod = await loader();
	return { component: mod.default, metadata: mod.metadata };
}

/**
 * Reconstruct the MkDocs awesome-pages-style navigation tree.
 *
 * Semantics implemented:
 *   - Folders become sections.
 *   - A folder's `index.md` becomes the section's landing page (its route is set
 *     on the section node and it is NOT listed as a separate child).
 *   - NATURAL sort everywhere ("Chapter 2" before "Chapter 10").
 *   - Section titles come from the folder's index.md title when present, else a
 *     prettified folder name.
 */
export function buildNavTree(): NavNode[] {
	const root: NavNode = { title: '', children: [], segment: '' };

	for (const entry of getEntries()) {
		const segments = entry.key.split('/');

		if (entry.isIndex) {
			// index.md: attach as the landing page of its parent folder.
			const folderSegments = segments.slice(0, -1);
			if (folderSegments.length === 0) {
				// Root index.md -> home; represented on the root node itself.
				root.route = entry.route;
				continue;
			}
			const node = ensurePath(root, folderSegments);
			node.route = entry.route;
			node.title = entry.title; // index title wins over prettified folder name
			continue;
		}

		// Regular page.
		const folderSegments = segments.slice(0, -1);
		const leafSegment = segments[segments.length - 1];
		const parent = folderSegments.length ? ensurePath(root, folderSegments) : root;
		parent.children.push({
			title: entry.title,
			route: entry.route,
			children: [],
			segment: leafSegment
		});
	}

	sortTree(root);
	return root.children;
}

/** Walk/create the section node chain for a list of folder segments. */
function ensurePath(root: NavNode, folderSegments: string[]): NavNode {
	let current = root;
	for (const seg of folderSegments) {
		// Reuse an existing section node for this segment if present.
		let next = current.children.find((c) => c.segment === seg);
		if (!next) {
			next = { title: prettifySegment(seg), children: [], segment: seg };
			current.children.push(next);
		}
		current = next;
	}
	return current;
}

/** Recursively natural-sort children. */
function sortTree(node: NavNode): void {
	node.children.sort((a, b) => naturalCompare(a.segment, b.segment));
	for (const child of node.children) sortTree(child);
}

/** Flat list of all entries (for sitemaps / debugging). */
export function getAllEntries(): DocEntry[] {
	return getEntries();
}
