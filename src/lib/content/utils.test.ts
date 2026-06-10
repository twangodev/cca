import { describe, expect, it } from 'vitest';
import { keyFromPath, routeFromKey } from './utils';

describe('keyFromPath', () => {
	it('strips the content root and extension', () => {
		expect(keyFromPath('/src/content/cca/AP-Foo/bar.md')).toBe('AP-Foo/bar');
	});
});

describe('routeFromKey', () => {
	it('maps keys to directory-style routes', () => {
		expect(routeFromKey('AP-Foo/bar')).toBe('/AP-Foo/bar/');
		expect(routeFromKey('AP-Foo/index')).toBe('/AP-Foo/');
		expect(routeFromKey('index')).toBe('/');
	});
});
