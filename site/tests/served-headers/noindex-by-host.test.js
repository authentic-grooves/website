// Serves the sample build with `wrangler dev`, which applies public/_headers by the request's Host header, and checks
// the responses: noindex on every preview address, never on authenticgrooves.com or www (delivery plan, standing
// constraints and increment 1; docs/decisions/0004-both-sites-side-by-side.md). `npm run test:headers` builds the
// sample site first. No login: `wrangler dev` runs locally, with Wrangler's metrics off.
//
// `wrangler dev` ignores the scheme locally, matching the https:// rules against plain http:// requests, so this cannot
// prove what Cloudflare's edge does. The live check at the workers.dev and version addresses stays.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { request } from 'node:http';
import { createServer } from 'node:net';
import { join } from 'node:path';
import { sampleOutDir, siteRoot } from '../build-sample.js';

const NOINDEX = [
  'website.authentic-grooves.workers.dev',
  'abcd1234-website.authentic-grooves.workers.dev',
  'my-branch-website.authentic-grooves.workers.dev',
  'redesign.authenticgrooves.com',
  'test.authenticgrooves.com',
];
const INDEXABLE = ['authenticgrooves.com', 'www.authenticgrooves.com'];

// The operating system hands out a port nobody is using.
function freePort() {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.on('error', reject);
    probe.listen(0, '127.0.0.1', () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });
}

// Node's fetch will not send a Host header of our choosing, so this uses node:http.
function get(port, host, path = '/events/') {
  return new Promise((resolve, reject) => {
    const req = request({ host: '127.0.0.1', port, path, headers: { host } }, (res) => {
      res.resume();
      res.on('end', () => resolve({ status: res.statusCode, robots: res.headers['x-robots-tag'] }));
    });
    req.on('error', reject);
    req.setTimeout(5000, () => req.destroy(new Error('no answer within 5 seconds')));
    req.end();
  });
}

async function waitUntilAnswering(port, server) {
  const deadline = Date.now() + 60_000;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) throw new Error(`wrangler dev exited with code ${server.exitCode}\n${server.log}`);
    try {
      return await get(port, '127.0.0.1');
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
  throw new Error(`wrangler dev did not answer within 60 seconds\n${server.log}`);
}

// wrangler dev starts workerd as a child process, so the whole tree has to go: taskkill /T on Windows, and on Linux
// the process group the server was started in.
function stop(server) {
  if (server.exitCode !== null) return;
  if (process.platform === 'win32') {
    spawnSync('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
  } else {
    process.kill(-server.pid, 'SIGTERM');
  }
}

let port;
let server;

before(async () => {
  port = await freePort();
  const inspectorPort = await freePort();
  const wrangler = join(siteRoot, 'node_modules', 'wrangler', 'bin', 'wrangler.js');
  server = spawn(
    process.execPath,
    [
      wrangler, 'dev',
      '--assets', sampleOutDir,
      '--ip', '127.0.0.1',
      '--port', String(port),
      '--inspector-port', String(inspectorPort),
      '--show-interactive-dev-session=false',
      '--log-level', 'warn',
    ],
    {
      cwd: siteRoot,
      env: { ...process.env, WRANGLER_SEND_METRICS: 'false' },
      detached: process.platform !== 'win32',
      stdio: ['ignore', 'pipe', 'pipe'],
    },
  );
  server.log = '';
  server.stdout.on('data', (chunk) => (server.log += chunk));
  server.stderr.on('data', (chunk) => (server.log += chunk));
  await waitUntilAnswering(port, server);
});

after(() => {
  if (server) stop(server);
});

test('every preview address gets X-Robots-Tag: noindex', async () => {
  for (const host of NOINDEX) {
    const { status, robots } = await get(port, host);
    assert.equal(status, 200, host);
    assert.equal(robots, 'noindex', host);
  }
});

test('authenticgrooves.com and www get no X-Robots-Tag', async () => {
  for (const host of INDEXABLE) {
    const { status, robots } = await get(port, host);
    assert.equal(status, 200, host);
    assert.equal(robots, undefined, host);
  }
});
