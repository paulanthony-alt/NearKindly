import { defineConfig, devices } from '@playwright/test';

const PORT = 4322;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${PORT}`,
    // The finder must work without JavaScript (CLAUDE.md first task).
    javaScriptEnabled: false,
    trace: 'off',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], javaScriptEnabled: false } },
    { name: 'mobile-360', testIgnore: /personas\.spec\.ts/, use: { ...devices['Desktop Chrome'], viewport: { width: 360, height: 740 }, javaScriptEnabled: false } },
  ],
  webServer: {
    // Fresh synthetic data, production build, foreground preview server.
    command: `npm run db:reset:local && npm run build && ASTRO_TELEMETRY_DISABLED=1 WRANGLER_SEND_METRICS=false npx astro preview --ignore-lock --port ${PORT}`,
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: false,
    timeout: 180_000,
    stdout: 'ignore',
    stderr: 'pipe',
  },
});
