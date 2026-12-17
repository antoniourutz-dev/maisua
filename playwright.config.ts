import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  workers: 1,
  timeout: 45000,
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4176 --strictPort',
    url: 'http://127.0.0.1:4176',
  },
  use: {
    baseURL: 'http://127.0.0.1:4176',
    reducedMotion: 'reduce',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        launchOptions: { executablePath: process.env.MAISUA_CHROMIUM_PATH },
      },
    },
    ...(process.env.MAISUA_TEST_ALL
      ? [
          { name: 'firefox', use: { browserName: 'firefox' as const } },
          {
            name: 'webkit',
            use: {
              browserName: 'webkit' as const,
              launchOptions: { executablePath: process.env.MAISUA_WEBKIT_PATH },
            },
          },
        ]
      : []),
  ],
});
