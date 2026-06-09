import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { resolveEntry, loadDoc } from '$lib/content';
import { site } from '$lib/config';

/**
 * Catch-all doc resolver. Maps the request path to a content entry (handling
 * both `/<path>/<name>/` and `/<path>/` -> index.md), lazily compiles the
 * matching markdown component, and hands it to the page. 404s cleanly otherwise.
 */
export const load: PageLoad = async ({ params, url }) => {
	const entry = resolveEntry(params.path);
	if (!entry) {
		error(404, `No documentation page found for "${url.pathname}".`);
	}

	const { component, metadata } = await loadDoc(entry);

	return {
		component,
		title: metadata?.title ?? entry.title,
		description:
			(typeof metadata?.description === 'string' ? metadata.description : undefined) ??
			site.description,
		route: entry.route
	};
};
