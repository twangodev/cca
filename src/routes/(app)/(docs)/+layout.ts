import type { LayoutLoad } from './$types';
import { buildNavTree } from '$lib/content';

// Directory-style URLs with trailing slashes (matches the MkDocs URL contract,
// e.g. /AP-Foo/bar/). Applies to all routes under this layout.
export const trailingSlash = 'always';

/**
 * Provide the reconstructed sidebar nav tree to every route. The tree is derived
 * from eagerly-imported frontmatter/raw source (cheap strings), so this is safe
 * to run universally (SSR + client) without loading any page component.
 */
export const load: LayoutLoad = ({ data }) => {
	return {
		...data,
		nav: buildNavTree()
	};
};
