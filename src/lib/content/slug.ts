/**
 * Slug generation shared by the runtime heading-anchor enhancement and the
 * server-side search index builder. Both MUST produce identical slugs so
 * search results can deep-link to rendered heading ids.
 */
export function uniqueSlug(text: string, used: Set<string>): string {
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
