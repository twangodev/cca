import { describe, expect, it } from 'vitest';
import { uniqueSlug } from './slug';

describe('uniqueSlug', () => {
	it('slugifies heading text', () => {
		expect(uniqueSlug('Chain Rule & Implicit Differentiation', new Set())).toBe(
			'chain-rule-implicit-differentiation'
		);
	});

	it('falls back to "section" for symbol-only text', () => {
		expect(uniqueSlug('???', new Set())).toBe('section');
	});

	it('dedupes repeated headings with numeric suffixes', () => {
		const used = new Set<string>();
		expect(uniqueSlug('Practice', used)).toBe('practice');
		expect(uniqueSlug('Practice', used)).toBe('practice-1');
		expect(uniqueSlug('Practice', used)).toBe('practice-2');
	});
});
