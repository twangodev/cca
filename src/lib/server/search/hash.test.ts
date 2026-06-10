import { describe, expect, it } from 'vitest';
import { fnv1a } from './hash';

describe('fnv1a', () => {
	it('is stable for the same input', () => {
		expect(fnv1a('hello')).toBe(fnv1a('hello'));
	});

	it('differs for different inputs', () => {
		expect(fnv1a('hello')).not.toBe(fnv1a('hello!'));
	});

	it('returns 8 hex chars', () => {
		expect(fnv1a('anything')).toMatch(/^[0-9a-f]{8}$/);
	});
});
