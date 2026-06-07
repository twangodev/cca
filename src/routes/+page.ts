import type { PageLoad } from './$types';
import { resolveEntry, loadDoc, buildNavTree } from '$lib/content';
import { site } from '$lib/config';

/**
 * Home page. If the content root has an `index.md` it is rendered as the landing
 * page; otherwise we fall back to an auto-generated index of top-level sections.
 */
export const load: PageLoad = async () => {
	const entry = resolveEntry('/');
	if (entry) {
		const { component, metadata } = await loadDoc(entry);
		return {
			hasIndex: true as const,
			component,
			title: metadata?.title ?? entry.title,
			description:
				(typeof metadata?.description === 'string' ? metadata.description : undefined) ??
				site.description
		};
	}

	return {
		hasIndex: false as const,
		nav: buildNavTree(),
		title: site.title,
		description: site.description
	};
};
