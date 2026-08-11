// Auth layer: log in once before the whole run, save storageState, and every
// project configured with that storageState starts already authenticated
// (Curriculum Session 13). No test should log in through the UI more than
// once per run.
const { chromium } = require('@playwright/test');
const path = require('path');
const fs = require('fs');
const { baseURL, credentials } = require('../config/env');

module.exports = async () => {
  const authDir = path.join(__dirname, '..', 'auth');
  if (!fs.existsSync(authDir)) fs.mkdirSync(authDir, { recursive: true });

  let browser;
  try {
    browser = await chromium.launch();
    const page = await browser.newPage();

    await page.goto(baseURL, { timeout: 15000 });
    await page.getByTestId('username').fill(credentials.standardUser.username);
    await page.getByTestId('password').fill(credentials.standardUser.password);
    await page.getByTestId('login-button').click();
    await page.waitForURL('**/inventory.html', { timeout: 15000 });

    await page.context().storageState({ path: path.join(authDir, 'customer.json') });
  } catch (err) {
    // Don't let a flaky or unreachable target take down the whole run.
    // Only the "ui-authenticated" project depends on auth/customer.json;
    // "ui-public", "api", and "db" are unaffected by this failing.
    console.warn(
      `[global-setup] Could not create an authenticated session against ${baseURL}: ${err.message}\n` +
        '[global-setup] "ui-authenticated" tests will fail until this succeeds. ' +
        'Other projects are unaffected.'
    );
  } finally {
    await browser?.close();
  }
};
