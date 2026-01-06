import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  globalSetup: require.resolve('./tests/global-setup.ts'),
  globalTeardown: require.resolve('./tests/global-teardown.ts'),
  
  use: {
    baseURL: process.env.BASE_URL || 'https://the-internet.herokuapp.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    storageState: undefined,
  },

  projects: (() => {
    const browser = (process.env.BROWSER || 'chromium').toLowerCase();
    const projects = [];
    
    switch (browser) {
      case 'firefox':
        projects.push({
          name: 'firefox',
          use: { 
            ...devices['Desktop Firefox'],
            viewport: { width: 1920, height: 1080 },
            storageState: undefined,
          },
        });
        break;
      case 'webkit':
      case 'safari':
        projects.push({
          name: 'webkit',
          use: { 
            ...devices['Desktop Safari'],
            viewport: { width: 1920, height: 1080 },
            storageState: undefined,
          },
        });
        break;
      case 'edge':
        projects.push({
          name: 'chromium',
          use: { 
            ...devices['Desktop Chrome'],
            channel: 'msedge',
            viewport: { width: 1920, height: 1080 },
            storageState: undefined,
          },
        });
        break;
      case 'chromium':
      case 'chrome':
      default:
        projects.push({
          name: 'chromium',
          use: { 
            ...devices['Desktop Chrome'],
            channel: 'chrome',
            viewport: { width: 1920, height: 1080 },
            storageState: undefined,
          },
        });
        break;
    }
    
    return projects;
  })(),

  webServer: undefined,
});

