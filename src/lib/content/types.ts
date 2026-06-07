import type { Component } from 'svelte';

/** Frontmatter we read off a doc page (all optional — content is raw MkDocs). */
export interface DocFrontmatter {
	title?: string;
	description?: string;
	[key: string]: unknown;
}

/** The shape mdsvex modules expose. */
export interface DocModule {
	default: Component;
	metadata?: DocFrontmatter;
}

/** A single resolvable documentation page. */
export interface DocEntry {
	/** Source path, e.g. `/src/content/cca/AP-Foo/bar.md`. */
	sourcePath: string;
	/** Docs-relative key, e.g. `AP-Foo/bar` or `AP-Foo/index`. */
	key: string;
	/** Public route, directory-style with trailing slash, e.g. `/AP-Foo/bar/`. */
	route: string;
	/** Display title (frontmatter -> first H1 -> prettified filename). */
	title: string;
	/** True when this file is the `index.md` landing page of a folder. */
	isIndex: boolean;
}

/** A node in the reconstructed sidebar navigation tree. */
export interface NavNode {
	title: string;
	/** Route if this node is itself a page (section landing pages, or leaf docs). */
	route?: string;
	/** Child nodes (sections and pages), already naturally sorted. */
	children: NavNode[];
	/** Segment key used for sorting/keying within its parent. */
	segment: string;
}
