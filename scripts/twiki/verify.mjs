import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const requireEngine = createRequire(path.join(root, '.twiki/site/package.json'));
const { chromium } = requireEngine('@playwright/test');
const origin = process.env.CCA_PREVIEW_ORIGIN ?? 'http://127.0.0.1:4175';
assert(
	['127.0.0.1', 'localhost', '[::1]'].includes(new URL(origin).hostname),
	'Use a local preview'
);
const browserEnvironment = { ...process.env };
// JetBrains can inject a temporary fontconfig path without usable fallback fonts.
// Use the system configuration for this browser process; keep the shell unchanged.
if (process.platform === 'linux' && !browserEnvironment.FONTCONFIG_FILE) {
	delete browserEnvironment.FONTCONFIG_PATH;
}
const browser = await chromium.launch({ channel: 'chromium', env: browserEnvironment });
const context = await browser.newContext();
const page = await context.newPage();
const errors = [];
page.on('pageerror', (error) => errors.push(error.message));
// Inspect external embed markup without requiring access to third-party services.
await page.route('**/*', (route) =>
	new URL(route.request().url()).origin === origin ? route.continue() : route.abort()
);
const checks = [];
const limitations = [];
async function visit(route) {
	const response = await page.goto(origin + route);
	assert.equal(response.status(), 200, route);
	assert.equal(new URL(page.url()).pathname, route);
	await page.locator('article').waitFor();
	assert.equal(await page.getByRole('link', { name: /sign in/i }).count(), 0);
	checks.push(route);
}
try {
	await visit('/');
	assert.match(await page.title(), /CCA Guide/);
	assert.equal(await page.locator('article .callout').count(), 1);
	await page
		.getByRole('button', { name: /^Search/ })
		.first()
		.click();
	await page.getByPlaceholder('Search… or #tag').fill('photosynthesis');
	await page
		.getByRole('dialog')
		.locator('[data-command-item]')
		.first()
		.waitFor({ timeout: 20_000 });
	await page.keyboard.press('Escape');
	checks.push('search');
	await visit('/Biology-1/Classwork/photosynthesis-cellular-respiration');
	assert((await page.locator('article .katex').count()) > 0);
	await visit('/Bible-12/lent-devotional');
	assert((await page.locator('article .callout.is-collapsible').count()) > 0);
	await visit('/Biology-1/Unit-2-The-Cell/m9-l2');
	const image = page.locator('article img[alt="nondisjunction"]');
	await image.waitFor();
	await page.waitForFunction(() => {
		const image = document.querySelector('article img[alt="nondisjunction"]');
		return image?.complete && image.naturalWidth > 0;
	});
	checks.push('rendered attachment image');
	await visit('/AP-Calculus-BC/Take-Home-Quizzes/quiz-07');
	assert((await page.locator('article iframe[src*="desmos.com"]').count()) > 0);
	const graph = await context.request.get(origin + '/graph.json');
	assert.equal(graph.status(), 200);
	assert(Object.keys(await graph.json()).length > 0);
	checks.push('graph');
	const pdf = await context.request.get(origin + '/Algebra-2-Honors/notes.pdf', {
		headers: { Range: 'bytes=0-31' }
	});
	const report = JSON.parse(readFileSync(path.join(root, '.twiki/migration-report.json'), 'utf8'));
	assert([200, 206].includes(pdf.status()));
	const pdfBytes = await pdf.body();
	assert.match(pdfBytes.subarray(0, 5).toString(), /^%PDF-/);
	if (pdf.status() === 200) {
		const original = report.attachments.find((entry) => entry.key === 'Algebra-2-Honors/notes.pdf');
		assert.equal(createHash('sha256').update(pdfBytes).digest('hex'), original.sha256);
		limitations.push('Local PDF range request returned the full file (200).');
	} else {
		assert.equal(pdfBytes.length, 32);
	}
	checks.push('PDF download integrity');
	for (const wrapper of report.csvWrappers) {
		await page.goto(origin + '/' + wrapper);
		const download = page.getByRole('link', { name: 'Download original CSV' });
		assert.match(await download.getAttribute('href'), /^data:text\/csv;base64,/);
		assert((await page.locator('table tr').count()) > 0);
		const original = report.attachments.find((entry) => entry.key + '.html' === wrapper);
		const bytes = Buffer.from((await download.getAttribute('href')).split(',')[1], 'base64');
		assert.equal(createHash('sha256').update(bytes).digest('hex'), original.sha256);
	}
	checks.push('CSV tables and downloads');
	await page.setViewportSize({ width: 390, height: 844 });
	await visit('/');
	assert(await page.locator('article h1').isVisible());
	assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
	checks.push('mobile layout');
	assert.deepEqual(errors, []);
	console.log(JSON.stringify({ origin, checks, limitations, browserErrors: errors }, null, 2));
} finally {
	await browser.close();
}
