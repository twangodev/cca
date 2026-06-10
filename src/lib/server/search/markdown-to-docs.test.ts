import { describe, expect, it } from 'vitest';
import { buildSearchDocs, splitSections, stripMarkdown } from './markdown-to-docs';

describe('splitSections', () => {
	it('splits preamble and h2/h3 sections with anchors', () => {
		const raw = [
			'Intro text.',
			'',
			'## Limits',
			'Body A',
			'',
			'### One-Sided Limits',
			'Body B'
		].join('\n');
		const sections = splitSections(raw);
		expect(sections.map((s) => s.heading)).toEqual([undefined, 'Limits', 'One-Sided Limits']);
		expect(sections.map((s) => s.anchor)).toEqual([undefined, 'limits', 'one-sided-limits']);
	});

	it('keeps h4 text in the parent section but consumes its slug', () => {
		const raw = ['## Practice', '#### Practice', 'detail', '## Practice'].join('\n');
		const sections = splitSections(raw);
		expect(sections[1].heading).toBe('Practice');
		expect(sections[1].anchor).toBe('practice');
		expect(sections[1].lines).toContain('Practice');
		// The h4 consumed 'practice-1' (runtime slugs h2–h4 in document order),
		// so the second h2 must get 'practice-2'.
		expect(sections[2].anchor).toBe('practice-2');
	});

	it('ignores headings inside code fences and display math', () => {
		const raw = ['```', '## not a heading', '```', '$$', '## also not', '$$', '## Real'].join('\n');
		const sections = splitSections(raw);
		expect(sections.map((s) => s.heading)).toEqual([undefined, 'Real']);
	});

	it('strips frontmatter', () => {
		const raw = ['---', 'title: Limits', '---', 'Body'].join('\n');
		expect(splitSections(raw)[0].lines).toEqual(['Body']);
	});
});

describe('stripMarkdown', () => {
	it('keeps link text and drops urls', () => {
		expect(stripMarkdown('See [the chain rule](../chain-rule.md) here.')).toBe(
			'See the chain rule here.'
		);
	});

	it('drops math, html, and admonition markers', () => {
		const text = [
			'!!! note "Remember"',
			'    The limit $x \\to 0$ exists.',
			'<iframe src="x"></iframe>'
		].join('\n');
		const stripped = stripMarkdown(text);
		expect(stripped).toContain('Remember');
		expect(stripped).toContain('The limit');
		expect(stripped).toContain('exists.');
		expect(stripped).not.toContain('$');
		expect(stripped).not.toContain('iframe');
	});

	it('flattens tables and lists', () => {
		const text = ['| a | b |', '| --- | --- |', '| 1 | 2 |', '- item one', '1. item two'].join(
			'\n'
		);
		expect(stripMarkdown(text)).toBe('a b 1 2 item one item two');
	});
});

describe('buildSearchDocs', () => {
	it('produces page-titled section docs with routes and sequential ids', () => {
		const docs = buildSearchDocs({
			'/src/content/cca/AP-Calculus-BC/limits.md': [
				'# Limits Overview',
				'',
				'Preamble.',
				'',
				'## Continuity',
				'Functions and such.'
			].join('\n')
		});
		expect(docs).toHaveLength(2);
		expect(docs[0]).toMatchObject({
			id: 0,
			route: '/AP-Calculus-BC/limits/',
			page: 'Limits Overview'
		});
		expect(docs[0].body).toContain('Preamble.');
		expect(docs[1]).toMatchObject({ id: 1, heading: 'Continuity', anchor: 'continuity' });
	});
});
