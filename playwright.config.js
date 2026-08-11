const { defineConfig, devices } = require('@playwright/test');
const path = require('path');
const { baseURL, apiBaseURL } = require('./config/env');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  expect: { timeout: 8 * 1000 },
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  globalSetup: require.resolve('./scripts/global-setup.js'),
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'reports/html-report' }],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],
  use: {
    baseURL,
    // SauceDemo (and this repo's page objects) use data-test attributes,
    // not the Playwright default data-testid. This one line is what makes
    // page.getByTestId(...) resolve against them.
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'ui-public',
      testDir: './tests/ui/public',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'ui-authenticated',
      testDir: './tests/ui/authenticated',
      use: {
        ...devices['Desktop Chrome'],
        storageState: path.join(__dirname, 'auth', 'customer.json'),
      },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: { baseURL: apiBaseURL },
    },
    {
      name: 'db',
      testDir: './tests/db',
    },
  ],
});
