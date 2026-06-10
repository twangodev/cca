import { describe, expect, it } from 'vitest';
import { excerptSegments } from './excerpt';

describe('excerptSegments', () => {
	it('marks prefix matches of the search terms', () => {
		expect(excerptSegments('The derivative of a function.', ['deriv'])).toEqual([
			{ text: 'The ', match: false },
			{ text: 'derivative', match: true },
			{ text: ' of a function.', match: false }
		]);
	});

	it('windows around a late match with a leading ellipsis', () => {
		const body = `${'x '.repeat(200)}derivative appears late`;
		const segments = excerptSegments(body, ['derivative'], 80);
		expect(segments[0].text.startsWith('…')).toBe(true);
		expect(segments.some((s) => s.match && s.text === 'derivative')).toBe(true);
	});

	it('falls back to the start of the body when nothing matches', () => {
		expect(excerptSegments('Plain text body.', ['zzz'])).toEqual([
			{ text: 'Plain text body.', match: false }
		]);
	});

	it('escapes regex metacharacters in terms', () => {
		expect(() => excerptSegments('a+b equals c', ['a+b'])).not.toThrow();
	});

	it('highlights accented terms', () => {
		const segments = excerptSegments('A cliché appears here.', ['cliché']);
		expect(segments.some((s) => s.match && s.text === 'cliché')).toBe(true);
	});

	it('highlights terms with a leading non-ASCII character', () => {
		const segments = excerptSegments('Su época dorada.', ['época']);
		expect(segments.some((s) => s.match && s.text === 'época')).toBe(true);
	});
});
