// The accessibility scan. `npm run test:accessibility` builds the sample site first, then this serves it.
import { defineConfig, devices } from '@playwright/test';

const port = 4329;

export default defineConfig({
  testDir: './tests/accessibility',
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: {
    baseURL: `http://127.0.0.1:${port}`,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `node ./node_modules/astro/bin/astro.mjs preview --host 127.0.0.1 --port ${port}`,
    url: `http://127.0.0.1:${port}/events/`,
    env: { AG_CONTENT_SOURCE: 'sample-fixtures' },
    reuseExistingServer: false,
  },
});
