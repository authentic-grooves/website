// Runs the dev server with the sample fixtures, for `npm run dev:sample`. The variable is set for this command only,
// so the next command in the same window, such as `npm run build`, still reads Sanity.
import { spawn } from 'node:child_process';
import { join } from 'node:path';
import { siteRoot } from './build-sample.js';

const astro = join(siteRoot, 'node_modules', 'astro', 'bin', 'astro.mjs');
const server = spawn(process.execPath, [astro, 'dev', ...process.argv.slice(2)], {
  cwd: siteRoot,
  env: { ...process.env, AG_CONTENT_SOURCE: 'sample-fixtures' },
  stdio: 'inherit',
});
server.on('exit', (code, signal) => {
  process.exitCode = code ?? (signal ? 1 : 0);
});
