import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Keep compatibility edits out of the authored notes and the legacy deployment.
const root = fileURLToPath(new URL('../../', import.meta.url));
// Preview unpublished shared features from the sibling checkout without changing
// the registry dependency used by the existing production workflow.
const engine = path.resolve(process.env.CCA_TWIKI_ENGINE ?? path.join(root, '../twiki'));
const cli = path.join(engine, 'cli/twiki.ts');
if (!existsSync(cli)) {
	throw new Error(
		'School-year grouping requires the local Twiki checkout. Set CCA_TWIKI_ENGINE to its directory.'
	);
}
const [command = 'dev', ...extra] = process.argv.slice(2);
if (!['dev', 'check', 'build', 'preview', 'prepare', 'exec'].includes(command)) {
	throw new Error('This wrapper only supports local Twiki commands; deployment is deferred.');
}
if (command === 'preview' && !extra.some((arg) => arg === '--port' || arg.startsWith('--port='))) {
	if (!extra.includes('--')) extra.push('--');
	extra.push('--port', '4175');
}
const environment = {
	...process.env,
	BUN_TMPDIR: process.env.BUN_TMPDIR ?? '/tmp/cca-bun',
	BUN_INSTALL_CACHE_DIR: process.env.BUN_INSTALL_CACHE_DIR ?? '/tmp/cca-bun-cache',
	TWIKI_CONTENT_DIR: path.join(root, '.twiki/content')
};
const prepared = spawnSync('python3', ['scripts/twiki/prepare.py'], {
	cwd: root,
	env: environment,
	stdio: 'inherit'
});
if (prepared.error) throw prepared.error;
if (prepared.status !== 0) process.exit(prepared.status ?? 1);

const child = Bun.spawn([process.execPath, cli, command, '--project', root, ...extra], {
	cwd: root,
	env: environment,
	stdin: 'inherit',
	stdout: 'inherit',
	stderr: 'inherit'
});
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
	process.on(signal, () => child.kill(signal));
}
process.exit(await child.exited);
