/** One searchable section of a docs page. */
export type SearchDoc = {
	id: number;
	/** Page route, e.g. `/AP-Calculus-BC/limits/`. */
	route: string;
	/** Page title (same derivation as the nav tree). */
	page: string;
	/** Section heading text; absent for the page preamble. */
	heading?: string;
	/** Heading slug matching the runtime-assigned id; absent for the preamble. */
	anchor?: string;
	/** Stripped plain-text content of the section. */
	body: string;
};
